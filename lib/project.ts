/**
 * Single source of truth for every factual claim on orchardparkbycaivan.com.
 * Both visible pages and JSON-LD structured data read from this module so
 * search engines and visitors always see consistent, verifiable information.
 *
 * Source provenance checked December 1, 2026:
 * - Official builder page: https://caivan.com/greater-toronto-area/caledon/orchard-park/
 * - Official Caivan Orchard Park Amenity Map PDF (dated November 24, 2026)
 * - Sibling Team Arora community sites: fiveoaksoakville.co, auralakeviewvillage.org,
 *   naveraatmayfieldvillage.com
 */

export const SITE_URL = "https://orchardparkbycaivan.com";

export const DATES = {
  published: "2026-12-01",
  modified: "2026-12-01",
  checkedLabel: "December 1, 2026",
} as const;

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export const PROJECT = {
  name: "Orchard Park",
  longName: "Orchard Park by Caivan",
  seoTitle: "Orchard Park by Caivan | New Homes in Caledon (Mayfield & Chinguacousy)",
  builder: "Caivan",
  builderLegal: "Caivan Communities",
  officialUrl: "https://caivan.com/greater-toronto-area/caledon/orchard-park/",
  status: "Coming Soon · VIP Registration Open",
  homeTypes: "Single Detached Homes & Townhomes",
  tagline: "Room for the things that matter most.",
  summary:
    "Orchard Park is a new master-planned community of single detached homes and townhomes by Caivan Communities coming soon to Caledon, near Mayfield Road and Chinguacousy Road.",
} as const;

export const ADDRESS = {
  intersection: "Mayfield Road & Chinguacousy Road",
  municipality: "Caledon",
  area: "South Caledon",
  region: "ON",
  regionName: "Ontario",
  country: "CA",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Mayfield+Road+and+Chinguacousy+Road+Caledon+ON",
} as const;

export const CONTACT = {
  team: "Team Arora",
  agent: "Parveen Arora",
  brokerage: "RE/MAX Real Estate Centre Inc., Brokerage",
  phone: "+1-416-910-8923",
  phoneDisplay: "416-910-8923",
  email: "parveen@teamarora.com",
  website: "https://www.teamarora.com/",
} as const;

export const DISCLAIMER =
  "Independent real estate information website operated by Team Arora (RE/MAX Real Estate Centre Inc., Brokerage). We do not represent the builder, Caivan Communities. Orchard Park pricing, floor plans, lot widths, deposit structures, closing dates, and specifications have not yet been publicly released and are subject to change without notice. Renderings and maps are artist’s concepts supplied by Caivan Communities. Registration requests information from Team Arora and does not reserve a home, lot, or allocation. Not intended to solicit buyers or sellers already under contract. E.&O.E.";

