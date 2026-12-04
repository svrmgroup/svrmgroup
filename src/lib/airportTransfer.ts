import { vehicles as fleet } from "@/data/vehicles";
import { MAYBACH_V_CLASS_MAX_PASSENGERS } from "@/seo/vehicleServices";
// Airport transfer journey: shared trip state, vehicle fit rules and the enquiry text.
// One store feeds the page form, the review screen, the website enquiry and the floating WhatsApp button.
import { useSyncExternalStore } from "react";
import { formatEnquiryDate } from "@/lib/listingEnquiry";
import { WHATSAPP_BASE } from "@/lib/whatsappMessages";

export type Direction = "arrival" | "departure";
export type SpecialItem = "child seat" | "pram" | "golf bag" | "other bulky item";
export const SPECIAL_ITEMS: SpecialItem[] = ["child seat", "pram", "golf bag", "other bulky item"];

export interface TransferTrip {
  direction: Direction;
  place: string;
  date: string; // yyyy-mm-dd
  time: string; // HH:MM Cape Town time
  flight: string;
  adults: number;
  children: number;
  large: number;
  cabin: number;
  items: Partial<Record<SpecialItem, number>>;
  otherItem: string;
  addReturn: boolean;
  returnDate: string;
  returnTime: string;
  returnFlight: string;
  /** Vehicle slug, "svrm" for "Let SVRM choose for me", or "" when not chosen yet. */
  vehicle: string;
  /** IATA code from AIRPORTS. */
  airport: string;
}

export const emptyTrip = (): TransferTrip => ({
  direction: "arrival", place: "", date: "", time: "", flight: "",
  adults: 2, children: 0, large: 2, cabin: 0, items: {}, otherItem: "",
  addReturn: false, returnDate: "", returnTime: "", returnFlight: "", vehicle: "", airport: "CPT",
});

/** South African airports guests can fly into or out of; codes match airline tickets. */
export const AIRPORTS = [
  { code: "CPT", name: "Cape Town International" },
  { code: "JNB", name: "O.R. Tambo International (Johannesburg)" },
  { code: "DUR", name: "King Shaka International (Durban)" },
  { code: "HLA", name: "Lanseria International (Johannesburg)" },
  { code: "GRJ", name: "George Airport" },
  { code: "PLZ", name: "Chief Dawid Stuurman International (Gqeberha)" },
  { code: "ELS", name: "East London (King Phalo) Airport" },
  { code: "BFN", name: "Bram Fischer International (Bloemfontein)" },
  { code: "MQP", name: "Kruger Mpumalanga International" },
  { code: "HDS", name: "Hoedspruit (Eastgate) Airport" },
  { code: "SZK", name: "Skukuza Airport" },
  { code: "PZB", name: "Pietermaritzburg Airport" },
  { code: "PTG", name: "Polokwane International" },
  { code: "KIM", name: "Kimberley Airport" },
  { code: "UTN", name: "Upington International" },
  { code: "RCB", name: "Richards Bay Airport" },
  { code: "MBD", name: "Mahikeng Airport" },
  { code: "PBZ", name: "Plettenberg Bay Airport" },
] as const;
export const airportName = (code: string) => {
  const a = AIRPORTS.find((x) => x.code === code) ?? AIRPORTS[0];
  return `${a.name} (${a.code})`;
};
/** Default airport label, kept for existing callers. */
export const AIRPORT = AIRPORTS[0].name;

// ---------------- vehicles ----------------

/** A passenger + luggage load SVRM has physically loaded into this exact vehicle. */
export interface VerifiedLoad { passengers: number; large: number; cabin: number }

export interface SeatRow {
  label: string;
  /** Seats from the left of the vehicle; "chauffeur" marks the right-hand driver seat. */
  seats: ("passenger" | "chauffeur")[];
  facing: "forward" | "rearward";
  /** Admin photo slot for this row. */
  slot: string;
}

