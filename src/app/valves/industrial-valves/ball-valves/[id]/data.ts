// Ball valve detail data. Kept out of the "use client" page so the server layout
// can read it for each product's sharing image.
import type { FeaturedValve } from "../../featured";
import type { VProduct } from "../../_pv/types";

export const BALL_VALVES: FeaturedValve[] = [
  {
    id: "cameron-wkm-370d",
    name: "WKM 370D Flanged Ball Valve",
    category: "Ball Valves",
    categoryId: "ball-valves",
    brand: "Cameron",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/brands/cameron-logo.png",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/featured/wkm-370d.jpg",
    specs: [
      { label: "Size Range", value: '2"–16" | 50–400 mm' },
      { label: "Pressure Class", value: "ASME CL 150–2500" },
      { label: "End Connections", value: "Flanged" },
      { label: "Service", value: "High-Integrity Isolation" },
      { label: "Applications", value: "Oil & Gas, Petrochemical, Refining" },
    ],
  },
  {
    id: "bettis-rpx",
    name: "RPX Actuated Ball Valve",
    category: "Ball Valves",
    categoryId: "ball-valves",
    brand: "Bettis",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/brands/bettis-logo.png",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/featured/rps-actuated-ss.webp",
    specs: [
      { label: "Size Range", value: "NPS 1/2–8 | DN 15–200" },
      { label: "Pressure Class", value: "ANSI 150" },
      { label: "End Connections", value: "Flanged" },
      { label: "Body Material", value: "Stainless Steel" },
      { label: "Operation", value: "Actuated" },
      { label: "Service", value: "Automated Flow Control" },
    ],
  },
  {
    id: "pf-deltaflux",
    name: "Deltaflux Trunnion Mounted Control Ball Valve",
    category: "Ball Valves",
    categoryId: "ball-valves",
    brand: "Pietro Fiorentini",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/logo.svg",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/ball-valves/deltaflux.jpg",
    specs: [
      { label: "Size Range", value: '2"–48" | DN 50–1200' },
      { label: "Pressure Rating", value: "ANSI Class 150–2500" },
      {
        label: "Design Temperature",
        value: "-196°C to +425°C (-321°F to +800°F)",
      },
      {
        label: "Connections",
        value:
          "RF & RTJ Flanged (ASME B16.5 / B16.47) / Butt Weld (ASME B16.25)",
      },
      {
        label: "Construction",
        value: "Side Entry Bolted / Welded / Top Entry Bolted",
      },
      {
        label: "Seat Configuration",
        value: "Unidirectional / DIB-1 / DIB-2 / DBB per API 6D",
      },
      {
        label: "Metallic Materials",
        value:
          "Carbon Steel, Stainless Steel, Duplex, Super-Duplex, Exotic Alloys",
      },
      { label: "Soft Parts", value: "RPTFE, PEEK, FKM, FFKM, HNBR, Graphite" },
      {
        label: "Coatings",
        value: "ENP, Weld Overlay (316SS / N06625), HVOF (TCC / CCC)",
      },
      {
        label: "Certifications",
        value:
          "API 6D. TIV Valves (the maker) also holds API 6A, API 6DSS, IEC 61508 SIL 2 and PED 2014/68/EU certificates: which apply depends on the version, confirmed on quotation",
      },
      { label: "Fire Safe", value: "API 607 / API 6FA by version, on request" },
      { label: "Fugitive Emissions", value: "ISO 15848-1 by version, on request" },
      {
        label: "Operator",
        value: "Bare Stem / Pneumatic / Hydraulic / Electric Actuator",
      },
    ],
  },
  

  {
    id: "two-piece-ball-valve",
    name: "2-Piece Floating Ball Valve",
    category: "Ball Valves",
    categoryId: "ball-valves",
    brand: "Value Valves",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/logo.svg",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/ball-valves/2-piece-bv.jpg",
    specs: [
      { label: "Size Range", value: '1/2"–12" (DN15–DN300)' },
      {
        label: "Pressure Rating",
        value: "ANSI 150LB / 300LB · PN10 / PN16 / PN25 / PN40",
      },
      { label: "Temperature", value: "-20°C to +200°C (-4°F to +392°F)" },
      {
        label: "Body Design",
        value: "2-Piece Split Body · Floating Ball · Bi-Directional",
      },
      { label: "Stem", value: "Blow-Out Proof" },
      { label: "Anti-Static", value: "Ball To Stem To Body" },
      { label: "Mounting", value: "ISO 5211" },
      { label: "Fire Safe", value: "API 607 · ISO 10497" },
      { label: "Certifications", value: "ISO 9001 · ISO 10497 · API 607" },
    ],
  },
];

/** Product-specific copy for the detail page. Products without an entry use the generic text. */
export interface BallValveExtra {
  intro: string;
  benefits: string[];
  about?: { heading: string; text: string }[];
}