export const NAV_LINKS = [
  { href: "/#overview", label: "Overview" },
  { href: "/#collections", label: "Homes" },
  { href: "/location", label: "Location & Map" },
  { href: "/#communities", label: "Caivan Communities" },
  { href: "/blog", label: "Blog & Guides" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const KEY_FACTS = [
  {
    label: "Home Types",
    value: "Singles & Towns",
    detail: "Family-oriented low-rise designs planned by Caivan",
  },
  {
    label: "Location",
    value: "Mayfield & Chinguacousy",
    detail: "South Caledon, bordering northwest Brampton",
  },
  {
    label: "Developer",
    value: "Caivan Communities",
    detail: "Builder of Five Oaks, Aura & Ottawa/GTA communities",
  },
  {
    label: "Release Status",
    value: "Coming Soon",
    detail: "Register with Team Arora for first-release alerts",
  },
] as const;

export interface HomeCollectionPreview {
  id: string;
  badge: string;
  name: string;
  headline: string;
  description: string;
  idealFor: string;
  highlights: string[];
  interestValue: string;
}

export const HOME_COLLECTIONS: HomeCollectionPreview[] = [
  {
    id: "townhomes",
    badge: "Coming Soon · Townhomes",
    name: "Orchard Park Townhomes",
    headline: "Thoughtfully planned townhomes for modern family routines",
    description:
      "Caivan’s townhome offering at Orchard Park is designed for first-time buyers, growing families, and downsizers seeking attainable entry into South Caledon without leaving Peel Region’s amenities behind.",
    idealFor:
      "First-time buyers, young families, and commuters along Hwy 410 & Mount Pleasant GO",
    highlights: [
      "Contemporary streetscapes framed by parks, trails, and community green space",
      "Open-concept main living areas tailored for everyday dining and entertaining",
      "Register to receive exact townhome formats, floor plans, and deposit milestones upon release",
    ],
    interestValue: "Townhomes",
  },
  {
    id: "singles",
    badge: "Coming Soon · Single Detached",
    name: "Orchard Park Single Detached Homes",
    headline: "Expansive detached residences with room to grow",
    description:
      "For households prioritizing private yards, generous bedroom counts, and flexible home-office or multi-generational layouts, Orchard Park’s single detached collection brings classic Caledon space right to the Mayfield corridor.",
    idealFor:
      "Move-up buyers, multi-generational households, and families seeking full detached space",
    highlights: [
      "Architectural diversity combining brick, stone, and modern elevations",
      "Designed around Orchard Park’s central pond, walking paths, and open Caledon views",
      "Register to receive lot widths, model drawings, and builder incentives as soon as released",
    ],
    interestValue: "Single Detached Homes",
  },
];

export const BUYER_PILLARS = [
  {
    eyebrow: "01 · Border Convenience",
    title: "Caledon calm, Brampton convenience",
    body: "Positioned right at Mayfield Road and Chinguacousy Road, Orchard Park sits on the quiet Caledon side of the border while keeping Longo’s Mount Pleasant, FreshCo, Walmart Supercentre, and Brampton Civic Hospital minutes away.",
  },
  {
    eyebrow: "02 · Parks & Conservation",
    title: "Surrounded by Peel’s greenbelt",
    body: "From the landscaped pond and walking trails illustrated right inside Orchard Park to Heart Lake Conservation Park, Silver Creek Conservation Area, Caledon Badlands, and Forks of the Credit Provincial Park.",
  },
  {
    eyebrow: "03 · Regional Connectivity",
    title: "Built for GTA commuters",
    body: "Direct connections via Chinguacousy Rd, Hurontario St (Hwy 10), Highway 410, Highway 407, the Kitchener GO Train line (Mount Pleasant GO & Brampton GO), and the planned Future Highway 413 corridor nearby.",
  },
  {
    eyebrow: "04 · Trusted Builder",
    title: "Caivan’s integrated design approach",
    body: "Caivan Communities pairs land planning, in-house architectural engineering (ABIC), and its curated Design Studio across GTA communities including Five Oaks in Oakville, Aura at Lakeview Village, Summer Valley, Oak Valley, and Arbor West.",
  },
] as const;

export interface AmenityCategory {
  id: string;
  label: string;
  summary: string;
  items: string[];
  note?: string;
}

/**
 * Every place name below is transcribed directly from Caivan's official
 * Orchard Park Amenity Map PDF (dated November 24, 2026).
 */
export const AMENITY_CATEGORIES: AmenityCategory[] = [
  {
    id: "transit",
    label: "Transit & Highways",
    summary:
      "Major Peel Region arteries, regional highways, and commuter rail shown on Caivan’s Orchard Park area map.",
    items: [
      "Mayfield Road & Chinguacousy Road (community intersection)",
      "Highway 410 (north-south expressway to Hwy 401 & 407)",
      "Highway 407 ETR",
      "Hurontario Street (Highway 10)",
      "Mississauga Road, Bovaird Drive & Queen Street corridors",
      "GO Train Line (Kitchener Line serving Mount Pleasant GO & Brampton GO)",
      "Future Highway 413 corridor (mapped northwest of Orchard Park)",
    ],
    note: "Future Highway 413 alignment and construction timing remain subject to provincial planning and approvals.",
  },
  {
    id: "parks",
    label: "Parks & Conservation",
    summary:
      "13 conservation areas, trails, and neighbourhood parks highlighted around Orchard Park.",
    items: [
      "Heart Lake Conservation Park",
      "Silver Creek Conservation Area",
      "Claireville Conservation Area",
      "Belfountain Conservation Area",
      "Forks of the Credit Provincial Park",
      "Caledon Badlands",
      "Esker Lake Trail",
      "Etobicoke Creek Trail",
      "Creditview Sandalwood Park",
      "Burnt Elm Park",
      "Conservation Drive Park",
      "Smallwood Lake",
      "Worthington Park & Ferri Parkette",
    ],
  },
  {
    id: "grocery",
    label: "Grocery & Retail",
    summary:
      "21 grocery stores, South Asian supermarkets, and major shopping centres near Mayfield & Chinguacousy.",
    items: [
      "Longo’s Mount Pleasant",
      "FreshCo (Chinguacousy & Sandalwood)",
      "Fortinos",
      "Metro & Sobeys",
      "Costco Wholesale",
      "Walmart Supercentre",
      "Trinity Common Mall",
      "Bramalea City Centre",
      "SmartCentres Brampton",
      "Subzi Mandi (Chinguacousy & Williams)",
      "Indian Frootland & Asia Food Centre",
      "Ample Food Market & Fresh Food Centre",
      "Sandalwood Place, Wanless Centre & Brampton Corners",
    ],
  },
  {
    id: "schools",
    label: "Schools & Daycare",
    summary:
      "28 public, Catholic, private, and early-learning centres mapped near South Caledon & northwest Brampton.",
    items: [
      "Alloa Public School",
      "Dolson Public School",
      "Brisdale Public School",
      "Tribune Drive Public School",
      "Tony Pontes Public School",
      "Cheyne Middle School",
      "Fletcher’s Meadow Secondary School",
      "St. Daniel Comboni Catholic Elementary",
      "St. Josephine Bakhita Catholic Elementary",
      "St. Angela Merici & St. Bonaventure Catholic ES",
      "St. Edmund Campion Secondary School",
      "Notre Dame Catholic Secondary School",
      "Songbirds Montessori & Kids & Company",
      "PLASP Child Care, Little Stars Daycare & Kumon",
    ],
    note: "Important: Schools appearing on a builder amenity map do not guarantee catchment eligibility. Always confirm assigned schools and boundaries directly with the Peel District School Board (PDSB) or Dufferin-Peel Catholic District School Board (DPCDSB).",
  },
  {
    id: "leisure",
    label: "Recreation & Leisure",
    summary:
      "19 community centres, fitness clubs, golf, farm markets, and cultural venues in Caledon and Brampton.",
    items: [
      "Southfields Community Centre",
      "Caledon Public Library",
      "Cassie Campbell Community Centre",
      "Downey’s Farm Market",
      "Turnberry Golf Club",
      "Treetop Trekking (Heart Lake)",
      "Save Max Sports Centre",
      "Loafer’s Lake & Jim Archdekin Recreation Centres",
      "Paul Palleschi Recreation Centre",
      "LA Fitness, Anytime Fitness & The Mega Gym",
      "SilverCity Brampton & Garden Square",
      "Peel Art Gallery, Museum & Archives (PAMA)",
    ],
  },
  {
    id: "health",
    label: "Health Services",
    summary:
      "13 hospitals, walk-in clinics, dental offices, and pharmacies shown on the area map.",
    items: [
      "William Osler Health System — Brampton Civic Hospital",
      "Peel Memorial Centre for Integrated Health & Wellness",
      "Huronwood Walk-In Clinic & Family Practice",
      "Brinkley Medical Centre",
      "Wellness Point Pharmasave & Pharmasave Westbram",
      "Rexall & Guardian Pharmacies",
      "Fletcher’s Meadow Dental & Sunshine Dental",
    ],
  },
  {
    id: "dining",
    label: "Dining & Cafes",
    summary:
      "22 restaurants, cafes, and neighbourhood favourites mapped along Chinguacousy, Mayfield, and Sandalwood.",
    items: [
      "Starbucks",
      "Antica Osteria Italian Eatery",
      "Chatori Gali at Creditview",
      "Kesar Sweets & Restaurant",
      "Popular Tandoor and Curry House",
      "Ceremony Indian Cuisine & Indian Delights",
      "Mithaas Cake & Cafe & Royal Paan",
      "Shelby’s Legendary Shawarma",
      "Mandarin Restaurant",
      "St. Louis Bar & Grill & Wild Wing",
      "Burrito Boyz, Swiss Chalet & Pizza Nova",
    ],
  },
];

export interface RelatedCommunity {
  name: string;
  builder: string;
  city: string;
  intersection: string;
  homeTypes: string;
  highlight: string;
  url: string;
  ctaLabel: string;
  comparisonSlug: string;
}

/**
 * Cross-linked sibling Team Arora pre-construction portals.
 * Allows buyers comparing GTA West communities to move seamlessly between
 * Orchard Park (Caledon), Five Oaks (Oakville), Aura (Mississauga), and
 * Navera at Mayfield Village (Brampton).
 */
export const RELATED_COMMUNITIES: RelatedCommunity[] = [
  {
    name: "Five Oaks Oakville",
    builder: "Caivan Communities",
    city: "North Oakville",
    intersection: "Dundas St W & Neyagawa Blvd",
    homeTypes: "Freehold Townhomes & 40′–50′ Detached Homes",
    highlight:
      "Another flagship Caivan community in Halton Region beside Lions Valley Park and Sixteen Mile Creek, with released floor plans and pricing.",
    url: "https://fiveoaksoakville.co",
    ctaLabel: "Visit Five Oaks Oakville",
    comparisonSlug: "orchard-park-caledon-vs-five-oaks-oakville-caivan",
  },
  {
    name: "Aura at Lakeview Village",
    builder: "Caivan Communities",
    city: "Mississauga Waterfront",
    intersection: "Lakeshore Rd E & Dixie / Cawthra",
    homeTypes: "Waterfront Stacked Townhomes (Main & Upper Residences)",
    highlight:
      "Caivan’s Lake Ontario waterfront stacked townhomes in Mississauga’s Lakeview Village master plan — ideal if you want lower entry pricing closer to Toronto.",
    url: "https://www.auralakeviewvillage.org/",
    ctaLabel: "Visit Aura Lakeview Village",
    comparisonSlug: "orchard-park-caledon-vs-aura-lakeview-village-mississauga",
  },
  {
    name: "Navera at Mayfield Village",
    builder: "DiGreen Homes",
    city: "Northeast Brampton",
    intersection: "Countryside Dr & Torbram Rd",
    homeTypes: "38′, 41′ & 45′ Single Detached Homes",
    highlight:
      "A neighbouring Mayfield-corridor detached community in northeast Brampton with released 38, 41 & 45 Series floor plans and deposit schedules.",
    url: "https://naveraatmayfieldvillage.com",
    ctaLabel: "Visit Navera at Mayfield Village",
    comparisonSlug: "orchard-park-caledon-vs-navera-mayfield-village-brampton",
  },
];

export const FAQ = [
  {
    q: "What is Orchard Park by Caivan in Caledon?",
    a: "Orchard Park is a new master-planned residential community by Caivan Communities coming soon to South Caledon, Ontario, near Mayfield Road and Chinguacousy Road. Caivan describes the community as a collection of Single Detached Homes and Townhomes designed for modern family living.",
  },
  {
    q: "Where exactly is Orchard Park located?",
    a: "Caivan identifies Orchard Park near the intersection of Mayfield Road and Chinguacousy Road in Caledon, immediately north of Brampton. This places residents close to Southfields Village, Mount Pleasant GO, Highway 410, and conservation lands including Heart Lake Conservation Park.",
  },
  {
    q: "What home types will be offered at Orchard Park?",
    a: "According to Caivan’s official Orchard Park page (checked December 1, 2026), the community will feature both Townhomes and Single Detached Homes. Exact model names, lot widths, bedroom counts, and square-footage ranges will be confirmed once Caivan issues the official launch package.",
  },
  {
    q: "Are Orchard Park prices, floor plans, and deposit structures available yet?",
    a: "Orchard Park is currently in its Coming Soon registration stage, and Caivan has not yet publicly published official price sheets, floor plan packages, or deposit schedules. Registering with Team Arora places you on our VIP notification list so you receive official pricing, floor plans, and builder incentives as soon as they are released.",
  },
  {
    q: "How close is Orchard Park to Highway 410, Future Highway 413, and GO Transit?",
    a: "Caivan’s November 2026 Orchard Park Amenity Map shows direct road access along Mayfield Road and Chinguacousy Road to Highway 410, Hurontario Street (Highway 10), Highway 407, and the Kitchener GO Train line (serving Mount Pleasant GO and Brampton GO). The planned Future Highway 413 corridor is also mapped just northwest of the community, though final alignment and timelines depend on provincial approvals.",
  },
  {
    q: "Which parks, shopping, and schools are near Orchard Park Caledon?",
    a: "Caivan’s official amenity map highlights nearby Longo’s Mount Pleasant, FreshCo, Fortinos, Walmart Supercentre, Costco Wholesale, Trinity Common Mall, Southfields Community Centre, Downey’s Farm Market, and Heart Lake Conservation Park. While 28 schools and daycares appear on the area map, school catchments for new developments are never guaranteed — always verify attendance boundaries directly with the Peel District School Board or Dufferin-Peel Catholic District School Board.",
  },
  {
    q: "How does Orchard Park compare to Caivan’s Five Oaks in Oakville or Aura in Mississauga?",
    a: "All three are Caivan communities in the western GTA, but each serves a distinct lifestyle and budget. Orchard Park brings Singles and Towns to South Caledon near Mayfield & Chinguacousy; Five Oaks Oakville (fiveoaksoakville.co) offers freehold townhomes and 40′–50′ detached homes in North Oakville beside Lions Valley Park; and Aura at Lakeview Village (auralakeviewvillage.org) offers compact waterfront stacked townhomes on Lake Ontario in Mississauga.",
  },
  {
    q: "Who is the builder behind Orchard Park?",
    a: "Orchard Park is developed by Caivan Communities, an integrated land developer and homebuilder active across the Greater Toronto Area and Ottawa. Caivan’s GTA portfolio includes Oak Valley, Summer Valley, and Winding Walk in Caledon, Arbor West in Brampton, Five Oaks and Bronte Trails in Oakville, and Aura at Lakeview Village in Mississauga.",
  },
  {
    q: "Does registering on this website reserve a lot or home?",
    a: "No. Submitting the registration form sends your enquiry to Team Arora so an independent licensed real estate representative can share release details, floor plans, and pricing as they become available. Registration does not reserve a lot, guarantee an allocation, or create an agreement of purchase and sale.",
  },
  {
    q: "Who operates orchardparkbycaivan.com?",
    a: "This website is an independent pre-construction buyer resource operated by Team Arora (Parveen Arora, RE/MAX Real Estate Centre Inc., Brokerage). It is not Caivan Communities’ official website. You can reach Team Arora directly at 416-910-8923 or parveen@teamarora.com.",
  },
] as const;

export const FORM_OPTIONS = {
  interest: [
    "Townhomes",
    "Single Detached Homes",
    "Both Singles & Townhomes",
    "Help me decide",
  ],
  workingWithRealtor: ["No", "Yes"],
  heardAbout: [
    "Google Search",
    "Google Ads",
    "Social Media (Instagram / Facebook)",
    "Friend or Family Referral",
    "Team Arora Website / Email",
    "Other",
  ],
} as const;