export interface TransferVehicle {
  slug: string; // matches src/data/vehicles.ts
  model: string;
  /** Passenger seats, chauffeur excluded; null when SVRM still has to confirm. */
  maxPassengers: number | null;
  verifiedLoads: VerifiedLoad[];
  /** Approved airport fare per route in ZAR; empty until SVRM approves one. */
  fares: Record<string, number>;
  /** Seat plan of this exact configuration; omitted when not confirmed. */
  seatPlan?: SeatRow[];
  hasSlidingDoor: boolean;
  /** Short guest-facing description shown on the vehicle card. */
  description: string;
  /** Premium vehicles stay available via "any vehicle" but are not recommended. */
  premium?: boolean;
  /** Typical large suitcases for a full cabin (guide only, not a verified load). */
  maxLarge?: number;
}

export const TRANSFER_VEHICLES: TransferVehicle[] = [
  { slug: "mercedes-e-class", model: "Mercedes-Benz E-Class", description: "Executive sedan with a smooth, quiet ride.", maxPassengers: 4, maxLarge: 2, verifiedLoads: [], fares: {}, hasSlidingDoor: false },
  { slug: "bmw-5-series", model: "BMW 5 Series", description: "Executive sedan, sleek and comfortable.", maxPassengers: 4, maxLarge: 2, verifiedLoads: [], fares: {}, hasSlidingDoor: false },
  { slug: "mercedes-s-class", model: "Mercedes-Benz S-Class", description: "Flagship executive sedan with first-class comfort.", maxPassengers: 4, maxLarge: 2, verifiedLoads: [], fares: {}, hasSlidingDoor: false },
  { slug: "bmw-7-series", model: "BMW 7 Series", description: "Executive sedan with a spacious, refined cabin.", maxPassengers: 4, maxLarge: 2, verifiedLoads: [], fares: {}, hasSlidingDoor: false },
  { slug: "bmw-x5", model: "BMW X5", description: "Executive SUV with generous space and comfort.", maxPassengers: 4, maxLarge: 4, verifiedLoads: [], fares: {}, hasSlidingDoor: false },
  { slug: "mercedes-gls", model: "Mercedes-Benz GLS", description: "Large luxury SUV, spacious and comfortable.", maxPassengers: 4, maxLarge: 4, verifiedLoads: [], fares: {}, hasSlidingDoor: false },
  { slug: "range-rover-sport", model: "Range Rover Sport", description: "Refined luxury SUV with a comfortable ride.", maxPassengers: 4, maxLarge: 3, verifiedLoads: [], fares: {}, hasSlidingDoor: false },
  {
    slug: "mercedes-v-class", model: "Mercedes-Benz V-Class", description: "Executive van with lounge-style comfort.", maxPassengers: 6, maxLarge: 6, verifiedLoads: [], fares: {}, hasSlidingDoor: true,
    seatPlan: [
      { label: "Front row", seats: ["passenger", "chauffeur"], facing: "forward", slot: "row-1" },
      { label: "Middle row", seats: ["passenger", "passenger", "passenger"], facing: "forward", slot: "row-2" },
      { label: "Rear row", seats: ["passenger", "passenger"], facing: "forward", slot: "row-3" },
    ],
  },
  { slug: "maybach-v-class", model: "Mercedes-Maybach V-Class (converted lounge)", description: "Private rear lounge with reclining massage seats for four guests.", premium: true, maxPassengers: MAYBACH_V_CLASS_MAX_PASSENGERS, verifiedLoads: [], fares: {}, hasSlidingDoor: true },
  { slug: "hyundai-staria", model: "Hyundai Staria", description: "Modern, comfortable minivan with ample space.", maxPassengers: 9, maxLarge: 8, verifiedLoads: [], fares: {}, hasSlidingDoor: true },
  { slug: "sprinter-16", model: "Mercedes-Benz Sprinter (16-seater)", description: "Spacious executive coach with comfortable seating.", maxPassengers: 16, maxLarge: 16, verifiedLoads: [], fares: {}, hasSlidingDoor: true },
];

export const PHOTO_SLOTS = [
  { key: "exterior", label: "Exterior" },
  { key: "sliding-door", label: "Open sliding door" },
  { key: "row-1", label: "Front row" },
  { key: "row-2", label: "Middle row" },
  { key: "row-3", label: "Rear row" },
  { key: "boot-empty", label: "Boot — empty" },
  { key: "boot-loaded", label: "Boot — loaded (caption = exactly what is pictured)" },
] as const;