// Deltaflux facts from the Pietro Fiorentini / TIV Valves Deltaflux technical brochure (TB0037ENG rev A).
export const BALL_VALVE_EXTRAS: Record<string, BallValveExtra> = {
  "pf-deltaflux": {
    intro:
      "Pietro Fiorentini Deltaflux is a trunnion mounted control ball valve, made by Group company TIV Valves. It modulates flow rate and pressure drop where differential pressure or flow is high, and still gives tight shut-off when closed.",
    benefits: [
      "High Kv with minimum pressure drop when fully open",
      "Control and shut-off in one quarter-turn valve",
      "Replaceable control trim: change the Kv curve without changing the valve",
      "Top entry option: maintain in line without removing the valve",
      "DIB-1, DIB-2 or DBB seats per API 6D, chosen for the duty",
    ],
    about: [
      {
        heading: "Trunnion vs floating ball",
        text: "In a floating ball valve the ball is held only by the seats, so line pressure pushes it onto the downstream seat. That works in small sizes and low classes, but the seat load and operating torque rise quickly with size and pressure. In a trunnion mounted valve, like Deltaflux, the ball is fixed top and bottom and the seats are spring-loaded onto it. Torque stays manageable, so trunnion designs are the norm for large bores and high ASME classes.",
      },
      {
        heading: "DBB, DIB-1 and DIB-2",
        text: "Double block and bleed (DBB) means one valve seals against pressure from both ends, with a vent to bleed the cavity between the seats, so one valve does the job of two isolation valves. In Deltaflux, DIB-1 has both seats bidirectional (double piston effect). DIB-2 has an upstream self-relieving seat and a bidirectional downstream seat. The standard Deltaflux has a unidirectional upstream seat and the control element downstream. The right choice depends on the process and on what the valve must isolate.",
      },
      {
        heading: "Side entry vs top entry",
        text: "The standard Deltaflux is side entry: a body with bolted connectors that hold the seats, or a welded body that removes two potential leak paths for clean gas lines. Top entry has one body with a top cover, so the trim and seats can be serviced without cutting the valve out of the line. Choose top entry where in-line maintenance matters.",
      },
    ],
  },
};

/* ── New design (15 Dec 2026): one product page per model, from the data above ── */

export const BALL_BASE = "/valves/industrial-valves/ball-valves";

const SUMMARY: Record<string, string> = {
  "cameron-wkm-370d": "Cameron WKM 370D flanged ball valve for high-integrity isolation, 2\"–16\" (50–400 mm), ASME Class 150–2500, for oil & gas, petrochemical and refining service.",
  "bettis-rpx": "Bettis RPX actuated stainless steel ball valve with ANSI 150 flanged ends, NPS 1/2–8 (DN 15–200), for automated flow control on process lines.",
  "two-piece-ball-valve": "Value Valves 2-piece floating ball valve, 1/2\"–12\" (DN15–DN300), ANSI 150/300LB and PN10–PN40, -20°C to +200°C, fire safe to API 607.",
};
const BENEFITS: Record<string, string[]> = {
  "two-piece-ball-valve": [
    "Bi-directional floating ball in a 2-piece split body",
    "Blow-out proof stem and ball-to-stem-to-body anti-static path",
    "ISO 5211 top for direct actuator mounting",
    "Fire safe to API 607 / ISO 10497",
    "100% hydraulic leakage tested before release",
  ],
};
const CODE: Record<string, string> = { "cameron-wkm-370d": "WKM 370D", "bettis-rpx": "RPX", "pf-deltaflux": "Deltaflux", "two-piece-ball-valve": "2-Piece" };
const BADGE: Record<string, string> = { "cameron-wkm-370d": "ASME Class 150–2500", "bettis-rpx": "ANSI 150", "pf-deltaflux": "ANSI Class 150–2500", "two-piece-ball-valve": "ANSI 150/300LB" };

export const BALL_PRODUCTS: VProduct[] = BALL_VALVES.map((v) => ({
  id: v.id,
  href: `${BALL_BASE}/${v.id}`,
  name: v.name,
  code: CODE[v.id],
  brand: v.brand,
  brandLogo: v.brandLogo,
  image: v.thumbnail,
  category: "Ball Valves",
  categoryId: "ball-valves",
  summary: BALL_VALVE_EXTRAS[v.id]?.intro ?? SUMMARY[v.id] ?? `${v.brand} ${v.name} for isolation on process lines.`,
  badge: BADGE[v.id],
  specs: v.specs.map((s) => [s.label, s.value] as [string, string]),
  benefits: BALL_VALVE_EXTRAS[v.id]?.benefits ?? BENEFITS[v.id],
  about: BALL_VALVE_EXTRAS[v.id]?.about,
}));
