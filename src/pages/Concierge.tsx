import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { toast } from "sonner";
import { Check } from "lucide-react";
import Nav from "@/components/svrm/Nav";
import Footer from "@/components/svrm/Footer";
import PhoneField from "@/components/svrm/PhoneField";
import SmartImage from "@/components/svrm/SmartImage";
import { Seo } from "@/components/Seo";
import { supabase } from "@/integrations/supabase/client";
import { reportConversion } from "@/lib/adsConsent";
import { emailOrNull } from "@/lib/contactValidation";
import { newReference, trackingFields } from "@/lib/enquiryTracking";
import { buildWhatsAppUrlRaw } from "@/lib/whatsapp";
import {
  CONCIERGE_OCCASIONS, CONCIERGE_SERVICES,
  createConciergeSchema, conciergeSummary, conciergeWhatsAppText, type ConciergeRequest,
} from "@/lib/conciergeRequest";
import { CONCIERGE_FAQ } from "@/data/conciergeFaq";
import { useCurrency } from "@/lib/currency";
import phantom from "@/assets/vehicles/phantom-refreshed-4k.jpg.asset.json";
import villa from "@/assets/stays/a-la-penthouse/05-living-sea.jpg.asset.json";
import jet from "@/assets/aviation/jet-heavy.jpg";
import yacht from "@/assets/svc-exp-yacht.jpg";

const showcase = [
  { img: villa.url, title: "Villas & penthouses", body: "Sea-view residences, chosen for you." },
  { img: phantom.url, title: "Rolls-Royce & chauffeurs", body: "From airport arrival to every evening out." },
  { img: jet, title: "Private jets & helicopters", body: "Fly in, island-hop or skip the traffic." },
  { img: yacht, title: "Yachts & experiences", body: "Sunset charters, chefs, celebrations." },
];

const steps = [
  { n: "01", title: "Tell us your plans", body: "A two-minute form — dates, budget and what you'd love." },
  { n: "02", title: "We design it", body: "Your concierge shapes a tailored proposal, usually within hours." },
  { n: "03", title: "You simply arrive", body: "One contact on WhatsApp handles every detail." },
];

type Form = Omit<ConciergeRequest, "services"> & { services: string[] };
const empty: Form = {
  name: "", whatsapp: "", email: "", services: [], occasion: "", budget: "",
  startDate: "", endDate: "", guests: "", rooms: "", details: "",
};

const input = "w-full bg-transparent border-b border-border/60 px-0 py-3 text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none transition-colors";
const labelCls = "block text-[11px] uppercase tracking-[0.2em] text-muted-foreground";
const chip = (on: boolean) =>
  `px-4 py-2.5 text-xs tracking-wide border transition-colors duration-300 ${on ? "border-primary bg-primary text-primary-foreground" : "border-border/60 text-foreground hover:border-primary/70"}`;

