import { WHATSAPP_DISPLAY_NUMBER } from "@/lib/whatsapp";

// Shared by the visible Concierge FAQ and its FAQPage schema so they cannot diverge.
export const CONCIERGE_FAQ: { q: string; a: string }[] = [
  { q: "What can the SVRM concierge arrange in Cape Town?", a: "Private chauffeurs, luxury villas and stays, private jets and helicopters, yacht charters, private tours, airport transfers, security, private chefs and celebrations — all arranged by one SVRM concierge." },
  { q: "Can you handle unusual or one-off requests?", a: "Yes. The rarer the idea, the more we like it — a proposal at sunrise on a mountain, a specific classic car, a private dinner in a vineyard, a helicopter to a wedding. Tell us exactly what you have in mind and your concierge will arrange it, or tell you straight away if it cannot be done." },
  { q: "How do I plan my trip with SVRM?", a: "Fill in the trip-planning form with your dates, occasion, number of guests and budget. Your concierge replies on WhatsApp with a tailored plan." },
  { q: "Can I plan a honeymoon, anniversary, birthday or proposal?", a: "Yes. Choose your occasion in the form and tell us about the moment you have in mind — your concierge plans every detail around it." },
  { q: "Do I need a set budget?", a: "No. Type the budget you are comfortable with in your own currency, or write \"Not sure yet\" and your concierge will suggest options." },
  { q: "How quickly will the concierge reply?", a: `Your concierge replies on WhatsApp as soon as possible. You can also message ${WHATSAPP_DISPLAY_NUMBER} directly.` },
  { q: "Do you only plan trips in South Africa?", a: "No. Cape Town is home, but your concierge plans trips worldwide — villas, chauffeurs, private jets, yachts and experiences wherever you are going, with the same details confirmed before anything is booked." },
  { q: "Do you arrange travel beyond Cape Town?", a: "Yes. Within South Africa we cover the Winelands, the Garden Route and beyond, and we coordinate the rest of your journey internationally." },
];
