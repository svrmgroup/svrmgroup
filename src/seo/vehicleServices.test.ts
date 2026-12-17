import { describe, expect, it } from "vitest";
import { vehicles } from "../data/vehicles";
import { FLAGSHIP_SLUG, vehicleServiceOffers } from "./vehicleServices";

describe("chauffeur fleet search data", () => {
  it("makes the Phantom the first Signature vehicle and flagship", () => {
    expect(FLAGSHIP_SLUG).toBe("rolls-royce-phantom");
    expect(vehicles.filter(vehicle => vehicle.tier === "Signature")[0]?.slug).toBe(FLAGSHIP_SLUG);
  });
  it("keeps the Maybach S-Class in Signature", () => {
    expect(vehicles.filter(vehicle => vehicle.tier === "Signature").map(vehicle => vehicle.slug))
      .toContain("mercedes-maybach-s-class");
  });

  it("sets the standard S-Class chauffeur rate to R15,000", () => {
    expect(vehicles.find(vehicle => vehicle.slug === "mercedes-s-class")?.fromZAR).toBe(15000);
  });

  it("leads the seven-photo S-Class gallery with its new front view", () => {
    const vehicle = vehicles.find(item => item.slug === "mercedes-s-class");
    expect(vehicle?.gallery).toHaveLength(7);
    expect(vehicle?.image).toBe(vehicle?.gallery?.[0]?.src);
    expect(vehicle?.gallery?.[0]?.src).toContain("sclass-svrm-front-clean.jpg");
    expect(vehicle?.gallery?.[0]?.alt).toContain("Front");
  });

  it("includes each offered vehicle with its own official enquiry link", () => {
    const offers = vehicleServiceOffers(vehicles);
    expect(offers).toHaveLength(vehicles.length);
    for (const vehicle of vehicles) {
      expect(offers.find(offer => offer.itemOffered.name === `${vehicle.name} chauffeur service Cape Town`)?.url)
        .toBe(`https://svrm.group/chauffeur/${vehicle.slug}`);
    }
  });
});