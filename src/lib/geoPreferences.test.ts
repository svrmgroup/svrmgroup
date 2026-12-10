import { describe, expect, it } from "vitest";
import { currencyForCountry, languageForCountry, preferencesForCountry } from "./geoPreferences";

describe("visitor country preferences", () => {
  it.each([
    ["ZA", "en", "ZAR"],
    ["GB", "en", "GBP"],
    ["US", "en", "USD"],
    ["DE", "de", "EUR"],
    ["CH", "de", "CHF"],
    ["NL", "nl", "EUR"],
    ["AE", "ar", "AED"],
    ["JP", "ja", "JPY"],
  ])("uses the home language and supported currency for %s", (country, language, currency) => {
    expect(preferencesForCountry(country)).toEqual({ language, currency });
  });

  it("accepts lower-case country codes", () => {
    expect(languageForCountry("de")).toBe("de");
    expect(currencyForCountry("gb")).toBe("GBP");
  });

  it("falls back to English and rand for an unsupported country", () => {
    expect(preferencesForCountry("NZ")).toEqual({ language: "en", currency: "ZAR" });
  });
});
