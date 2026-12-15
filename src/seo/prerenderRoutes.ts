// Static head + readable summary written into dist/<route>/index.html at build time,
// so crawlers that don't run JavaScript still see each main page's real information.
// Keep titles/descriptions in sync with each page's <Seo> props.
import { LISTING_ROUTES } from "./listingRoutes.generated";
import { CHAUFFEUR_DESCRIPTION, MAYBACH_DESCRIPTION, PHANTOM_DESCRIPTION } from "./vehicleServices";
import { CONCIERGE_SEO } from "./concierge";
export interface PrerenderRoute {
  path: string;
  title: string;
  description: string;
  keywords?: string;
  heading: string;
  summary: string;
  /** Absolute share image for this page. */
  image?: string;
}

const CONTACT = "WhatsApp +27 73 064 1481 (https://wa.me/27730641481) · concierge@svrm.group";

export const PRERENDER_ROUTES: PrerenderRoute[] = [
  { path: "/", title: "SVRM Group | Luxury Chauffeur Service & Villa Rentals Cape Town", description: "Private chauffeur service across Cape Town — V&A Waterfront, Camps Bay, Clifton, Bantry Bay, Sea Point, Atlantic Seaboard, City Bowl, Stellenbosch and Franschhoek — with Mercedes-Maybach, S-Class and V-Class, airport transfers, private tours and luxury villa rentals.", heading: "SVRM Group — Luxury Chauffeur & Lifestyle Management in Cape Town", summary: "SVRM Group provides luxury chauffeur services, private Cape Town tours, airport transfers, villa stays, car rental, VIP security and bespoke concierge across Cape Town and South Africa." },
  { path: "/chauffeur", title: "Chauffeur Service Cape Town | Private Driver & Luxury Cars — SVRM", description: CHAUFFEUR_DESCRIPTION, heading: "Chauffeur Service in Cape Town", summary: "Signature chauffeur hire: Mercedes-Maybach S-Class, Maybach V-Class, Rolls-Royce Phantom, Cullinan and Ghost, Bentley Bentayga and Lamborghini Urus. Premium SUVs: Mercedes-AMG G63, Range Rover Autobiography and Sport, Mercedes-Benz GLS, Porsche Cayenne and BMW X5. Executive travel: Mercedes-Benz S-Class, E-Class and V-Class, BMW 7 Series and 5 Series, Hyundai Staria. Everyday and extended-stay transport: BMW X3, 3 Series, Mercedes C-Class, Audi Q5, Toyota Corolla and Volkswagen Polo. Group travel: Mercedes Sprinter 16-seater, 22-seater midibus, 32-seater bus and luxury coach. Private airport transfers, Cape Peninsula tours, full-day and multi-day chauffeurs across Cape Town — V&A Waterfront, Camps Bay, Clifton, Sea Point, Constantia, Stellenbosch and Franschhoek. Final quotes confirmed on enquiry." },
  { path: "/tours", title: "Private Cape Town Tours with a Chauffeur | SVRM Group", description: "Private, chauffeured Cape Town tours — Cape Peninsula and Cape Point, Boulders Beach, Stellenbosch and Franschhoek wine estates, Hermanus and the Garden Route.", heading: "Private Guided Tours Cape Town", summary: "Private chauffeured tours: Cape Peninsula and Cape Point, Boulders Beach penguins, Table Mountain, Stellenbosch and Franschhoek wine estates, Hermanus whale watching, the Garden Route and Big Five safari, with pickup from your villa, hotel or the airport." },
  { path: "/airport-transfers", title: "Cape Town Airport Transfers | Private Chauffeur Pickup — SVRM", description: "Private chauffeured airport transfers from Cape Town International to the V&A Waterfront, Camps Bay, Clifton, Sea Point, Stellenbosch and Franschhoek. Meet & greet, child seats and extra luggage.", heading: "Cape Town Airport Transfers", summary: "Private airport transfers from Cape Town International Airport with meet-and-greet and luggage handling to every Cape Town luxury area and the Winelands." },
  { path: "/stays", title: "Luxury Villas Cape Town & Property Management — SVRM Stays", description: "Luxury villas, apartments and hotel suites in Camps Bay, Clifton, V&A and the Winelands. Short-term and long-term rentals, property management and buy & sell with SVRM.", heading: "Luxury Villas & Stays in Cape Town", summary: "Luxury villas and apartments in Camps Bay, Clifton and the V&A Waterfront, including a featured 5-bed Camps Bay villa, plus property management and property buy & sell." },
  { path: "/rentals", title: "Luxury Car Rental Cape Town | Self-Drive — SVRM", description: "Rent luxury and everyday cars in Cape Town, delivered to your door. BMW, Mercedes, Range Rover, Porsche and Rolls-Royce — daily, weekly and monthly.", heading: "Luxury Car Rental Cape Town", summary: "Self-drive luxury and everyday cars delivered across Cape Town, daily, weekly or monthly. Pricing on enquiry." },
  { path: "/security", title: "Security Services Cape Town | VIP & Executive Protection", description: "VIP security and executive protection in Cape Town — close protection, armoured vehicles and residential security across South Africa.", heading: "VIP Security Cape Town", summary: "Close protection, armoured vehicles and residential security for VIPs and executives in Cape Town." },
  { path: "/contact", title: "Contact SVRM | Cape Town Luxury Concierge — Enquiries & FAQ", description: "Contact SVRM, Cape Town's luxury concierge. WhatsApp +27 73 064 1481. Explore chauffeur, private tour, airport transfer, VIP transport and booking FAQs.", heading: "Contact SVRM Group", summary: "Answers about chauffeur hire, private tours, airport transfers, VIP transport and booking, and how to reach our concierge team." },
  { path: "/contact/partners", title: "Partner With SVRM Group | Vehicle, Property & Tourism Suppliers", description: "Earn extra income with SVRM Group in Cape Town. We welcome luxury vehicle owners, holiday property owners and tourism service providers. Apply online or WhatsApp +27 73 064 1481.", heading: "Partner With SVRM Group", summary: "Vehicle owners, property owners, experience providers and professional services can apply to join SVRM Group's Cape Town supplier network." },
  { path: "/blog", title: "The SVRM Journal — Luxury Travel & Lifestyle Cape Town", description: "Field notes from SVRM's Cape Town concierge team — luxury travel insights on private tours, villas, chauffeur service and bespoke experiences.", heading: "The SVRM Journal", summary: "Guides to luxury travel in Cape Town: chauffeur service, private tours, villas and bespoke experiences." },
  { path: "/honeymoon-cape-town", title: "Luxury Honeymoon Cape Town | Private Concierge — SVRM", description: "A luxury honeymoon in Cape Town arranged end to end by SVRM — private chauffeur, villa stays, romantic experiences, yacht days and the Cape Peninsula.", heading: "Luxury Honeymoon in Cape Town", summary: "End-to-end honeymoons with a private chauffeur, villa stays, yacht days and the Cape Peninsula." },
  { path: "/anniversary-cape-town", title: "Luxury Anniversary Cape Town | Bespoke Experiences — SVRM", description: "Bespoke luxury anniversary experiences in Cape Town by SVRM — Maybach chauffeur, private villas, yacht days and quietly handled romantic details.", heading: "Luxury Anniversary in Cape Town", summary: "Anniversary experiences with a Maybach chauffeur, private villas and yacht days." },
  { path: "/concierge", ...CONCIERGE_SEO },
  { path: "/lifestyle", title: "Lifestyle Management & Yachting Cape Town | SVRM", description: "Private yachting, day charters and luxury lifestyle management along the Cape Town coast — curated with the discretion that defines SVRM Group.", heading: "Lifestyle Management & Yachting", summary: "Private yacht charters and lifestyle management along the Cape Town coast." },
].map(route => route.path === "/" || route.path === "/chauffeur"
  ? { ...route, summary: `${route.summary} ${PHANTOM_DESCRIPTION} ${MAYBACH_DESCRIPTION}` }
  : route).concat(LISTING_ROUTES);

export const PRERENDER_CONTACT = CONTACT;
