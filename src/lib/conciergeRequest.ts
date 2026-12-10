import { z } from "zod";
import { optionalEmail, requiredPhone } from "@/lib/contactValidation";
import type { Currency } from "@/lib/currency";

export const CONCIERGE_SERVICES = [
  "Private chauffeur",
  "Villa or stay",
  "Private jet or helicopter",
  "Yacht charter",
  "Private tours",
  "Airport transfer",
  "Security",
  "Private chef & dining",
  "Events & celebrations",
  "Something else",
] as const;

export const CONCIERGE_OCCASIONS = [
  "Holiday", "Honeymoon", "Anniversary", "Birthday", "Proposal", "Wedding",
  "Business trip", "Family trip", "Group or event", "Other",
] as const;

export const conciergeBudgetOptions = (formatZar: (amount: number) => string): string[] => [
  `Under ${formatZar(25000)}`,
  `${formatZar(25000)} – ${formatZar(50000)}`,
  `${formatZar(50000)} – ${formatZar(100000)}`,
  `${formatZar(100000)} – ${formatZar(250000)}`,
  `${formatZar(250000)}+`,
  "Not sure yet",
];

const NOT_SURE = /^(?:not\s+sure|unsure|no\s+idea|not\s+sure\s+yet|flexible|tbd)[\s.!]*$/i;

/**
 * Guests may type any budget they like. Plain numbers use the active currency;
 * anything with a currency or extra wording is kept exactly as written.
 */
export function normalizeBudget(raw: string, currency: Currency = "ZAR"): string {
  const t = raw.trim().replace(/\s+/g, " ");
  if (!t) return t;
  if (NOT_SURE.test(t)) return "Not sure yet";
  const digits = t.replace(/\D/g, "");
  const hasCurrency = /[a-z₹$€£]|(?:^|\s)R\s?\d/i.test(t);
  if (digits && digits.length <= 12 && !hasCurrency) {
    const grouped = digits.replace(/^0+/, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return currency === "ZAR" ? `R${grouped}` : `${currency} ${grouped}`;
  }
  return t;
}

const budgetField = (currency: Currency) => z
  .string()
  .trim()
  .min(1, "Please add your budget")
  .max(60, "Keep your budget short")
  .refine((v) => /\d/.test(v) || NOT_SURE.test(v), 'Enter an amount, or write "Not sure yet"')
  .transform((value) => normalizeBudget(value, currency));

const count = (max: number) =>
  z.string().optional().refine((v) => !v || (/^\d+$/.test(v) && +v >= 1 && +v <= max), `Enter 1–${max}`);

export const createConciergeSchema = (currency: Currency = "ZAR") => z
  .object({
    name: z.string().trim().min(1, "Please add your name").max(100),
    whatsapp: requiredPhone,
    email: optionalEmail,
    services: z.array(z.string()).min(1, "Choose at least one service"),
    occasion: z.string().min(1, "Choose an occasion"),
    budget: budgetField(currency),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    guests: count(200),
    rooms: count(50),
    details: z.string().trim().min(1, "Tell us a little about your trip").max(2000),
  })
  .refine((d) => !d.startDate || !d.endDate || d.endDate >= d.startDate, {
    path: ["endDate"],
    message: "End date must be after the start date",
  });

export const conciergeSchema = createConciergeSchema();

export type ConciergeRequest = z.infer<typeof conciergeSchema>;

/** One readable summary used for the saved enquiry and the WhatsApp message. */
export function conciergeSummary(d: ConciergeRequest): string {
  const dates = d.startDate ? (d.endDate ? `${d.startDate} to ${d.endDate}` : `from ${d.startDate}`) : "Flexible";
  const lines = [
    `Services: ${d.services.join(", ")}`,
    `Occasion: ${d.occasion}`,
    `Budget: ${d.budget}`,
    `Travel dates: ${dates}`,
    d.guests ? `Guests: ${d.guests}` : null,
    d.rooms ? `Rooms needed: ${d.rooms}` : null,
    "",
    `About the trip: ${d.details}`,
  ];
  return lines.filter((l) => l !== null).join("\n");
}

/** WhatsApp prefills strip "R 1,000"-style prices, so write the guest's own budget as ZAR to keep it. */
export function conciergeWhatsAppText(d: ConciergeRequest, reference?: string): string {
  const head = `Hi SVRM Group, I'm ${d.name} and I'd like help planning my trip.${reference ? ` Reference: ${reference}.` : ""}`;
  return `${head}\n${conciergeSummary(d)}`.replace(/\bR(?=\s?\d)/g, "ZAR ");
}
