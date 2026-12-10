import { describe, it, expect } from "vitest";
import { conciergeSchema, conciergeSummary } from "./conciergeRequest";

const base = {
  name: "Anna", whatsapp: "+447700900123", email: "", services: ["Villa or stay"],
  occasion: "Honeymoon", budget: "R250,000+", startDate: "", endDate: "", guests: "", rooms: "", details: "Ten days",
};

describe("concierge request", () => {
  it("requires a WhatsApp number", () => {
    expect(conciergeSchema.safeParse({ ...base, whatsapp: "" }).success).toBe(false);
  });
  it("accepts a request without email", () => {
    expect(conciergeSchema.safeParse(base).success).toBe(true);
  });
  it("requires budget, occasion and a service", () => {
    expect(conciergeSchema.safeParse({ ...base, budget: "" }).success).toBe(false);
    expect(conciergeSchema.safeParse({ ...base, occasion: "" }).success).toBe(false);
    expect(conciergeSchema.safeParse({ ...base, services: [] }).success).toBe(false);
  });
  it("rejects an end date before the start date", () => {
    expect(conciergeSchema.safeParse({ ...base, startDate: "2026-12-20", endDate: "2026-12-18" }).success).toBe(false);
  });
  it("keeps budget and rooms in the summary", () => {
    const s = conciergeSummary(conciergeSchema.parse({ ...base, rooms: "3" }));
    expect(s).toContain("Budget: R250,000+");
    expect(s).toContain("Rooms needed: 3");
  });
});

import { buildWhatsAppUrlRaw } from "./whatsapp";
import { conciergeWhatsAppText } from "./conciergeRequest";
describe("concierge WhatsApp text", () => {
  it("keeps the budget after price filtering", () => {
    const url = buildWhatsAppUrlRaw(conciergeWhatsAppText(conciergeSchema.parse({ ...base, budget: "R50,000 – R100,000" })));
    expect(decodeURIComponent(url)).toContain("ZAR 50,000 – ZAR 100,000");
  });
});