/** Admin gallery key for one photo slot of one vehicle. */
export const photoSlotKey = (vehicleSlug: string, slot: string) => `airport-${vehicleSlug}-${slot}`;

export const passengersOf = (t: Pick<TransferTrip, "adults" | "children">) => t.adults + t.children;

export type Fit = "fits" | "ask" | "too-small";

/** Known passenger limits also apply to manual fleet choices. */
export function canSelectVehicle(slug: string, t: TransferTrip): boolean {
  const vehicle = TRANSFER_VEHICLES.find((v) => v.slug === slug);
  return !vehicle || vehicle.maxPassengers == null || passengersOf(t) <= vehicle.maxPassengers;
}

/** "fits" only when a physically verified load covers every passenger and bag. */
export function vehicleFit(v: TransferVehicle, t: TransferTrip): Fit {
  const pax = passengersOf(t);
  if (v.maxPassengers != null && pax > v.maxPassengers) return "too-small";
  const covered = v.verifiedLoads.some((l) => pax <= l.passengers && t.large <= l.large && t.cabin <= l.cabin);
  return covered ? "fits" : "ask";
}

/** Rough size of a vehicle: seats plus luggage, where a large case counts as one unit and two cabin bags as one. */
const loadUnits = (pax: number, large: number, cabin: number) => pax + large + Math.ceil(cabin / 2);

/** Whether a vehicle comfortably takes the group and luggage (seat count and typical boot space). */
export function suits(v: TransferVehicle, t: TransferTrip): boolean {
  const pax = passengersOf(t);
  if (v.maxPassengers == null || pax > v.maxPassengers) return false;
  const bulky = Object.values(t.items).reduce((a, n) => a + (n ?? 0), 0);
  return t.large + bulky <= (v.maxLarge ?? v.maxPassengers);
}

/** Up to six non-premium vehicles that suit the group, smallest suitable size first — never oversized vans for small groups. The V-Class is always shown alongside the Staria. */
export function recommendVehicles(t: TransferTrip, list = TRANSFER_VEHICLES, limit = 6) {
  const pax = passengersOf(t);
  const fitting = list.filter((v) => !v.premium && suits(v, t));
  const capacity = (v: TransferVehicle) => loadUnits(v.maxPassengers ?? 0, v.maxLarge ?? 0, 0);
  const sizes = [...new Set(fitting.map(capacity))].sort((a, b) => a - b);
  // Smallest suitable size, plus the next sizes up; vans only when the group needs them.
  const allowed = new Set<number>();
  for (const size of sizes) {
    if (fitting.filter((v) => allowed.has(capacity(v))).length >= limit) break;
    allowed.add(size);
  }
  const picked = fitting.filter((v) => allowed.has(capacity(v)) && !(v.maxPassengers! >= 9 && pax < 7) && !(v.maxPassengers! >= 16 && pax < 10));
  const pool = picked.length ? picked : fitting;
  const ranked = pool
    .sort((a, b) => capacity(a) - capacity(b))
    .slice(0, limit);
  // The V-Class and the Staria are the two van options: when one is suggested, the guest should see the other too.
  const staria = list.find((v) => v.slug === "hyundai-staria");
  const showsVClass = ranked.some((v) => v.slug === "mercedes-v-class");
  const showsStaria = ranked.some((v) => v.slug === "hyundai-staria");
  if (staria && showsVClass && !showsStaria && fitting.some((v) => v.slug === staria.slug)) {
    if (ranked.length >= limit) ranked.pop();
    ranked.push(staria);
    ranked.sort((a, b) => capacity(a) - capacity(b));
  }
  return ranked.map((v) => ({ vehicle: v, fit: vehicleFit(v, t) }));
}

/** A fare only when SVRM approved one for this route and vehicle. */
export const approvedFare = (v: TransferVehicle, route: string): number | null => v.fares[route] ?? null;

