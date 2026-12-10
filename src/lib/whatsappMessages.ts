// Per-route WhatsApp pre-filled messages. Extend by adding a new route key.
// Messages are encoded at runtime via encodeURIComponent — never hardcode encoded strings here.

export const WHATSAPP_MESSAGES: Record<string, string> = {
  "/": "Hi SVRM Group, I'd like to enquire about your services.",
  "/rentals": "Hi SVRM Group, I'd like to enquire about vehicle rentals.",
  "/stays": "Hi SVRM Group, I'd like to enquire about accommodation and villa stays.",
  "/tours": "Hello SVRM Group, I would like to enquire about a private chauffeured tour in Cape Town. Please assist with availability and pricing.",
  "/security": "Hi SVRM Group, I'd like to enquire about security services.",
  "/custom": "Hi SVRM Group, I'd like to enquire about a custom itinerary.",
  "/concierge": "Hi SVRM Group, I'd like help planning my trip.",
  "/experiences": "Hi SVRM Group, I'd like to enquire about a custom itinerary.",
  "/airport-transfers": "Hi SVRM Group, I'd like to book an airport transfer.",
  "/chauffeur": "Hello SVRM Group, I would like to enquire about luxury chauffeur services in Cape Town. Please assist with availability and pricing.",
  "/aquila-safari": "Hi SVRM Group, I'd like to enquire about the Aquila safari day trip.",
  "/tours/aquila-safari": "Hi SVRM Group, I'd like to enquire about the Aquila safari day trip.",
};

// wa.me/svrmgroup is not a guaranteed vanity resolver — the numeric E.164 form is stable.
export const WHATSAPP_BASE = "https://wa.me/27730641481";

export function whatsappMessageFor(pathname: string): string {
  const exact = WHATSAPP_MESSAGES[pathname];
  if (exact) return exact;
  const seg = "/" + (pathname.split("/").filter(Boolean)[0] ?? "");
  return WHATSAPP_MESSAGES[seg] ?? WHATSAPP_MESSAGES["/"];
}

export function whatsappUrlFor(pathname: string): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(whatsappMessageFor(pathname))}`;
}
