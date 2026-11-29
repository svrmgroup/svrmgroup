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
