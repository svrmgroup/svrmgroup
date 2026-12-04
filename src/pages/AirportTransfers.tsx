import { reportConversion } from "@/lib/adsConsent";
import { requiredPhone, optionalEmail, emailOrNull, PHONE_REQUIRED_MSG } from "@/lib/contactValidation";
import { useEffect, useMemo, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { Seo } from "@/components/Seo";
import Nav from "@/components/svrm/Nav";
import Footer from "@/components/svrm/Footer";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { MessageCircle, Send, Minus, Plus, PlaneLanding, PlaneTakeoff, ArrowLeft, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import PhoneField from "@/components/svrm/PhoneField";
import hero from "@/assets/airport-transfers-hero.jpg";
import SmartImage from "@/components/svrm/SmartImage";
import { newReference, trackingFields } from "@/lib/enquiryTracking";
import { vehicles as fleet } from "@/data/vehicles";
import { VehicleImage } from "@/components/svrm/airport/CabinPanel";
import TimeSelect from "@/components/svrm/airport/TimeSelect";
import {
  AIRPORTS, airportName, SPECIAL_ITEMS, TRANSFER_VEHICLES, approvedFare, passengersOf, recommendVehicles, transferMessage,
  transferWhatsAppHref, updateTrip, useTrip, vehicleLabel, canSelectVehicle,
} from "@/lib/airportTransfer";
import { formatEnquiryDate } from "@/lib/listingEnquiry";
import AddressField from "@/components/svrm/airport/AddressField";

const today = () => new Date().toISOString().slice(0, 10);
const inputCls = "w-full bg-surface-raised/60 border border-border/60 px-4 py-3 text-sm text-foreground focus:border-primary outline-none [color-scheme:dark]";
const imageOf = (slug: string) => fleet.find((v) => v.slug === slug)?.image;

const Counter = ({ label, value, onChange, min = 0, max = 30 }: { label: string; value: number; onChange: (n: number) => void; min?: number; max?: number }) => (
  <div className="flex items-center justify-between gap-3 border border-border/50 px-4 py-3">
    <span className="text-sm">{label}</span>
    <div className="flex items-center gap-3">
      <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))} className="h-8 w-8 border border-border/60 flex items-center justify-center disabled:opacity-30 hover:border-gold"><Minus className="h-3.5 w-3.5" /></button>
      <span className="w-6 text-center tabular-nums" aria-live="polite" aria-label={`${label}: ${value}`}>{value}</span>
      <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))} className="h-8 w-8 border border-border/60 flex items-center justify-center disabled:opacity-30 hover:border-gold"><Plus className="h-3.5 w-3.5" /></button>
    </div>
  </div>
);

