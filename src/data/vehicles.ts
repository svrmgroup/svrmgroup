import bmwx3Extra from "@/assets/vehicles/bmwx3-gallery-4k.jpg.asset.json";
import bmwx5Extra from "@/assets/vehicles/bmwx5-gallery-4k.jpg.asset.json";
import sprinterExtra from "@/assets/vehicles/sprinter-gallery-4k.jpg.asset.json";
import cullinanExtra from "@/assets/vehicles/cullinan-gallery-4k.jpg.asset.json";
import phantomExtra from "@/assets/vehicles/phantom-gallery-4k.jpg.asset.json";
import ghost from "@/assets/vehicles/ghost.jpg";
import phantom from "@/assets/vehicles/phantom-refreshed-4k.jpg.asset.json";
import g63 from "@/assets/vehicles/g63.jpg";
import gls from "@/assets/vehicles/gls.jpg";
import bmw7 from "@/assets/vehicles/bmw7-refreshed-4k.jpg.asset.json";
import b7Side from "@/assets/vehicles/bmw7-svrm-side.jpg.asset.json";
import b7Cabin from "@/assets/vehicles/bmw7-svrm-cabin.jpg.asset.json";
import b7Rear from "@/assets/vehicles/bmw7-svrm-rear.jpg.asset.json";
import b7Screen from "@/assets/vehicles/bmw7-svrm-screen.jpg.asset.json";
import urus from "@/assets/vehicles/urus.jpg";
import sclassFront from "@/assets/vehicles/sclass-svrm-front-clean.jpg.asset.json";
import sclassFrontQuarter from "@/assets/vehicles/sclass-svrm-front-quarter-clean.jpg.asset.json";
import sclassSide from "@/assets/vehicles/sclass-svrm-side-clean.jpg.asset.json";
import sclassRear from "@/assets/vehicles/sclass-svrm-rear.jpg.asset.json";
import sclassRearSeats from "@/assets/vehicles/sclass-svrm-rear-seats.jpg.asset.json";
import sclassSeatDetail from "@/assets/vehicles/sclass-svrm-seat-detail.jpg.asset.json";
import sclassDashboard from "@/assets/vehicles/sclass-svrm-dashboard.jpg.asset.json";
import mbsSide from "@/assets/vehicles/maybachs-svrm-side.jpg.asset.json";
import mbsCabin from "@/assets/vehicles/maybachs-svrm-front-cabin.jpg.asset.json";
import mbsRear from "@/assets/vehicles/maybachs-svrm-rear-seats.jpg.asset.json";
import mbsLounge from "@/assets/vehicles/maybachs-svrm-lounge.jpg.asset.json";
import maybach from "@/assets/vehicles/maybach-refreshed-4k.jpg.asset.json";
import vclass from "@/assets/vehicles/vclass.jpg";
import staria from "@/assets/vehicles/staria.jpg";
import x5Side from "@/assets/vehicles/bmwx5-svrm-side.jpg.asset.json";
import x5Cabin from "@/assets/vehicles/bmwx5-svrm-front-cabin.jpg.asset.json";
import x5Sunroof from "@/assets/vehicles/bmwx5-svrm-sunroof.jpg.asset.json";
import x5Rear from "@/assets/vehicles/bmwx5-svrm-rear-seats.jpg.asset.json";
import b5Rear from "@/assets/vehicles/bmw5-svrm-rear.jpg.asset.json";
import b5Side from "@/assets/vehicles/bmw5-svrm-side.jpg.asset.json";
import b5Cabin from "@/assets/vehicles/bmw5-svrm-front-cabin.jpg.asset.json";
import rangerover from "@/assets/vehicles/autobiography-svrm-front.jpg.asset.json";
import rrSide from "@/assets/vehicles/autobiography-svrm-side.jpg.asset.json";
import rrFrontCabin from "@/assets/vehicles/autobiography-svrm-front-cabin.jpg.asset.json";
import rrRearDoor from "@/assets/vehicles/autobiography-svrm-rear-door.jpg.asset.json";
import rrRearSeats from "@/assets/vehicles/autobiography-svrm-rear-seats.jpg.asset.json";
import rrsFront from "@/assets/vehicles/rrsport-svrm-front-clean.jpg.asset.json";
import rrsSeats from "@/assets/vehicles/rrsport-svrm-seats.jpg.asset.json";
import rrsWheel from "@/assets/vehicles/rrsport-svrm-wheel.jpg.asset.json";
import rrsport from "@/assets/vehicles/rrsport-refreshed-4k.jpg.asset.json";
import cayenne from "@/assets/vehicles/cayenne.jpg";
import bentayga from "@/assets/vehicles/bentayga.jpg";
import cclass from "@/assets/vehicles/cclass.jpg";
import audiq5 from "@/assets/vehicles/audiq5.jpg";
import bmw3 from "@/assets/vehicles/bmw3.jpg";
import bmw5 from "@/assets/vehicles/bmw5-refreshed-4k.jpg.asset.json";
import eclass from "@/assets/vehicles/eclass.jpg";
import corolla from "@/assets/vehicles/corolla.jpg";
import polo from "@/assets/vehicles/polo.jpg";
import midibus22 from "@/assets/vehicles/midibus22.jpg";
import bus32 from "@/assets/vehicles/bus32.jpg";
import coach from "@/assets/vehicles/coach.jpg";
import maybachVExterior from "@/assets/vehicles/maybach-vclass-exterior.webp.asset.json";
import maybachVSeating from "@/assets/vehicles/maybach-vclass-seating.webp.asset.json";
import maybachVEntertainment from "@/assets/vehicles/maybach-vclass-entertainment.webp.asset.json";
import maybachVExterior4k from "@/assets/vehicles/maybach-vclass-exterior-4k.jpg.asset.json";
import maybachVSeating4k from "@/assets/vehicles/maybach-vclass-seating-4k.jpg.asset.json";
import maybachVEntertainment4k from "@/assets/vehicles/maybach-vclass-entertainment-4k.jpg.asset.json";
import { PHANTOM_DESCRIPTION } from "@/seo/vehicleServices";

