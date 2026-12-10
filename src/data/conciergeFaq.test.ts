import { describe, expect, it } from "vitest";
import { WHATSAPP_DISPLAY_NUMBER } from "@/lib/whatsapp";
import { CONCIERGE_FAQ } from "./conciergeFaq";

describe("concierge FAQ", () => {
  it("has a question and answer for every entry", () => {
    for (const f of CONCIERGE_FAQ) {
      expect(f.q.trim().length).toBeGreaterThan(0);
      expect(f.a.trim().length).toBeGreaterThan(0);
    }
  });

  it("says trips are planned worldwide, not only South Africa", () => {
    const worldwide = CONCIERGE_FAQ.find((f) => /worldwide|anywhere you are going/i.test(f.a));
    expect(worldwide?.q).toContain("South Africa");
    expect(worldwide?.a).toMatch(/Cape Town is home/i);
  });

  it("invites unusual or one-off requests", () => {
    const unusual = CONCIERGE_FAQ.find((f) => /unusual|one-off|rarer the idea/i.test(f.q + f.a));
    expect(unusual?.a).toMatch(/cannot be done/i);
  });

  it("points the reply-time answer at SVRM's WhatsApp number", () => {
    const reply = CONCIERGE_FAQ.find((f) => /reply/i.test(f.q));
    expect(reply?.a).toContain(WHATSAPP_DISPLAY_NUMBER);
  });
});