// ---------------- message ----------------

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function passengerText(t: TransferTrip) {
  const pax = passengersOf(t);
  const base = plural(pax, "passenger");
  if (!t.children) return base;
  return `${base} (${plural(t.adults, "adult")} and ${plural(t.children, "child", "children")})`;
}

function itemsText(t: TransferTrip): string | null {
  const parts = SPECIAL_ITEMS.filter((k) => (t.items[k] ?? 0) > 0).map((k) => {
    const n = t.items[k]!;
    if (k === "other bulky item" && t.otherItem.trim()) return `${n} × ${t.otherItem.trim()}`;
    return plural(n, k);
  });
  return parts.length ? parts.join(", ") : null;
}

export function vehicleLabel(slug: string): string | null {
  if (!slug || slug === "svrm") return null;
  return TRANSFER_VEHICLES.find((v) => v.slug === slug)?.model ?? fleet.find((v) => v.slug === slug)?.name ?? null;
}

/** The WhatsApp draft and website enquiry text — both read the same trip. */
export function transferMessage(t: TransferTrip): string {
  const on = t.date ? ` on ${formatEnquiryDate(t.date)}` : "";
  const place = t.place.trim() || "[hotel/address]";
  const flight = t.flight.trim();
  const AIRPORT = airportName(t.airport || "CPT");
  const lines: string[] = [];
  if (t.direction === "arrival") {
    lines.push(`Hi SVRM Group, I'd like a quote for an airport arrival transfer${on}.`);
    lines.push(`My flight${flight ? ` ${flight}` : ""}${t.time ? ` lands at ${t.time}` : " lands"} at ${AIRPORT}, and we're travelling to ${place}.`);
  } else {
    lines.push(`Hi SVRM Group, I'd like a quote for an airport departure transfer${on}.`);
    lines.push(`Please collect us${t.time ? ` at ${t.time}` : ""} from ${place} and take us to ${AIRPORT}${flight ? ` for flight ${flight}` : ""}.`);
  }
  const vehicle = canSelectVehicle(t.vehicle, t) ? vehicleLabel(t.vehicle) : null;
  lines.push(vehicle ? `We'd prefer the ${vehicle}.` : "Please choose the best vehicle for us.");
  const load = [passengerText(t), t.large ? plural(t.large, "large suitcase") : null, t.cabin ? plural(t.cabin, "cabin bag") : null].filter(Boolean) as string[];
  lines.push(`We have ${load.length > 1 ? `${load.slice(0, -1).join(", ")} and ${load.at(-1)}` : `${load[0]} and no luggage`}.`);
  const items = itemsText(t);
  if (items) lines.push(`We're also bringing ${items}.`);
  if (t.addReturn) {
    const rOn = t.returnDate ? ` on ${formatEnquiryDate(t.returnDate)}` : "";
    const rFlight = t.returnFlight.trim();
    lines.push(
      t.direction === "arrival"
        ? `Please also quote a return transfer from ${place} to the airport${rOn}${t.returnTime ? `, with pickup at ${t.returnTime}` : ""}${rFlight ? ` for flight ${rFlight}` : ""}.`
        : `Please also quote a return transfer from the airport to ${place}${rOn}${rFlight ? ` on flight ${rFlight}` : ""}${t.returnTime ? `, landing at ${t.returnTime}` : ""}.`,
    );
  }
  lines.push("Please confirm luggage fit, availability and the fare.");
  return lines.join(" ");
}

/** Whole-trip WhatsApp link; the page's button and the floating button both use it. */
export const transferWhatsAppHref = (t: TransferTrip) => `${WHATSAPP_BASE}?text=${encodeURIComponent(transferMessage(t))}`;

// ---------------- shared store ----------------

let state: TransferTrip = emptyTrip();
let touched = false;
const subs = new Set<() => void>();

export function updateTrip(patch: Partial<TransferTrip>) {
  state = { ...state, ...patch };
  if (!canSelectVehicle(state.vehicle, state)) state = { ...state, vehicle: "" };
  touched = true;
  subs.forEach((f) => f());
}
export const getTrip = () => state;
export const tripTouched = () => touched;
export function useTrip(): TransferTrip {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => state, () => state);
}
