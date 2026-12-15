import { describe, it, expect } from "vitest";
import { enquiryToBookingDraft } from "./enquiryToBooking";

const base = { name: " Jane ", email: null, phone: "+27 82", subject: "Chauffeur", message: "Need a car", reference: "SV-1" };

describe("enquiryToBookingDraft", () => {
  it("uses booking value before the quote for the price", () => {
    expect(enquiryToBookingDraft({ ...base, quote_amount: 9000, booking_value: 12000 }).items[0].amount).toBe(12000);
    expect(enquiryToBookingDraft({ ...base, quote_amount: 9000 }).items[0].amount).toBe(9000);
    expect(enquiryToBookingDraft(base).items[0].amount).toBe(0);
  });
  it("spans the end date over chauffeur days", () => {
    const d = enquiryToBookingDraft({ ...base, booking_date: "2026-12-30", chauffeur_days: 3 });
    expect([d.start_date, d.end_date, d.items[0].qty]).toEqual(["2026-12-30", "2027-01-01", 3]);
  });
  it("keeps the client details and the request in notes", () => {
    const d = enquiryToBookingDraft(base);
    expect(d.client_name).toBe("Jane");
    expect(d.notes).toContain("SV-1");
    expect(d.notes).toContain("Need a car");
  });
});
