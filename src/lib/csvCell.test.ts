import { describe, it, expect } from "vitest";
import { csvCell } from "./csvCell";
describe("csvCell", () => {
  it("neutralises formula-leading text", () => { expect(csvCell("=HYPERLINK(1)")).toBe(`"'=HYPERLINK(1)"`); });
  it("neutralises scraped values beginning with plus", () => { expect(csvCell("+admin@example.com")).toBe(`"'+admin@example.com"`); });
  it("keeps negative numbers", () => { expect(csvCell(-5)).toBe("-5"); });
  it("quotes commas", () => { expect(csvCell("a,b")).toBe(`"a,b"`); });
});