const Field = ({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) => (
  <label className="flex flex-col gap-1.5">
    <span className="eyebrow">{label}</span>
    {children}
    {hint && <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">{hint}</span>}
  </label>
);


const AirportTransfers = () => {
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const step = (params.get("step") as "journey" | "vehicle" | "review") || "journey";
  const goTo = (s: string) => {
    setParams((p) => { const n = new URLSearchParams(p); if (s === "journey") n.delete("step"); else n.set("step", s); return n; });
    document.getElementById("transfer")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const trip = useTrip();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [missing, setMissing] = useState(false);

  const message = useMemo(() => transferMessage(trip), [trip]);
  const waHref = transferWhatsAppHref(trip);
  const pax = passengersOf(trip);
  const ranked = useMemo(() => recommendVehicles(trip), [trip]);
  const isArrival = trip.direction === "arrival";
  const timeLabel = isArrival ? "Scheduled landing time" : "Pickup time";
  const returnTimeLabel = isArrival ? "Pickup time" : "Scheduled landing time";

  // A guest arriving straight on a later step without the basics goes back to the journey.
  useEffect(() => {
    if (step !== "journey" && (!trip.place.trim() || !trip.date || !trip.time)) goTo("journey");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const journeyReady = trip.place.trim() && trip.date && trip.time && trip.adults >= 1 && (!trip.addReturn || (trip.returnDate && trip.returnTime));
  const findVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journeyReady) { setMissing(true); toast.error("Please add the address, date and time."); return; }
    setMissing(false);
    goTo("vehicle");
  };
  const choose = (slug: string) => {
    if (!canSelectVehicle(slug, trip)) { toast.error("This vehicle cannot carry your passenger count. Please choose a larger vehicle."); return; }
    updateTrip({ vehicle: slug }); goTo("review");
  };

  const submitEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trip.vehicle || !canSelectVehicle(trip.vehicle, trip)) { toast.error("Please choose a suitable vehicle first."); goTo("vehicle"); return; }
    if (!name.trim() || !requiredPhone.safeParse(phone).success || !optionalEmail.safeParse(email).success) {
      toast.error(PHONE_REQUIRED_MSG);
      return;
    }
    setSubmitting(true);
    const tracking = await trackingFields(location.pathname);
    const { error } = await supabase.from("enquiries").insert({
      ...tracking,
      service: "airport_transfer",
      reference: newReference(),
      booking_date: trip.date || null,
      party_size: pax >= 1 && pax <= 200 ? pax : null,
      name: name.trim(),
      email: emailOrNull(email),
      phone: phone.trim(),
      subject: `Airport ${isArrival ? "arrival" : "departure"} transfer${trip.addReturn ? " + return" : ""}`,
      message,
      source_page: location.pathname,
    });
    setSubmitting(false);
    if (error) { toast.error("Couldn't send. Please try WhatsApp instead."); return; }
    setDone(true);
    toast.success("Enquiry received.");
    void reportConversion("enquiry");
  };

  const itemCount = (k: string) => trip.items[k as keyof typeof trip.items] ?? 0;
  const stepNames = [["journey", "Journey"], ["vehicle", "Vehicle"], ["review", "Review"]] as const;
  const stepIndex = stepNames.findIndex(([k]) => k === step);
  const jumpTo = (k: string) => {
    if (done || k === step) return;
    if (k !== "journey" && !journeyReady) { setMissing(true); toast.error("Please add the address, date and time."); goTo("journey"); return; }
    if (k === "review" && (!trip.vehicle || !canSelectVehicle(trip.vehicle, trip))) { toast.error("Please choose a vehicle first."); goTo("vehicle"); return; }
    goTo(k);
  };

  return (
    <>
      <Seo
        title="Cape Town Airport Transfers | Private Chauffeur Pickup — SVRM"
        description="Private chauffeured airport transfers across Cape Town — V&A Waterfront, Camps Bay, Clifton, Bantry Bay, Sea Point, Atlantic Seaboard, City Bowl, Stellenbosch and Franschhoek. CPT to all Cape Town luxury areas. Flat rates, flight monitoring, meet & greet, child seats and extra luggage. Book on WhatsApp in minutes."
        path="/airport-transfers"
        keywords="Cape Town airport transfer, CPT airport transfer, private chauffeur Cape Town, Mercedes V-Class transfer, luxury airport pickup Cape Town, SVRM Group, airport transfer Cape Town, Cape Town International airport transfer, CPT airport pickup, airport shuttle Cape Town luxury, private airport transfer Cape Town price, airport transfer Camps Bay, airport transfer Stellenbosch, airport transfer Franschhoek, airport transfer V&A Waterfront, airport transfer Sea Point, airport transfer Constantia, hotel airport transfer Cape Town, meet and greet airport Cape Town, chauffeur airport pickup Cape Town, family airport transfer with child seats Cape Town, group airport transfer Sprinter Cape Town, extra luggage airport transfer Cape Town, flight delay free waiting Cape Town, corporate airport transfer Cape Town, cruise terminal transfer Cape Town, Hermanus transfer, Paarl transfer, Somerset West transfer, early morning airport transfer Cape Town, book airport transfer WhatsApp Cape Town"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Private Airport Transfer",
          name: "Cape Town Airport Transfers",
          description:
            "Private chauffeured airport transfers across Cape Town — V&A Waterfront, Camps Bay, Clifton, Bantry Bay, Sea Point, Atlantic Seaboard, City Bowl, Stellenbosch and Franschhoek — with meet & greet, flight monitoring and a luxury fleet including Mercedes V-Class, E-Class and BMW X3.",
          provider: {
            "@type": "Organization",
            name: "SVRM Group",
            url: "https://svrm.group/",
            telephone: "+27730641481",
          },
          areaServed: [
            { "@type": "City", name: "Cape Town" },
            { "@type": "Place", name: "V&A Waterfront" },
            { "@type": "AdministrativeArea", name: "Western Cape" },
            { "@type": "Country", name: "South Africa" },
          ],
          url: "https://svrm.group/airport-transfers",
        }}
      />
      <Nav />

      {/* Hero image */}
      <header className="relative w-full h-[52vh] min-h-[380px] max-h-[640px] overflow-hidden">
        <SmartImage
          src={hero}
          alt="Black Mercedes V-Class with luggage at Cape Town International Airport"
          width={1920}
          height={960}
          priority
          sizes="100vw"
          wrapperClassName="absolute inset-0 w-full h-full"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/10" />
        <div className="relative z-10 h-full max-w-6xl mx-auto px-6 lg:px-10 flex flex-col justify-end pb-10 md:pb-16">
          <p className="eyebrow text-gold">Travel</p>
          <h1 className="font-serif text-4xl md:text-6xl mt-3 text-foreground max-w-3xl">
            Private Cape Town Airport Transfers
          </h1>
          <p className="mt-4 max-w-2xl text-sm md:text-base text-muted-foreground">
            Which vehicle will comfortably fit you and your luggage? Tell us your flight and bags — we'll show you.
          </p>
        </div>
      </header>


      <main id="transfer" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-20 scroll-mt-24">
        <ol className="flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] mb-6" aria-label="Steps">
          {stepNames.map(([k, label], i) => (
            <li key={k} className={cn("flex items-center gap-2", i <= stepIndex ? "text-gold" : "text-muted-foreground")}>
              <button type="button" onClick={() => jumpTo(k)} aria-current={k === step ? "step" : undefined} className="flex items-center gap-2 uppercase tracking-[0.2em] hover:text-gold transition">
                <span className={cn("h-6 w-6 rounded-full border flex items-center justify-center", i <= stepIndex ? "border-gold" : "border-border")}>{i + 1}</span>
                {label}
              </button>
              {i < 2 && <span className="w-6 sm:w-10 h-px bg-border/60" />}
            </li>
          ))}
        </ol>

        {done ? (
          <div className="card-luxury p-8 md:p-12 text-center">
            <p className="eyebrow">Thank you</p>
            <h2 className="font-serif text-3xl md:text-4xl mt-3">Your enquiry is with us.</h2>
            <p className="mt-4 text-sm text-muted-foreground max-w-xl mx-auto">Our Cape Town team will confirm your vehicle, availability and fare.</p>
            <a href={waHref} data-wa-source="airport:done" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 bg-[#25D366] text-black font-medium tracking-[0.18em] uppercase text-sm px-6 py-4">
              <MessageCircle className="h-5 w-5" /> Enquire on WhatsApp
            </a>
          </div>
        ) : step === "journey" ? (
          <form onSubmit={findVehicle} className="card-luxury p-5 sm:p-6 md:p-10 space-y-8" noValidate>
            <div>
              <p className="eyebrow">Your journey</p>
              <h2 className="font-serif text-3xl md:text-4xl mt-2">Private Airport Transfers</h2>
            </div>
            <div role="radiogroup" aria-label="Direction" className="grid sm:grid-cols-2 gap-3">
              {([["arrival", "Arriving at the airport", PlaneLanding], ["departure", "Going to the airport", PlaneTakeoff]] as const).map(([d, label, Icon]) => (
                <button key={d} type="button" role="radio" aria-checked={trip.direction === d} onClick={() => updateTrip({ direction: d })}
                  className={cn("flex items-center gap-3 border px-4 py-4 text-left text-sm transition", trip.direction === d ? "border-gold bg-gold/10 text-foreground" : "border-border/60 text-muted-foreground hover:border-gold/60")}>
                  <Icon className="h-5 w-5 text-gold shrink-0" /> {label}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <Field label={isArrival ? "Arriving at airport" : "Departing from airport"}>
                <select aria-label="Airport" value={trip.airport} onChange={(e) => updateTrip({ airport: e.target.value })} className={inputCls}>
                  {AIRPORTS.map((a) => <option key={a.code} value={a.code}>{a.name} ({a.code})</option>)}
                </select>
              </Field>
              <Field label={isArrival ? "Hotel or address you're going to" : "Hotel or address to collect you from"} hint="Any hotel, villa or street address">
                <AddressField value={trip.place} onChange={(place) => updateTrip({ place })} placeholder="Start typing the full address or hotel" className={cn(inputCls, missing && !trip.place.trim() && "border-destructive")} />
              </Field>
              <Field label="Date"><input type="date" min={today()} value={trip.date} onChange={(e) => updateTrip({ date: e.target.value })} className={cn(inputCls, missing && !trip.date && "border-destructive")} /></Field>
              <Field label={timeLabel} hint="Local time"><TimeSelect label={timeLabel} value={trip.time} onChange={(time) => updateTrip({ time })} className={cn(inputCls, missing && !trip.time && "border-destructive")} /></Field>
              <Field label="Flight number (optional)"><input type="text" value={trip.flight} maxLength={12} onChange={(e) => updateTrip({ flight: e.target.value.toUpperCase() })} placeholder="e.g. BA59" className={inputCls} /></Field>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-3 text-sm cursor-pointer">
                <input type="checkbox" checked={trip.addReturn} onChange={(e) => updateTrip({ addReturn: e.target.checked })} className="h-4 w-4 accent-[hsl(var(--primary))]" />
                Add a return transfer
              </label>
              {trip.addReturn && (
                <div className="grid md:grid-cols-3 gap-4 border-l-2 border-gold/40 pl-4">
                  <Field label="Return date"><input type="date" min={trip.date || today()} value={trip.returnDate} onChange={(e) => updateTrip({ returnDate: e.target.value })} className={cn(inputCls, missing && !trip.returnDate && "border-destructive")} /></Field>
                  <Field label={`Return ${returnTimeLabel.toLowerCase()}`} hint="Local time"><TimeSelect label={`Return ${returnTimeLabel.toLowerCase()}`} value={trip.returnTime} onChange={(returnTime) => updateTrip({ returnTime })} className={cn(inputCls, missing && !trip.returnTime && "border-destructive")} /></Field>
                  <Field label="Return flight (optional)"><input type="text" maxLength={12} value={trip.returnFlight} onChange={(e) => updateTrip({ returnFlight: e.target.value.toUpperCase() })} className={inputCls} /></Field>
                </div>
              )}
            </div>

            <div>
              <p className="eyebrow mb-3">Who's travelling and what you're bringing</p>
              <div className="grid sm:grid-cols-2 gap-3">
                <Counter label="Adults" value={trip.adults} min={1} onChange={(n) => updateTrip({ adults: n })} />
                <Counter label="Children" value={trip.children} onChange={(n) => updateTrip({ children: n })} />
                <Counter label="Large suitcases" value={trip.large} onChange={(n) => updateTrip({ large: n })} />
                <Counter label="Cabin bags" value={trip.cabin} onChange={(n) => updateTrip({ cabin: n })} />
              </div>
            </div>

            <div>
              <p className="eyebrow mb-3">Anything else to fit?</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {SPECIAL_ITEMS.map((k) => (
                  <Counter key={k} label={k === "other bulky item" ? "Other bulky item" : k[0].toUpperCase() + k.slice(1) + "s"} value={itemCount(k)} max={10} onChange={(n) => updateTrip({ items: { ...trip.items, [k]: n } })} />
                ))}
              </div>
              {itemCount("other bulky item") > 0 && (
                <input type="text" maxLength={80} value={trip.otherItem} onChange={(e) => updateTrip({ otherItem: e.target.value })} placeholder="What is it? e.g. surfboard, wheelchair" className={cn(inputCls, "mt-3")} />
              )}
            </div>

            <button type="submit" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground uppercase tracking-[0.24em] text-xs px-10 py-5 hover:brightness-110 transition">
              Find my vehicle
            </button>
          </form>
        ) : step === "vehicle" ? (
          <section className="space-y-6" aria-label="Choose a vehicle">
            <button type="button" onClick={() => goTo("journey")} className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-gold"><ArrowLeft className="h-4 w-4" /> Edit journey</button>
            <div>
              <p className="eyebrow">Choose your vehicle</p>
              <h2 className="font-serif text-3xl md:text-4xl mt-2">For {pax} {pax === 1 ? "passenger" : "passengers"}, {trip.large} large {trip.large === 1 ? "suitcase" : "suitcases"} and {trip.cabin} cabin {trip.cabin === 1 ? "bag" : "bags"}</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ranked.map(({ vehicle: v, fit }) => {
                const fare = approvedFare(v, trip.place);
                const chosen = trip.vehicle === v.slug;
                return (
                  <article key={v.slug} data-testid={`vehicle-${v.slug}`} className={cn("card-luxury flex flex-col", chosen && "ring-2 ring-gold", fit === "too-small" && "opacity-50")}>
                    <div className="bg-surface-deep overflow-hidden">
                      <VehicleImage slug={v.slug} fallback={imageOf(v.slug)} alt={v.model} />
                    </div>
                    <div className="p-5 flex flex-col gap-3 flex-1">
                      <h3 className="font-serif text-xl">{v.model}</h3>
                      <p className="text-xs text-muted-foreground">{v.maxPassengers ? `Up to ${v.maxPassengers} passengers` : "Ask SVRM to confirm seats"}</p>
                      <p className="text-sm text-muted-foreground">{v.description}</p>
                      {fit !== "ask" && <p className={cn("text-xs", fit === "fits" ? "text-gold" : "text-destructive")}>
                        {fit === "fits" ? "Fits your group and luggage" : `Seats fewer than ${pax} passengers`}
                      </p>}
                      {fare != null && <p className="text-sm">From R{fare.toLocaleString("en-ZA")}</p>}
                      <div className="mt-auto grid gap-2 pt-2">
                        <button type="button" disabled={fit === "too-small"} onClick={() => choose(v.slug)} className="bg-primary text-primary-foreground uppercase tracking-[0.18em] text-[11px] px-4 py-3 disabled:opacity-40">
                          {chosen ? <span className="inline-flex items-center gap-1"><Check className="h-3.5 w-3.5" /> Chosen</span> : "Choose this vehicle"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="card-luxury p-5 sm:p-6 space-y-3">
              <p className="eyebrow">Have a specific car in mind?</p>
              <p className="text-sm text-muted-foreground">Choose a vehicle with enough passenger seats and we'll confirm availability for your transfer. The Maybach V-Class seats a maximum of 4 passengers in the rear lounge.</p>
              <select aria-label="Any vehicle from the fleet" value={fleet.some((f) => f.slug === trip.vehicle) && !ranked.some((r) => r.vehicle.slug === trip.vehicle) ? trip.vehicle : ""}
                onChange={(e) => e.target.value && choose(e.target.value)} className={inputCls}>
                <option value="">Choose any vehicle from our fleet</option>
                {fleet.map((f) => <option key={f.slug} value={f.slug} disabled={!canSelectVehicle(f.slug, trip)}>{f.name}{!canSelectVehicle(f.slug, trip) ? " — too few passenger seats" : f.slug === "maybach-v-class" ? " — up to 4 passengers" : ""}</option>)}
              </select>
            </div>
            <button type="button" onClick={() => choose("svrm")} className={cn("w-full border px-6 py-5 uppercase tracking-[0.22em] text-xs", trip.vehicle === "svrm" ? "border-gold text-gold" : "border-border/60 hover:border-gold")}>
              Let SVRM choose for me
            </button>
          </section>
        ) : (
          <form onSubmit={submitEnquiry} className="card-luxury p-5 sm:p-6 md:p-10 space-y-8">
            <div>
              <p className="eyebrow">Your trip</p>
              <h2 className="font-serif text-3xl md:text-4xl mt-2">Review and enquire</h2>
            </div>
            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4 text-sm" data-testid="trip-summary">
              {[
                ["Journey", isArrival ? `${airportName(trip.airport)} → ${trip.place}` : `${trip.place} → ${airportName(trip.airport)}`, "journey"],
                ["Date", trip.date ? `${formatEnquiryDate(trip.date)}, ${timeLabel.toLowerCase()} ${trip.time}` : "—", "journey"],
                ["Flight", trip.flight || "Not added", "journey"],
                ["Passengers", `${trip.adults} adults${trip.children ? `, ${trip.children} children` : ""}`, "journey"],
                ["Luggage", `${trip.large} large suitcases, ${trip.cabin} cabin bags`, "journey"],
                ["Vehicle", vehicleLabel(trip.vehicle) ?? "SVRM will choose", "vehicle"],
                ...(trip.addReturn ? [["Return", `${formatEnquiryDate(trip.returnDate)}, ${returnTimeLabel.toLowerCase()} ${trip.returnTime}${trip.returnFlight ? ` · ${trip.returnFlight}` : ""}`, "journey"]] : []),
              ].map(([k, v, s]) => (
                <div key={k} className="flex items-start justify-between gap-4 border-b border-border/30 pb-3">
                  <div><dt className="eyebrow">{k}</dt><dd className="mt-1">{v}</dd></div>
                  <button type="button" onClick={() => goTo(s)} className="text-[10px] uppercase tracking-[0.2em] text-gold hover:underline shrink-0">Edit</button>
                </div>
              ))}
            </dl>
            <div>
              <p className="eyebrow mb-2">Message preview</p>
              <p className="text-sm text-muted-foreground border border-border/40 p-4 whitespace-pre-line" data-testid="message-preview">{message}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <Field label="Name (for website enquiry)"><input type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} /></Field>
              <Field label="Email (optional)"><input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} /></Field>
              <Field label="Phone / WhatsApp (required)"><PhoneField value={phone} onChange={setPhone} className={inputCls} placeholder="Phone number" /></Field>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={waHref} data-wa-source="airport:review" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 flex-1 bg-[#25D366] text-black font-medium tracking-[0.18em] uppercase text-sm px-6 py-5 hover:brightness-95 transition">
                <MessageCircle className="h-5 w-5" /> Enquire on WhatsApp
              </a>
              <button type="submit" disabled={submitting} className="inline-flex items-center justify-center gap-2 flex-1 bg-primary text-primary-foreground uppercase tracking-[0.24em] text-xs px-6 py-5 hover:brightness-110 transition disabled:opacity-60">
                <Send className="h-4 w-4" /> {submitting ? "Sending…" : "Send website enquiry"}
              </button>
            </div>
            <p className="text-xs text-muted-foreground">Our Cape Town team will confirm your vehicle, availability and fare.</p>
          </form>
        )}
      </main>
      <Footer />
    </>
  );
};

export default AirportTransfers;
