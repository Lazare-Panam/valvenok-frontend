// Every butterfly valve family on the butterfly type page, with the facts used for the
// cards, the size chart and the finder. Figures come from the series pages' catalogue
// data (Value Valves) and the [id] product data (Mars Valves, Pietro Fiorentini).
const BASE = "/valves/industrial-valves/butterfly-valves";
const IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/";

export type Family = {
  key: string;
  code: string;
  title: string;
  brand: "Value Valves" | "Mars Valves" | "Pietro Fiorentini";
  text: string;
  size: string; // card pill
  dn: [number, number]; // for the size chart
  rating: string;
  temp: string;
  href: string;
  img: string;
  duties: string[]; // finder keys (DUTIES in ButterflyHub)
};

export const FAMILIES: Family[] = [
  {
    key: "centric", code: "VF-7", title: "Centric butterfly valves", brand: "Value Valves",
    text: "Soft-seated concentric valves in wafer, lug and flanged bodies. NSF61 and NSF 372, ATEX and ABS certified.",
    size: "DN40–DN1800", dn: [40, 1800], rating: "10 bar, 16 bar option", temp: "-20°C to +204°C",
    href: `${BASE}/centric-butterfly-valve`, img: `${IMG}CENTRIC__25C11iulkk.jpg`, duties: ["water", "general", "marine"],
  },
  {
    key: "double-eccentric", code: "VF-9A", title: "Double eccentric (high performance)", brand: "Value Valves",
    text: "Six series across ANSI 150LB and 300LB: soft seat, fire safe metal seat and full metal seat. SIL 2, API 607.",
    size: "DN50–DN1200", dn: [50, 1200], rating: "ANSI 150LB / 300LB", temp: "-100°C to +500°C",
    href: `${BASE}/double-eccentric-butterfly-valve`, img: `${IMG}Double-Offset__25C11bHDDc.jpg`, duties: ["process", "steam", "fire"],
  },
  {
    key: "triple-offset", code: "VF-8A", title: "Triple offset butterfly valves", brand: "Value Valves",
    text: "Metal or laminated seat with Class V shutoff, ANSI 150LB to 600LB. API 607 fire safe, SIL 3 capable.",
    size: "DN100–DN1200", dn: [100, 1200], rating: "ANSI 150LB / 300LB / 600LB", temp: "-100°C to +760°C",
    href: `${BASE}/triple-offset-butterfly-valve`, img: `${IMG}butter-val.jpg`, duties: ["process", "steam", "fire"],
  },
  {
    key: "awwa", code: "VF-264", title: "AWWA double flanged butterfly valves", brand: "Value Valves",
    text: "Large-bore double flanged valves to AWWA C504 and C516, classes 25B, 75B and 150B. Hard rubber lining option.",
    size: "DN350–DN2600", dn: [350, 2600], rating: "AWWA 25B / 75B / 150B", temp: "-20°C to +120°C",
    href: `${BASE}/awwa-c504-double-flanged-butterfly-valve`, img: `${IMG}awwaa.jpg`, duties: ["water", "large"],
  },
  {
    key: "ship-building", code: "VF-265A", title: "Ship-building butterfly valves", brand: "Value Valves",
    text: "Flanged JIS 10K marine valves in 10 bar and 16 bar series, approved by ABS, LR, BV, DNV, CR and CCS.",
    size: "DN50–DN600", dn: [50, 600], rating: "10 bar / 16 bar", temp: "-20°C to +204°C, by seat",
    href: `${BASE}/ship-building-butterfly-valve`, img: `${IMG}vf-265-ship-building.jpg`, duties: ["marine"],
  },
  {
    key: "anti-condensation", code: "VF-9A", title: "Anti-condensation butterfly valves", brand: "Value Valves",
    text: "VF-9A double eccentric valves with a heating or cooling jacket option (code J) to stop condensation or freezing.",
    size: "DN50–DN1200", dn: [50, 1200], rating: "ANSI 150LB", temp: "-100°C to +500°C",
    href: `${BASE}/anti-condensation-butterfly-valve`, img: `${IMG}dpi-anti-condensation.jpg`, duties: ["process", "jacket"],
  },
  {
    key: "butt-welded", code: "VF-92xAL / VF-87xL", title: "Cryogenic butt-welded butterfly valves", brand: "Value Valves",
    text: "Double eccentric and triple offset valves tested to BS 6364 at -196°C, with butt welding, lugged and flanged ends.",
    size: "DN50–DN900", dn: [50, 900], rating: "ANSI 150LB", temp: "-196°C to +760°C",
    href: `${BASE}/butt-welded-butterfly-valve`, img: `${IMG}butterfly-weld.jpg`, duties: ["cryogenic"],
  },
  {
    key: "ptfe-lined", code: "VF-75", title: "PTFE lined butterfly valves", brand: "Value Valves",
    text: "PTFE or PFA lined disc and seat, so the metal body never touches the media. Wafer, lugged and flanged.",
    size: "DN50–DN600", dn: [50, 600], rating: "Up to 16 bar", temp: "-35°C to +200°C",
    href: `${BASE}/ptfe-lined-butterfly-valve`, img: `${IMG}ptfe_lined_butterfly.png`, duties: ["chemical"],
  },
  {
    key: "damper", code: "VF-3", title: "Butterfly damper valves", brand: "Value Valves",
    text: "Double and triple eccentric dampers for air and gas ducts, PTFE seat or metal seat to 1093°C. Max shutoff 1 bar.",
    size: '14"–96"', dn: [350, 2400], rating: "1 bar shutoff", temp: "Up to +1093°C",
    href: `${BASE}/damper-butterfly-valve`, img: `${IMG}damper-valve.jpg`, duties: ["duct"],
  },
  {
    key: "mars", code: "MARS-BFV", title: "Mars Valves butterfly valves", brand: "Mars Valves",
    text: "Industrial butterfly valves by Mars Valves for flow control, NPS 2–48 across ASME Class 150–1500.",
    size: "DN50–DN1200", dn: [50, 1200], rating: "ASME Class 150–1500", temp: "On request",
    href: `${BASE}/mars-butterfly`, img: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/butterfly-valve.webp", duties: ["process", "general"],
  },
  {
    key: "pf-bf31", code: "BF 31", title: "Pietro Fiorentini BF 31", brand: "Pietro Fiorentini",
    text: "Large-bore valve for medium and low pressure gas networks: hermetic seal, 360° self-cleaning rotation.",
    size: "DN300–DN600", dn: [300, 600], rating: "16 bar PN16 / 19 bar ANSI 150", temp: "By seal selection",
    href: `${BASE}/pf-bf31`, img: "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/bf-31.jpg", duties: ["gas"],
  },
  {
    key: "pf-bf32", code: "BF 32", title: "Pietro Fiorentini BF 32", brand: "Pietro Fiorentini",
    text: "Gas distribution valve with dual sealing rings and an in-line seal check port, DN50–DN250.",
    size: "DN50–DN250", dn: [50, 250], rating: "16 bar PN16 / 19 bar ANSI 150", temp: "-10°C to +150°C",
    href: `${BASE}/pf-bf32`, img: "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/bf-32.jpg", duties: ["gas"],
  },
];

export const BRAND_LOGOS: Record<Family["brand"], string> = {
  "Value Valves": `${IMG}logo.svg`,
  "Mars Valves": "https://pblol2.blob.core.windows.net/valvenok-images/brands/mars.png",
  "Pietro Fiorentini": "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/logo.svg",
};
