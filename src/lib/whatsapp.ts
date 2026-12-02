// Single source of truth for SVRM contact endpoints.
export const WHATSAPP_NUMBER = "27730641481";
export const WHATSAPP_DISPLAY_NUMBER = "+27 73 064 1481";
export const CONCIERGE_EMAIL = "concierge@svrm.group";
export const SOCIAL_HANDLE = "@SVRMGROUP";
export const INSTAGRAM_URL = "https://www.instagram.com/svrmgroup/";
export const TIKTOK_URL = "https://www.tiktok.com/@svrmgroup";

/**
 * Default WhatsApp link used across the site. On tap, WhatsAppClickTracker swaps this
 * generic prefill for the page's service message and adds an enquiry reference
 * (owner request, Dec 2026 campaigns). Never put prices in prefilled messages.
 */
export const WHATSAPP_URL =
  "https://wa.me/27730641481?text=Hi%20SVRM%20Group%2C%20I%27d%20like%20to%20make%20an%20enquiry.%20Please%20assist%20me%20with%20availability%20and%20booking%20details";

const withText = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
/** Prices never go into prefilled messages (owner rule). */
const noPrices = (t: string) => t.replace(/\s*(?:[Ff]rom\s+)?\bR\s?(?:\d{1,3}(?:[ ,]\d{3})+|\d{3,})(?:\.\d+)?(?:\s*(?:\/|per)\s*[a-z]+)?/g, "").replace(/\s{2,}/g, " ").trim();

/** WhatsApp link naming the exact vehicle, property or service the guest picked. Full messages ("Hi ...") pass through. */
export const buildWhatsAppUrl = (subject?: string) => {
  const s = noPrices(subject || "");
  if (!s) return WHATSAPP_URL;
  if (/^(hi|hello|hallo)\b/i.test(s)) return withText(s);
  return withText(`Hi SVRM Group, I'd like to enquire about ${s.replace(/[.\s]+$/, "")}. Please assist me with availability and booking details.`);
};

/** WhatsApp link with an exact prefilled message. */
export const buildWhatsAppUrlRaw = (fullMessage?: string) => {
  const s = noPrices(fullMessage || "");
  return s ? withText(s) : WHATSAPP_URL;
};
