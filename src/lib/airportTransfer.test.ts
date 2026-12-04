import { describe, expect, it } from "vitest";
import { TRANSFER_VEHICLES, emptyTrip, recommendVehicles, transferMessage, vehicleFit, approvedFare, canSelectVehicle, updateTrip, getTrip, type TransferTrip } from "./airportTransfer";

const trip = (p: Partial<TransferTrip>): TransferTrip => ({ ...emptyTrip(), place: "The Silo Hotel", date: "2026-12-12", time: "14:30", ...p });
const v = (slug: string) => TRANSFER_VEHICLES.find((x) => x.slug === slug)!;

describe("vehicle fit", () => {
  it("six seats alone do not confirm seven large suitcases fit", () => {
    expect(vehicleFit(v("mercedes-v-class"), trip({ adults: 6, large: 7 }))).toBe("ask");
  });
  it("a verified load confirms the fit", () => {
    const vc = { ...v("mercedes-v-class"), verifiedLoads: [{ passengers: 6, large: 6, cabin: 2 }] };
    expect(vehicleFit(vc, trip({ adults: 6, large: 6, cabin: 2 }))).toBe("fits");
    expect(vehicleFit(vc, trip({ adults: 6, large: 7 }))).toBe("ask");
  });
  it("children count as passengers", () => {
    expect(vehicleFit(v("bmw-5-series"), trip({ adults: 3, children: 2 }))).toBe("too-small");
  });
  const slugs = (p: Partial<TransferTrip>) => recommendVehicles(trip(p)).map((x) => x.vehicle.slug);
  it("two guests get six cars, no vans", () => {
    const r = slugs({ adults: 2, large: 2 });
    expect(r).toHaveLength(6);
    expect(r).not.toContain("mercedes-v-class");
    expect(r).not.toContain("hyundai-staria");
  });
  it("too much luggage for a sedan moves up to SUVs", () => {
    expect(slugs({ adults: 2, large: 4 })).not.toContain("mercedes-e-class");
  });
  it("five guests get the V-Class with the Staria, not the Sprinter", () => {
    expect(slugs({ adults: 5, large: 4 })).toEqual(["mercedes-v-class", "hyundai-staria"]);
  });
  it("the Staria is shown whenever the V-Class is", () => {
    expect(slugs({ adults: 6, large: 6 })).toEqual(["mercedes-v-class", "hyundai-staria"]);
    expect(slugs({ adults: 2, large: 3 })).toEqual(expect.arrayContaining(["mercedes-v-class", "hyundai-staria"]));
  });
  it("eight guests get the Staria", () => {
    expect(slugs({ adults: 8, large: 6 })).toContain("hyundai-staria");
  });
  it("sprinter only recommended from 10 passengers", () => {
    expect(recommendVehicles(trip({ adults: 9 })).some((x) => x.vehicle.slug === "sprinter-16")).toBe(false);
    expect(recommendVehicles(trip({ adults: 10 })).some((x) => x.vehicle.slug === "sprinter-16")).toBe(true);
  });
  it("Maybach is never recommended", () => {
    expect(recommendVehicles(trip({ adults: 2 })).some((x) => x.vehicle.slug === "maybach-v-class")).toBe(false);
  });
  it("V-Class seats up to 6", () => {
    expect(vehicleFit(v("mercedes-v-class"), trip({ adults: 7 }))).toBe("too-small");
  });
  it("Maybach V-Class rear lounge seats up to 4", () => {
    expect(v("maybach-v-class").maxPassengers).toBe(4);
    expect(vehicleFit(v("maybach-v-class"), trip({ adults: 4 }))).toBe("ask");
    expect(vehicleFit(v("maybach-v-class"), trip({ adults: 5 }))).toBe("too-small");
  });
  it.each([5, 6])("blocks a manual Maybach V-Class choice for %i passengers", (adults) => {
    expect(canSelectVehicle("maybach-v-class", trip({ adults }))).toBe(false);
    updateTrip({ ...trip({ adults }), vehicle: "maybach-v-class" });
    expect(getTrip().vehicle).toBe("");
  });
  it("allows four passengers but clears the Maybach after adding a child", () => {
    updateTrip(trip({ adults: 4, vehicle: "maybach-v-class" }));
    expect(getTrip().vehicle).toBe("maybach-v-class");
    updateTrip({ children: 1 });
    expect(getTrip().vehicle).toBe("");
  });
  it("no fare without an approved airport rate", () => {
    expect(approvedFare(v("mercedes-v-class"), "The Silo Hotel")).toBeNull();
  });
});

describe("enquiry message", () => {
  it("arrival reads naturally and includes only supplied details", () => {
    const m = transferMessage(trip({ adults: 6, large: 6, cabin: 2, vehicle: "mercedes-v-class" }));
    expect(m).toBe("Hi SVRM Group, I'd like a quote for an airport arrival transfer on 12 December 2026. My flight lands at 14:30 at Cape Town International (CPT), and we're travelling to The Silo Hotel. We'd prefer the Mercedes-Benz V-Class. We have 6 passengers, 6 large suitcases and 2 cabin bags. Please confirm luggage fit, availability and the fare.");
  });
  it("departure with flight, items and return", () => {
    const m = transferMessage(trip({ direction: "departure", flight: "BA59", items: { "golf bag": 2 }, addReturn: true, returnDate: "2026-12-20", returnTime: "09:15", vehicle: "svrm" }));
    expect(m).toContain("Please collect us at 14:30 from The Silo Hotel and take us to Cape Town International (CPT) for flight BA59.");
    expect(m).toContain("Please choose the best vehicle for us.");
    expect(m).toContain("We're also bringing 2 golf bags.");
    expect(m).toContain("return transfer from the airport to The Silo Hotel on 20 December 2026, landing at 09:15.");
  });
});

import { emptyTrip as _e, transferMessage as _m } from "./airportTransfer";
import { it as _it, expect as _x } from "vitest";
_it("names the chosen South African airport", () => {
  _x(_m({ ..._e(), airport: "JNB", place: "Sandton" })).toContain("at O.R. Tambo International (Johannesburg) (JNB)");
});
