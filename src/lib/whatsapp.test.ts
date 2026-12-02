import { describe, it, expect } from "vitest";
import { buildWhatsAppUrl, WHATSAPP_URL } from "./whatsapp";
const text = (u: string) => new URL(u).searchParams.get("text");
describe("buildWhatsAppUrl", () => {
  it("names the chosen item", () => {
    expect(text(buildWhatsAppUrl("the Rolls-Royce Phantom"))).toContain("enquire about the Rolls-Royce Phantom.");
  });
  it("keeps full messages and drops prices", () => {
    expect(text(buildWhatsAppUrl("Hi SVRM, I want the Urus from R37,500/day please"))).toBe("Hi SVRM, I want the Urus please");
  });
  it("falls back to the generic link", () => { expect(buildWhatsAppUrl()).toBe(WHATSAPP_URL); });
});
import { withServiceMessage } from "./enquiryTracking";
describe("withServiceMessage", () => {
  it("leaves links to other numbers alone", () => {
    const href = "https://wa.me/447700900123?text=Hi";
    expect(withServiceMessage(href, "/admin/enquiries", "SV-ABCDE")).toBe(href);
  });
});

describe("WhatsApp price filter keeps guest details", () => {
  it("keeps model names, months and words before numbers", async () => {
    const { buildWhatsAppUrl } = await import("./whatsapp");
    const msg = decodeURIComponent(buildWhatsAppUrl("Robinson R44, 14–18 Mar 2026, for 3 days, under 10"));
    expect(msg).toContain("Robinson R44");
    expect(msg).toContain("Mar 2026");
    expect(msg).toContain("for 3 days");
    expect(msg).toContain("under 10");
  });
  it("still removes rand prices", async () => {
    const { buildWhatsAppUrl } = await import("./whatsapp");
    const msg = decodeURIComponent(buildWhatsAppUrl("Phantom from R40,000/day"));
    expect(msg).not.toContain("40");
  });
});
