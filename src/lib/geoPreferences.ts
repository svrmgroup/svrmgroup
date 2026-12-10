import type { Currency } from "./currency";

const GEO_COUNTRY_KEY = "svrm-geo-country";
const GEO_DONE_KEY = "svrm-lang-geo-checked";

// Country → preferred site language. English is the fallback, including ZA.
const COUNTRY_LANG: Record<string, string> = {
  AE: "ar", SA: "ar", QA: "ar", KW: "ar", OM: "ar", BH: "ar",
  EG: "ar", MA: "ar", JO: "ar", LB: "ar", IQ: "ar", DZ: "ar", TN: "ar",
  CN: "zh-CN", HK: "zh-TW", TW: "zh-TW", SG: "zh-CN",
  FR: "fr", BE: "fr", LU: "fr", CI: "fr", SN: "fr",
  DE: "de", AT: "de", CH: "de",
  ES: "es", MX: "es", AR: "es", CL: "es", CO: "es", PE: "es",
  PT: "pt", BR: "pt", AO: "pt", MZ: "pt",
  IT: "it",
  RU: "ru", BY: "ru", KZ: "ru",
  JP: "ja",
  KR: "ko",
  IN: "hi",
  NL: "nl",
  TR: "tr",
  PL: "pl",
  SE: "sv",
  IL: "he",
  TH: "th",
  VN: "vi",
  ID: "id",
};

// Only currencies already offered by the site are selected automatically.
const COUNTRY_CURRENCY: Record<string, Currency> = {
  ZA: "ZAR",
  US: "USD",
  GB: "GBP", IM: "GBP", JE: "GBP", GG: "GBP",
  AE: "AED",
  AU: "AUD",
  CA: "CAD",
  CH: "CHF", LI: "CHF",
  JP: "JPY",
  CN: "CNY",
  IN: "INR",
  SA: "SAR",
  DE: "EUR", AT: "EUR", BE: "EUR", FR: "EUR", IE: "EUR", NL: "EUR",
  IT: "EUR", ES: "EUR", PT: "EUR", LU: "EUR", FI: "EUR", GR: "EUR",
};

export const languageForCountry = (country?: string | null): string =>
  COUNTRY_LANG[(country || "").toUpperCase()] || "en";

export const currencyForCountry = (country?: string | null): Currency =>
  COUNTRY_CURRENCY[(country || "").toUpperCase()] || "ZAR";

export const preferencesForCountry = (country?: string | null) => ({
  language: languageForCountry(country),
  currency: currencyForCountry(country),
});

const readCountry = (): string | null => {
  try {
    const country = sessionStorage.getItem(GEO_COUNTRY_KEY);
    return country && /^[A-Z]{2}$/.test(country) ? country : null;
  } catch {
    return null;
  }
};

let pendingCountry: Promise<string | null> | null = null;

/** One shared country lookup for language and currency; a saved manual choice still wins. */
export const detectVisitorCountry = (): Promise<string | null> => {
  if (typeof window === "undefined") return Promise.resolve(null);
  const cached = readCountry();
  if (cached) return Promise.resolve(cached);
  if (pendingCountry) return pendingCountry;
  try {
    if (sessionStorage.getItem(GEO_DONE_KEY)) return Promise.resolve(null);
  } catch {}

  pendingCountry = fetch("https://ipapi.co/json/")
    .then((response) => {
      if (!response.ok) throw new Error("Country lookup failed");
      return response.json();
    })
    .then((data) => {
      const country = typeof data?.country_code === "string" ? data.country_code.toUpperCase() : null;
      if (country && /^[A-Z]{2}$/.test(country)) {
        try { sessionStorage.setItem(GEO_COUNTRY_KEY, country); } catch {}
        return country;
      }
      return null;
    })
    .catch(() => null)
    .finally(() => {
      try { sessionStorage.setItem(GEO_DONE_KEY, "1"); } catch {}
      pendingCountry = null;
    });

  return pendingCountry;
};
