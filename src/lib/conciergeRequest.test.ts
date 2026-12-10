import { describe, it, expect } from "vitest";
import { conciergeBudgetOptions, conciergeSchema, conciergeSummary, createConciergeSchema } from "./conciergeRequest";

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
  it("keeps a typed budget after price filtering", () => {
    const url = buildWhatsAppUrlRaw(conciergeWhatsAppText(conciergeSchema.parse({ ...base, budget: "R120,000 – R150,000" })));
    expect(decodeURIComponent(url)).toContain("ZAR 120,000 – ZAR 150,000");
  });
});

describe("typed budgets", () => {
  it("shows a plain number as ZAR", () => {
    expect(conciergeSummary(conciergeSchema.parse({ ...base, budget: "120000" }))).toContain("Budget: R120,000");
    expect(conciergeSummary(conciergeSchema.parse({ ...base, budget: "120 000" }))).toContain("Budget: R120,000");
  });
  it("keeps a budget with its own currency as written", () => {
    expect(conciergeSummary(conciergeSchema.parse({ ...base, budget: "$60,000" }))).toContain("Budget: $60,000");
    expect(conciergeSummary(conciergeSchema.parse({ ...base, budget: "R120,000 for 7 nights" }))).toContain("Budget: R120,000 for 7 nights");
  });
  it("accepts 'not sure' wording", () => {
    expect(conciergeSummary(conciergeSchema.parse({ ...base, budget: "Not sure" }))).toContain("Budget: Not sure yet");
  });
  it("rejects a budget with no amount", () => {
    expect(conciergeSchema.safeParse({ ...base, budget: "plenty" }).success).toBe(false);
  });
  it("labels a plain typed number with the selected currency", () => {
    const gbp = createConciergeSchema("GBP").parse({ ...base, budget: "120000" });
    const usd = createConciergeSchema("USD").parse({ ...base, budget: "120 000" });
    expect(conciergeSummary(gbp)).toContain("Budget: GBP 120,000");
    expect(conciergeSummary(usd)).toContain("Budget: USD 120,000");
  });
  it("converts the example and quick-pick ranges with the site's currency formatter", () => {
    const options = conciergeBudgetOptions((zar) => `£${zar / 1000}k`);
    expect(options.slice(0, 5)).toEqual([
      "Under £25k", "£25k – £50k", "£50k – £100k", "£100k – £250k", "£250k+",
    ]);
  });
});