const Concierge = () => {
  const location = useLocation();
  const { currency, format } = useCurrency();
  const schema = useMemo(() => createConciergeSchema(currency), [currency]);
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState<{ ref: string; wa: string } | null>(null);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e));
  };
  const toggleService = (s: string) =>
    set("services", form.services.includes(s) ? form.services.filter((x) => x !== s) : [...form.services, s]);
  const err = (k: keyof Form) => errors[k] && <p className="mt-1 text-xs text-destructive">{errors[k]}</p>;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Partial<Record<keyof Form, string>> = {};
      for (const i of parsed.error.issues) {
        const k = i.path[0] as keyof Form;
        if (!errs[k]) errs[k] = i.message;
      }
      setErrors(errs);
      toast.error("Please complete the highlighted fields.");
      return;
    }
    setErrors({});
    setSubmitting(true);
    const d = parsed.data;
    const ref = newReference();
    const tracking = await trackingFields(location.pathname);
    const { error } = await supabase.from("enquiries").insert({
      ...tracking,
      reference: ref,
      name: d.name,
      phone: d.whatsapp,
      email: emailOrNull(d.email),
      subject: `Concierge trip plan — ${d.occasion}`,
      message: conciergeSummary(d),
      booking_date: d.startDate || null,
      party_size: d.guests ? Number(d.guests) : null,
      source_page: location.pathname,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Couldn't send. Please try again or message us on WhatsApp.");
      return;
    }
    setSent({ ref, wa: buildWhatsAppUrlRaw(conciergeWhatsAppText(d, ref)) });
    toast.success("Request received. Your concierge will be in touch within hours.");
    void reportConversion("enquiry");
    document.getElementById("plan")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="bg-background text-foreground min-h-screen">
      <Seo
        title="Luxury Concierge Cape Town | Plan Your Trip — SVRM Group"
        description="Plan your trip with SVRM's private concierge — villas, Rolls-Royce chauffeurs, private jets, yachts, tours and celebrations in Cape Town and anywhere you are going, tailored to your budget, occasion and the most unusual request."
        path="/concierge"
        keywords="luxury concierge Cape Town, Cape Town concierge service, concierge services Cape Town, luxury travel concierge South Africa, Cape Town luxury trip planning, plan my Cape Town trip, bespoke Cape Town holiday, VIP travel Cape Town, Rolls-Royce chauffeur Cape Town, luxury villa Cape Town with chauffeur, helicopter charter Cape Town, birthday planner Cape Town, proposal planner Cape Town, wedding concierge Cape Town, luxury Winelands trip, Garden Route luxury trip, private concierge Cape Town, VIP concierge South Africa, Cape Town trip planner, bespoke travel Cape Town, luxury villa and chauffeur Cape Town, private jet Cape Town, yacht charter Cape Town, honeymoon planner Cape Town, anniversary planner Cape Town, private chef Cape Town, event concierge Cape Town, worldwide luxury concierge, international trip planner, bespoke travel worldwide, unique experiences Cape Town, unusual request concierge, one off experiences Cape Town, global concierge service, plan a trip anywhere in the world"
        jsonLd={[
          { "@context": "https://schema.org", "@type": "Service", serviceType: "Luxury Concierge", name: "SVRM Concierge — Plan Your Trip", provider: { "@type": "Organization", name: "SVRM Group", url: "https://svrm.group/" }, areaServed: [{ "@type": "City", name: "Cape Town" }, { "@type": "Country", name: "South Africa" }, { "@type": "Place", name: "Worldwide" }], url: "https://svrm.group/concierge", hasOfferCatalog: { "@type": "OfferCatalog", name: "SVRM Concierge services", itemListElement: CONCIERGE_SERVICES.filter((s) => s !== "Something else").map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })) } },
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: CONCIERGE_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
          { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://svrm.group/" }, { "@type": "ListItem", position: 2, name: "Concierge", item: "https://svrm.group/concierge" }] },
        ]}
      />
      <Nav />

      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-end overflow-hidden">
        <SmartImage src={phantom.url} priority sizes="100vw" alt="Rolls-Royce Phantom with SVRM chauffeur" wrapperClassName="absolute inset-0 w-full h-full" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero-overlay)" }} aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent" aria-hidden="true" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 pb-20 md:pb-28 text-center">
          <p className="eyebrow">SVRM Concierge · Cape Town</p>
          <h1 className="font-serif text-5xl md:text-7xl mt-6 text-foreground leading-[1.05]">
            Your trip, arranged<br className="hidden md:block" /> by one concierge.
          </h1>
          <div className="gold-divider w-16 mx-auto mt-8" />
          <p className="mt-8 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Villas, chauffeurs, private jets, yachts and every detail in between — in Cape Town and anywhere you are going. Tell us what you need, however unusual — we take care of the rest.
          </p>
          <a href="#plan" className="inline-block mt-10 px-10 py-4 bg-primary text-primary-foreground text-xs uppercase tracking-[0.32em] font-medium hover:bg-primary-glow transition-colors duration-500 shadow-[var(--shadow-gold)]">
            Plan my trip
          </a>
        </div>
      </section>

      {/* Showcase */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="eyebrow">Everything, in one place</p>
            <h2 className="font-serif text-3xl md:text-5xl mt-5 text-foreground">One request. Every service.</h2>
          </div>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {showcase.map((s) => (
              <div key={s.title} className="group relative aspect-[3/4] overflow-hidden border border-border/40">
                <SmartImage src={s.img} alt={s.title} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" wrapperClassName="absolute inset-0 w-full h-full" className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" aria-hidden="true" />
                <div className="absolute bottom-0 p-6">
                  <h3 className="font-serif text-2xl text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-20 bg-surface-deep border-y border-border/30">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((s) => (
            <div key={s.n} className="text-center md:text-left">
              <p className="eyebrow">{s.n}</p>
              <h3 className="font-serif text-2xl mt-3 text-foreground">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form */}
      <section id="plan" className="py-20 md:py-28 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center">
            <p className="eyebrow">Plan your trip</p>
            <h2 className="font-serif text-3xl md:text-5xl mt-5 text-foreground">Tell us what you need.</h2>
            <div className="gold-divider w-12 mx-auto mt-8" />
            <p className="mt-6 text-muted-foreground">Fields marked * are required. Your concierge replies personally on WhatsApp.</p>
          </div>

          {sent ? (
            <div className="mt-14 border border-primary/40 bg-surface-raised p-10 text-center">
              <Check className="mx-auto h-10 w-10 text-gold" aria-hidden="true" />
              <p className="font-serif text-3xl mt-5 text-foreground">Your request is with us.</p>
              <p className="mt-4 text-sm text-muted-foreground">Your concierge will message you on WhatsApp within hours.</p>
              <p className="mt-5 text-xs uppercase tracking-[0.24em] text-gold">
                Your reference: <span className="notranslate" translate="no">{sent.ref}</span>
              </p>
              <a href={sent.wa} target="_blank" rel="noopener noreferrer" data-wa-source="concierge" className="inline-block mt-8 px-8 py-4 border border-primary/60 text-gold text-xs uppercase tracking-[0.32em] hover:bg-primary hover:text-primary-foreground transition-colors duration-500">
                Also send on WhatsApp
              </a>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-14 space-y-12">
              <fieldset>
                <legend className="font-serif text-2xl text-foreground">1. About you</legend>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelCls} htmlFor="c-name">Full name *</label>
                    <input id="c-name" className={input} value={form.name} onChange={(e) => set("name", e.target.value)} maxLength={100} autoComplete="name" />
                    {err("name")}
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="c-email">Email (optional)</label>
                    <input id="c-email" type="email" className={input} value={form.email} onChange={(e) => set("email", e.target.value)} maxLength={255} autoComplete="email" />
                    {err("email")}
                  </div>
                </div>
                <div className="mt-6 min-w-0">
                  <span className={labelCls}>WhatsApp number *</span>
                  <PhoneField value={form.whatsapp} onChange={(v) => set("whatsapp", v)} className={input} placeholder="WhatsApp number" ariaLabel="WhatsApp number" required />
                  {err("whatsapp")}
                </div>
              </fieldset>

              <fieldset>
                <legend className="font-serif text-2xl text-foreground">2. What can we arrange? *</legend>
                <p className="mt-2 text-sm text-muted-foreground">Choose as many as you like.</p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {CONCIERGE_SERVICES.map((s) => (
                    <button key={s} type="button" aria-pressed={form.services.includes(s)} onClick={() => toggleService(s)} className={chip(form.services.includes(s))}>
                      {s}
                    </button>
                  ))}
                </div>
                {err("services")}
              </fieldset>

              <fieldset>
                <legend className="font-serif text-2xl text-foreground">3. Your trip</legend>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelCls} htmlFor="c-occasion">Occasion *</label>
                    <select id="c-occasion" className={`${input} bg-background`} value={form.occasion} onChange={(e) => set("occasion", e.target.value)}>
                      <option value="">Select an occasion</option>
                      {CONCIERGE_OCCASIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                    {err("occasion")}
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="c-budget">Total budget *</label>
                    <input
                      id="c-budget"
                      className={input}
                      value={form.budget}
                      onChange={(e) => set("budget", e.target.value)}
                      maxLength={60}
                      placeholder={`Type your own — e.g. ${format(120000)}`}
                      autoComplete="off"
                    />
                    {err("budget")}
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="c-start">Arrival date</label>
                    <input id="c-start" type="date" className={input} value={form.startDate} onChange={(e) => set("startDate", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="c-end">Departure date</label>
                    <input id="c-end" type="date" min={form.startDate || undefined} className={input} value={form.endDate} onChange={(e) => set("endDate", e.target.value)} />
                    {err("endDate")}
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="c-guests">Number of guests</label>
                    <input id="c-guests" type="number" inputMode="numeric" min={1} max={200} className={input} value={form.guests} onChange={(e) => set("guests", e.target.value)} />
                    {err("guests")}
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="c-rooms">Rooms needed (if any)</label>
                    <input id="c-rooms" type="number" inputMode="numeric" min={1} max={50} className={input} value={form.rooms} onChange={(e) => set("rooms", e.target.value)} />
                    {err("rooms")}
                  </div>
                </div>
              </fieldset>

              <fieldset>
                <legend className="font-serif text-2xl text-foreground">4. Tell us about your trip *</legend>
                <textarea id="c-details" aria-label="Tell us about your trip" className={`${input} mt-4 resize-none min-h-[150px]`} placeholder="Where you'd like to stay, what you'd love to do, and the most unusual request on your list…" value={form.details} onChange={(e) => set("details", e.target.value)} maxLength={2000} />
                {err("details")}
              </fieldset>

              <div className="text-center">
                <button type="submit" disabled={submitting} className="w-full sm:w-auto px-12 py-5 bg-primary text-primary-foreground text-xs uppercase tracking-[0.32em] font-medium hover:bg-primary-glow transition-colors duration-500 shadow-[var(--shadow-gold)] disabled:opacity-60">
                  {submitting ? "Sending…" : "Send my request"}
                </button>
                <p className="mt-5 text-xs text-muted-foreground/70">Privacy is the standard. Your details are used only to plan your trip.</p>
              </div>
            </form>
          )}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-20" aria-labelledby="concierge-faq">
        <p className="eyebrow text-center">Questions</p>
        <h2 id="concierge-faq" className="font-serif text-3xl md:text-4xl text-center mt-4">Concierge FAQ</h2>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {CONCIERGE_FAQ.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="cursor-pointer list-none flex justify-between gap-4 font-medium text-foreground">
                {f.q}<span className="text-primary group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Concierge;