export type VehicleTier = "Signature" | "Premium SUV" | "Executive" | "Everyday" | "Budget" | "Group Travel";

export interface Vehicle {
  slug: string;
  name: string;
  tagline: string;
  /** Chauffeured day rate in ZAR (Travel page). */
  fromZAR: number;
  /** Self-drive day rate in ZAR (Rentals page). Falls back to fromZAR when omitted. */
  rentalZAR?: number;
  image: string;
  gallery?: { src: string; fullSrc: string; alt: string }[];
  tier: VehicleTier;
  selfDrive: boolean;
}

export const vehicles: Vehicle[] = [
  // Signature — flagship first
  { slug: "rolls-royce-phantom", name: "Rolls-Royce Phantom", tagline: PHANTOM_DESCRIPTION, fromZAR: 40000, image: phantom.url, tier: "Signature", selfDrive: false, gallery: [{ src: phantom.url, fullSrc: phantom.url, alt: "Current exterior photo" }, { src: phantomExtra.url, fullSrc: phantomExtra.url, alt: "Cream leather cabin with coach doors open" }] },
  { slug: "mercedes-maybach-s-class", name: "Mercedes-Maybach S-Class", tagline: "Quiet luxury, generous rear-seat comfort and time to unwind — arrive refreshed with your private chauffeur.", fromZAR: 22000, image: maybach.url, tier: "Signature", selfDrive: false,
    gallery: [
      { src: maybach.url, fullSrc: maybach.url, alt: "Mercedes-Maybach S-Class front with SVRM GROUP number plate" },
      { src: mbsSide.url, fullSrc: mbsSide.url, alt: "Two-tone Mercedes-Maybach S-Class on the Cape Town coast at sunset" },
      { src: mbsRear.url, fullSrc: mbsRear.url, alt: "Maybach rear seats in quilted cream leather with Maybach cushions" },
      { src: mbsLounge.url, fullSrc: mbsLounge.url, alt: "Maybach S-Class rear cabin at the SVRM GROUP lounge" },
      { src: mbsCabin.url, fullSrc: mbsCabin.url, alt: "Maybach S-Class front cabin in cream and brown leather" },
    ],
  },
  { slug: "maybach-v-class", name: "Maybach V-Class", tagline: "Your private lounge across Cape Town — unwind in reclining massage seats, enjoy onboard TV and travel in quilted-leather comfort with your own chauffeur.", fromZAR: 20000, image: maybachVExterior.url, tier: "Signature", selfDrive: false,
    gallery: [
      { src: maybachVExterior.url, fullSrc: maybachVExterior4k.url, alt: "Two-tone exterior with SVRM number plate" },
      { src: maybachVSeating.url, fullSrc: maybachVSeating4k.url, alt: "Quilted leather reclining massage seats" },
      { src: maybachVEntertainment.url, fullSrc: maybachVEntertainment4k.url, alt: "Onboard TV in the private chauffeur lounge" },
    ],
  },
  { slug: "rolls-royce-cullinan", name: "Rolls-Royce Cullinan", tagline: "The summit of the SVRM fleet.", fromZAR: 45000, image: cullinanExtra.url, tier: "Signature", selfDrive: false },
  { slug: "rolls-royce-ghost", name: "Rolls-Royce Ghost", tagline: "Silent presence, chauffeured.", fromZAR: 30000, image: ghost, tier: "Signature", selfDrive: false },
  { slug: "bentley-bentayga", name: "Bentley Bentayga", tagline: "British craft, African horizon.", fromZAR: 25000, rentalZAR: 18500, image: bentayga, tier: "Signature", selfDrive: true },
  { slug: "lamborghini-urus", name: "Lamborghini Urus", tagline: "Performance, refined.", fromZAR: 37500, rentalZAR: 20500, image: urus, tier: "Signature", selfDrive: true },

  // Premium SUV
  { slug: "mercedes-amg-g63", name: "Mercedes-AMG G63", tagline: "The icon. Cape Town's roads, conquered.", fromZAR: 18000, rentalZAR: 16500, image: g63, tier: "Premium SUV", selfDrive: true },
  { slug: "range-rover-autobiography", name: "Range Rover Autobiography", tagline: "Quiet authority, every terrain.", fromZAR: 20000, rentalZAR: 15500, image: rangerover.url, tier: "Premium SUV", selfDrive: true,
    gallery: [
      { src: rangerover.url, fullSrc: rangerover.url, alt: "Black Range Rover Autobiography with SVRM GROUP number plate" },
      { src: rrSide.url, fullSrc: rrSide.url, alt: "Side profile at sunset beneath the Twelve Apostles" },
      { src: rrFrontCabin.url, fullSrc: rrFrontCabin.url, alt: "Cream leather front cabin" },
      { src: rrRearDoor.url, fullSrc: rrRearDoor.url, alt: "Rear door open to cream leather seats" },
      { src: rrRearSeats.url, fullSrc: rrRearSeats.url, alt: "Rear seats with centre armrest" },
    ],
  },
  { slug: "mercedes-gls", name: "Mercedes-Benz GLS", tagline: "Generous space, first-class everywhere.", fromZAR: 14000, image: gls, tier: "Premium SUV", selfDrive: false },
  { slug: "range-rover-sport", name: "Range Rover Sport", tagline: "Athletic Range, dynamic stance.", fromZAR: 10500, rentalZAR: 7800, image: rrsFront.url, tier: "Premium SUV", selfDrive: true,
    gallery: [
      { src: rrsFront.url, fullSrc: rrsFront.url, alt: "Black Range Rover Sport with SVRM GROUP number plate on a Cape Town coastal road" },
      { src: rrsSeats.url, fullSrc: rrsSeats.url, alt: "Range Rover Sport front cabin in black leather at sunset" },
      { src: rrsWheel.url, fullSrc: rrsWheel.url, alt: "Range Rover Sport steering wheel and dashboard" },
      { src: rrsport.url, fullSrc: rrsport.url, alt: "Range Rover Sport" },
    ],
  },
  { slug: "porsche-cayenne", name: "Porsche Cayenne", tagline: "Sport SUV with a Stuttgart accent.", fromZAR: 9500, rentalZAR: 8900, image: cayenne, tier: "Premium SUV", selfDrive: true },
  { slug: "bmw-x5", name: "BMW X5", tagline: "Family-sized, executive-grade.", fromZAR: 8500, rentalZAR: 7500, image: bmwx5Extra.url, tier: "Premium SUV", selfDrive: true,
    gallery: [
      { src: bmwx5Extra.url, fullSrc: bmwx5Extra.url, alt: "BMW X5 front with SVRM GROUP number plate on the Cape Town coast" },
      { src: x5Side.url, fullSrc: x5Side.url, alt: "Black BMW X5 with SVRM GROUP number plate at sunset beneath the Twelve Apostles" },
      { src: x5Cabin.url, fullSrc: x5Cabin.url, alt: "Black quilted leather front cabin with Table Mountain view" },
      { src: x5Sunroof.url, fullSrc: x5Sunroof.url, alt: "Panoramic sunroof framing the mountains" },
      { src: x5Rear.url, fullSrc: x5Rear.url, alt: "Rear seats in black quilted leather" },
    ],
  },

  // Executive
  { slug: "mercedes-s-class", name: "Mercedes-Benz S-Class", tagline: "The benchmark sedan, chauffeured.", fromZAR: 15000, image: sclassFront.url, tier: "Executive", selfDrive: false,
    gallery: [
      { src: sclassFront.url, fullSrc: sclassFront.url, alt: "Front with SVRM GROUP number plate in Cape Town" },
      { src: sclassFrontQuarter.url, fullSrc: sclassFrontQuarter.url, alt: "Front three-quarter view with SVRM GROUP number plate" },
      { src: sclassSide.url, fullSrc: sclassSide.url, alt: "Side profile on the Cape Town coast at golden hour" },
      { src: sclassRear.url, fullSrc: sclassRear.url, alt: "Rear with SVRM GROUP number plate beneath the Twelve Apostles" },
      { src: sclassRearSeats.url, fullSrc: sclassRearSeats.url, alt: "Rear cabin in black quilted leather with panoramic roof" },
      { src: sclassSeatDetail.url, fullSrc: sclassSeatDetail.url, alt: "Quilted leather rear seat with centre armrest and seat controls" },
      { src: sclassDashboard.url, fullSrc: sclassDashboard.url, alt: "Dashboard and front cabin with an ocean view" },
    ],
  },
  { slug: "bmw-7-series", name: "BMW 7 Series", tagline: "Executive transfer, understated.", fromZAR: 14500, rentalZAR: 3500, image: bmw7.url, tier: "Executive", selfDrive: true,
    gallery: [
      { src: bmw7.url, fullSrc: bmw7.url, alt: "BMW 7 Series front with SVRM GROUP number plate on the Cape Town coast" },
      { src: b7Side.url, fullSrc: b7Side.url, alt: "BMW 7 Series side profile at sunset beneath the Twelve Apostles" },
      { src: b7Cabin.url, fullSrc: b7Cabin.url, alt: "BMW 7 Series front cabin with ambient lighting and Table Mountain view" },
      { src: b7Rear.url, fullSrc: b7Rear.url, alt: "BMW 7 Series rear seats with headrest cushions at sunset" },
      { src: b7Screen.url, fullSrc: b7Screen.url, alt: "BMW 7 Series rear theatre screen" },
    ],
  },
  { slug: "mercedes-v-class", name: "Mercedes V-Class", tagline: "Up to seven, in lounge comfort.", fromZAR: 9000, image: vclass, tier: "Executive", selfDrive: false },
  { slug: "hyundai-staria", name: "Hyundai Staria", tagline: "Futuristic people-mover for groups up to nine.", fromZAR: 4800, rentalZAR: 3200, image: staria, tier: "Executive", selfDrive: true },
  { slug: "mercedes-e-class", name: "Mercedes-Benz E-Class", tagline: "Executive sedan, quietly capable.", fromZAR: 7500, rentalZAR: 4000, image: eclass, tier: "Executive", selfDrive: true },
  { slug: "bmw-5-series", name: "BMW 5 Series", tagline: "The dynamic executive.", fromZAR: 7200, rentalZAR: 3200, image: bmw5.url, tier: "Executive", selfDrive: true,
    gallery: [
      { src: bmw5.url, fullSrc: bmw5.url, alt: "BMW 5 Series front with SVRM GROUP number plate on the Cape Town coast" },
      { src: b5Rear.url, fullSrc: b5Rear.url, alt: "BMW 5 Series with SVRM GROUP number plate at sunset" },
      { src: b5Side.url, fullSrc: b5Side.url, alt: "Side profile at sunset beneath the Twelve Apostles" },
      { src: b5Cabin.url, fullSrc: b5Cabin.url, alt: "Front cabin with Table Mountain view" },
    ],
  },

  // Everyday
  { slug: "bmw-x3", name: "BMW X3", tagline: "Compact SUV, dialled in.", fromZAR: 4500, rentalZAR: 3000, image: bmwx3Extra.url, tier: "Everyday", selfDrive: true },
  { slug: "mercedes-c-class", name: "Mercedes C-Class", tagline: "Discreet daily driver.", fromZAR: 4000, rentalZAR: 3400, image: cclass, tier: "Everyday", selfDrive: true },
  { slug: "audi-q5", name: "Audi Q5", tagline: "Effortless, comfortable, current.", fromZAR: 6200, rentalZAR: 4600, image: audiq5, tier: "Everyday", selfDrive: true },

  // Budget
  { slug: "bmw-3-series", name: "BMW 3 Series", tagline: "Sharp, sporty, value-led.", fromZAR: 3800, rentalZAR: 2400, image: bmw3, tier: "Budget", selfDrive: true },
  { slug: "toyota-corolla", name: "Toyota Corolla", tagline: "Reliable daily, low running costs.", fromZAR: 2400, rentalZAR: 1500, image: corolla, tier: "Budget", selfDrive: true },
  { slug: "vw-polo", name: "Volkswagen Polo", tagline: "Compact, nimble, easy to park.", fromZAR: 2200, rentalZAR: 1300, image: polo, tier: "Budget", selfDrive: true },

  // Group Travel
  { slug: "sprinter-16", name: "Mercedes Sprinter · 16-seater", tagline: "Executive group transfer, lounge seating.", fromZAR: 9500, image: sprinterExtra.url, tier: "Group Travel", selfDrive: false },
  { slug: "midibus-22", name: "Midibus · 22-seater", tagline: "Mid-size group days out and shuttles.", fromZAR: 13500, image: midibus22, tier: "Group Travel", selfDrive: false },
  { slug: "bus-32", name: "Touring Bus · 32-seater", tagline: "Larger parties, full-day tours, conferences.", fromZAR: 18500, image: bus32, tier: "Group Travel", selfDrive: false },
  { slug: "luxury-coach", name: "Luxury Coach · 50+ seater", tagline: "Long-haul touring coach with onboard amenities.", fromZAR: 26500, image: coach, tier: "Group Travel", selfDrive: false },
];

export const vehicleTiers: VehicleTier[] = ["Signature", "Premium SUV", "Executive", "Everyday", "Budget", "Group Travel"];

/** Effective self-drive rate for a vehicle. */
export const rentalRate = (v: Vehicle) => v.rentalZAR ?? v.fromZAR;
