import type { LineItem } from "@/lib/confirmationMessage";

export interface EnquiryForBooking {
  name: string;
  email: string | null;
  phone: string | null;
  subject: string;
  service?: string | null;
  message: string;
  reference?: string | null;
  booking_date?: string | null;
  party_size?: number | null;
  chauffeur_days?: number | null;
  quote_amount?: number | null;
  booking_value?: number | null;
}

export interface BookingDraft {
  client_name: string;
  client_email: string;
  client_phone: string;
  currency: string;
  start_date: string;
  end_date: string;
  items: LineItem[];
  notes: string;
}

/** Adds whole days to a yyyy-mm-dd date. */
const addDays = (iso: string, days: number) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

/** Turns an enquiry into a draft manual booking. Price uses the agreed booking value, then the quote, else 0. */
export function enquiryToBookingDraft(e: EnquiryForBooking): BookingDraft {
  const days = e.chauffeur_days && e.chauffeur_days > 0 ? e.chauffeur_days : null;
  const amount = Number(e.booking_value ?? e.quote_amount ?? 0) || 0;
  const start = e.booking_date || "";
  const end = start && days ? addDays(start, days - 1) : start;
  const label = (e.service || e.subject || "Booking").trim();
  const notes = [
    e.reference ? `From enquiry ${e.reference}` : "From website enquiry",
    e.party_size ? `Guests: ${e.party_size}` : "",
    e.message?.trim() ? `Request: ${e.message.trim()}` : "",
  ].filter(Boolean).join("\n");
  return {
    client_name: e.name.trim(),
    client_email: e.email?.trim() || "",
    client_phone: e.phone?.trim() || "",
    currency: "ZAR",
    start_date: start,
    end_date: end,
    items: [{ label, qty: days ?? 1, unit: "day", amount }],
    notes,
  };
}
