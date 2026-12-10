import { z } from "zod";
import { optionalEmail, requiredPhone } from "@/lib/contactValidation";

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

export const CONCIERGE_BUDGETS = [
  "Under R25,000", "R25,000 – R50,000", "R50,000 – R100,000",
  "R100,000 – R250,000", "R250,000+", "Not sure yet",
] as const;

const count = (max: number) =>
  z.string().optional().refine((v) => !v || (/^\d+$/.test(v) && +v >= 1 && +v <= max), `Enter 1–${max}`);

export const conciergeSchema = z
  .object({
    name: z.string().trim().min(1, "Please add your name").max(100),
    whatsapp: requiredPhone,
    email: optionalEmail,
    services: z.array(z.string()).min(1, "Choose at least one service"),
    occasion: z.string().min(1, "Choose an occasion"),
    budget: z.string().min(1, "Choose a budget"),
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
