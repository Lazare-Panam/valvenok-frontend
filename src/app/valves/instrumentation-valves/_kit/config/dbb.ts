// Copy for the DBB & manifolds hub, the DBB type page, the three DBB model lists,
// the manifolds type page and the 2/3/5-valve manifold lists.
// DBB vs DIB and "DBB or two valves" are general engineering explanations.

import type { ListConfig, OverviewConfig, Faq, Section } from "../types";
import { DBB_TYPES, MANIFOLD_TYPES, DBB_FXF_MODELS, DBB_FXP_MODELS, DBB_PXP_MODELS, M2_MODELS, M3_MODELS, M5_MODELS } from "../data/dbb";

const HUB = "/dbb-manifolds";
const DBB = `${HUB}/double-block-and-bleed-valves`;
const MAN = `${HUB}/manifolds`;
const n = (a: unknown[]) => `${a.length} models`;

/* ── Shared DBB copy ─────────────────────────────────────── */

// Kept word for word from the earlier DBB page (14 Dec SEO fixes)
const DBB_DEFINITION =
  "Double block and bleed (DBB) means two isolation points in series with a bleed (vent) between them. With both blocks closed and the bleed open, you can prove that the first block is holding before you work on the instrument or line downstream. A DBB valve puts the two blocks and the bleed in one compact body, in place of two separate valves, a vent valve and the fittings between them, which saves weight, space and leak paths.";

const ARRANGEMENTS: Section = {
  id: "arrangements", kicker: "Valve arrangements", title: "Ball, needle or both?",
  paras: ["Each PDBB part number names its arrangement: the first and last letters are the two block valves, the middle one is the bleed."],
  table: {
    head: ["Arrangement", "Blocks", "Bleed", "Why choose it"],
    rows: [
      ["Ball-Needle-Ball", "Two ball valves", "Needle valve", "Fast quarter-turn isolation with a controlled, gradual vent"],
      ["Ball-Ball-Ball", "Two ball valves", "Ball valve", "Quarter-turn on every valve, quick to operate"],
      ["Needle-Needle-Needle", "Two needle valves", "Needle valve", "Gradual opening and closing on every valve; a soft seat version is listed"],
      ["Ball-Needle", "One ball valve", "Needle valve", "A single block with a bleed, where one block is enough"],
    ],
  },
};

const DBB_FAQ: Faq[] = [
  { icon: "lock", q: "What is a double block and bleed valve?", a: "A valve body with two isolation valves in series and a bleed valve between them. Close both blocks, open the bleed, and you can prove the first block is holding before work starts downstream." },
  { icon: "compare", q: "What is the difference between DBB and DIB?", a: "In the API 6D sense, a DBB valve has two seats that each seal against pressure from their own side, with a bleed in between. A double isolation and bleed (DIB) valve has at least one seat that also seals against pressure from the cavity, so it still isolates if the other seat leaks. If your procedure calls for DIB, tell us and we will confirm a suitable configuration." },
  { icon: "speed", q: "What pressure classes are available?", a: "Flanged DBB valves are listed from Class 150 to 2500 and PN6 to PN250, with RF, RTJ or BS flange faces. Threaded pipe-to-pipe valves are rated on request. The final rating depends on the configuration, so it is confirmed on your quote." },
  { icon: "shield", q: "Are sour service and fire-safe options available?", a: "The part numbers include NACE MR-0175, fire-safe, lock handle, anti-static, gear-operated and other options. Ask for the certificates you need with your quote." },
];

/* ── DBB type page ───────────────────────────────────────── */

export const DBB_OVERVIEW: OverviewConfig = {
  kicker: "DBB & manifolds",
  h1: "Double block & bleed valves",
  lead: "Panam PDBB double block & bleed valves: two isolation valves and a bleed in one 316 stainless steel body, with flange to pipe, flange to flange and threaded pipe to pipe ends. Flanged models from Class 150 to 2500 and PN6 to PN250.",
  chips: ["316 stainless steel", "Class 150 to 2500, PN6 to PN250", "Integral or three piece", "Ball and needle arrangements", "NACE MR-0175 option"],
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/dbb-fxf.webp",
  imageAlt: "Panam PDBB flange to flange double block and bleed valve",
  primary: { href: "#range", label: "Choose a connection" },
  secondary: { href: "#dbb-vs-dib", label: "DBB vs DIB" },
  cardsTitle: "Three ways to connect",
  cardsLead: "Pick the connection that matches your tapping and the instrument side. Each list has a page for every part number.",
  cards: [
    { title: "Flange to pipe", text: "Flanged inlet straight onto the process flange, threaded or tube outlet to the instrument: primary isolation at the tapping.", tag: "Class 150 to 2500", href: DBB_TYPES.fxp.href, img: DBB_TYPES.fxp.image, count: n(DBB_FXP_MODELS) },
    { title: "Flange to flange", text: "Flanged at both ends for inline isolation and DP transmitter applications.", tag: "Class 150 to 2500", href: DBB_TYPES.fxf.href, img: DBB_TYPES.fxf.image, count: n(DBB_FXF_MODELS) },
    { title: "Pipe to pipe", text: "Threaded NPT, BSPP or BSPT ends for compact isolation and bleed on small-bore lines.", tag: "Threaded ends", href: DBB_TYPES.pxp.href, img: DBB_TYPES.pxp.image, count: n(DBB_PXP_MODELS) },
  ],
  sections: [
    {
      id: "what", kicker: "Definition", title: "What double block and bleed means",
      paras: [DBB_DEFINITION],
      aside: { title: "PDBB at a glance", rows: [["Connections", "Flange to pipe, flange to flange, pipe to pipe"], ["Construction", "Integral (one piece) or three piece"], ["Pressure classes", "Class 150 to 2500, PN6 to PN250, threaded"], ["Flange faces", "RF, RTJ, BS"], ["Body", "316 stainless steel"], ["Seats and seals", "Carbon filled PTFE, PCTFE, Delrin, PEEK; PTFE, Grafoil, FKM"]] },
    },
    {
      id: "dbb-vs-dib", kicker: "DBB vs DIB", title: "Double block and bleed or double isolation and bleed?",
      paras: [
        "The two terms are often used as if they were the same, but API 6D separates them by what each seat can hold. The difference matters when a procedure needs a second barrier that still works if the first one leaks.",
        "In an instrument DBB with two separate block valves in one body (such as ball-needle-ball), each block is a full valve in its own right. Even so, check what your isolation procedure asks for and tell us, so we can confirm the configuration.",
      ],
      table: {
        head: ["", "Double block and bleed (DBB)", "Double isolation and bleed (DIB)"],
        rows: [
          ["Seats", "Two seats, each sealing against pressure from its own side", "Two seats, at least one sealing against pressure from both sides, including the cavity"],
          ["If the upstream seat leaks", "Pressure reaches the cavity; the bleed shows the leak", "The other seat still holds the cavity pressure, so isolation is kept"],
          ["Bleed", "Vents the cavity between the seats", "Vents the cavity between the seats"],
          ["Typical use", "Instrument isolation, proving a block is holding, routine maintenance", "Where a procedure asks for two independent barriers on hazardous or high pressure service"],
        ],
        caption: "Definitions as used in API 6D for pipeline valves. Confirm the requirement in your own isolation procedure.",
      },
    },
    {
      id: "why", kicker: "One body or three valves", title: "When to use a DBB valve rather than two separate valves",
      points: [
        { icon: "inventory", title: "Less weight and space", text: "One body replaces two valves, a vent valve and the fittings between them, which matters offshore and on crowded skids." },
        { icon: "water", title: "Fewer leak paths", text: "No threaded joints or nipples between the valves, so fewer places for a fugitive emission or a vibration crack." },
        { icon: "build", title: "Less load on the tapping", text: "A short, compact assembly puts less bending load on the process nozzle than a string of valves and fittings." },
        { icon: "speed", title: "Faster to fit", text: "One part number to order, install and test instead of several, with the bleed already in the right place." },
      ],
      paras: [
        "Two separate valves still make sense on large-bore lines, where each valve must be removed or maintained on its own, or where a specification calls for separate isolation valves at different points.",
      ],
    },
    ARRANGEMENTS,
  ],
  faq: [
    ...DBB_FAQ,
    { icon: "help", q: "Flange to pipe or flange to flange?", a: "Flange to pipe suits primary isolation, with the flange on the process tapping and a threaded or tube outlet to the instrument. Flange to flange suits inline isolation, where both sides connect to flanges." },
  ],
  faqTitle: "Double block & bleed questions",
  cta: { title: "Need help choosing a DBB valve?", text: "Send the connection, pressure class, bore, arrangement and any sour service or fire-safe needs, and our UK team will confirm the PDBB part number." },
};

const dbbChoose: Section = {
  id: "choose", kicker: "Choosing", title: "How to read a PDBB part number",
  bullets: [
    "Connection: flange to pipe, flange to flange or pipe to pipe.",
    "Construction: integral (one piece) or three piece.",
    "Arrangement: ball-needle-ball, ball-ball-ball, needle-needle-needle or ball-needle.",
    "Bore, inlet size, pressure class and flange face (RF, RTJ, BS).",
    "Outlet and vent connections, then options such as NACE MR-0175, fire safe or lock handle.",
  ],
};

const back = { href: DBB, label: "Double block & bleed valves" };
const flangedCols = ["Construction", "Valves", "Bore", "Inlet", "Class", "Face", "Outlet"];
const flangedFacets = [{ key: "construction", title: "Construction" }, { key: "configuration", title: "Valves" }, { key: "pressure", title: "Class" }, { key: "face", title: "Face" }, { key: "bore", title: "Bore" }, { key: "inlet", title: "Inlet" }, { key: "option", title: "Option" }];

export const FXP_LIST: ListConfig = {
  title: "Flange to pipe DBB valves",
  intro: `Panam PDBB flange to pipe double block & bleed valves: ${DBB_FXP_MODELS.length} part numbers with a flanged inlet from Class 150 to 2500 or PN6 to PN250 and a threaded or tube outlet. For primary isolation at the process tapping and transmitter mounting.`,
  back, image: DBB_TYPES.fxp.image, imageAlt: "Panam PDBB flange to pipe double block and bleed valve",
  chips: ["316 stainless steel", "Integral or three piece", "Class 150 to 2500, PN6 to PN250", "RF, RTJ, BS", "NACE MR-0175 option"],
  columns: flangedCols, facets: flangedFacets, placeholder: "Search part number, e.g. PDBB-1-A-SS",
  sections: [ARRANGEMENTS, dbbChoose], faq: DBB_FAQ, faqTitle: "Flange to pipe DBB questions",
};

export const FXF_LIST: ListConfig = {
  title: "Flange to flange DBB valves",
  intro: `Panam PDBB flange to flange double block & bleed valves: ${DBB_FXF_MODELS.length} part numbers flanged at both ends, from Class 150 to 2500 and PN6 to PN250. For inline isolation and DP transmitter applications.`,
  back, image: DBB_TYPES.fxf.image, imageAlt: "Panam PDBB flange to flange double block and bleed valve",
  chips: ["316 stainless steel", "Integral or three piece", "Class 150 to 2500, PN6 to PN250", "RF, RTJ, BS", "NACE MR-0175 option"],
  columns: flangedCols, facets: flangedFacets, placeholder: "Search part number, e.g. PDBB-2-A-SS",
  sections: [ARRANGEMENTS, dbbChoose], faq: DBB_FAQ, faqTitle: "Flange to flange DBB questions",
};

export const PXP_LIST: ListConfig = {
  title: "Pipe to pipe DBB valves",
  intro: `Panam PDBB pipe to pipe double block & bleed valves: ${DBB_PXP_MODELS.length} part numbers with threaded NPT, BSPP or BSPT ends for compact isolation and bleed on small-bore lines. Working pressure is confirmed on request.`,
  back, image: DBB_TYPES.pxp.image, imageAlt: "Panam PDBB pipe to pipe double block and bleed valve",
  chips: ["316 stainless steel", "Threaded ends", "NPT, BSPP, BSPT", "Ball and needle arrangements", "NACE MR-0175 option"],
  columns: ["Valves", "Bore", "Inlet", "Outlet", "Vent", "Pressure"],
  facets: [{ key: "configuration", title: "Valves" }, { key: "bore", title: "Bore" }, { key: "inlet", title: "Inlet" }, { key: "outlet", title: "Outlet" }, { key: "option", title: "Option" }],
  placeholder: "Search part number, e.g. PDBB-6-A-SS",
  sections: [ARRANGEMENTS, dbbChoose], faq: DBB_FAQ, faqTitle: "Pipe to pipe DBB questions",
};

/* ── Manifolds ───────────────────────────────────────────── */

const MAN_FAQ: Faq[] = [
  { icon: "hub", q: "What is the difference between a 2, 3 and 5-valve manifold?", a: "A 2-valve manifold has one block and one vent, for a gauge or single-port transmitter. A 3-valve manifold has two blocks and an equalising valve, for a differential pressure transmitter. A 5-valve manifold adds two vent or test valves, so the transmitter can also be vented and calibrated in place." },
  { icon: "tune", q: "Why does a DP transmitter need an equalising valve?", a: "Opening the equalising valve puts the same pressure on both sides of the transmitter. That lets you check its zero and protects it from a one-sided overpressure while the blocks are opened or closed." },
  { icon: "speed", q: "What pressure are the manifolds rated to?", a: "Each part number shows its rating: 414 bar (6,000 psi) as standard, and 689 bar (10,000 psi) on the high pressure part numbers." },
  { icon: "shield", q: "Are sour service options available?", a: "Yes. Part numbers with the SG option are for NACE sour gas service. Other options include high and low temperature versions, anti-tamper keys and mounting brackets. Ask for the certificates you need with your quote." },
];
const manSections: Section[] = [
  {
    id: "valves", kicker: "Valve count", title: "2, 3 or 5 valves?",
    table: {
      head: ["Manifold", "Valves", "For", "Ratings listed"],
      rows: [
        ["2-valve", "1 block, 1 vent or test", "Pressure gauges, pressure and level transmitters", "414 bar (6,000 psi), 689 bar (10,000 psi)"],
        ["3-valve", "2 blocks, 1 equalising", "Differential pressure transmitters", "414 bar (6,000 psi), 689 bar (10,000 psi)"],
        ["5-valve", "2 blocks, 1 equalising, 2 vent or test", "DP transmitters that are vented and calibrated in place", "414 bar (6,000 psi), 689 bar (10,000 psi)"],
      ],
    },
  },
  {
    id: "mounting", kicker: "Mounting", title: "Pipe, flange or direct mounting",
    bullets: [
      "Pipe to pipe: threaded process and instrument connections.",
      "Pipe to flange: threaded process side, flanged instrument side.",
      "Flange to flange: flanged connections on both sides.",
      "Direct mount: bolts straight onto a transmitter, removing the tubing between manifold and instrument.",
    ],
    links: [{ href: "/dbb-manifolds/double-block-and-bleed-valves", label: "Double block & bleed valves" }],
  },
];

export const MAN_OVERVIEW: OverviewConfig = {
  kicker: "DBB & manifolds",
  h1: "Instrument manifolds",
  lead: "Panam 2, 3 and 5-valve manifolds for isolating, equalising and venting pressure gauges and transmitters, rated to 414 bar (6,000 psi) or 689 bar (10,000 psi). 316 stainless steel as standard, with other alloys on the 2-valve range.",
  chips: ["2, 3 and 5-valve", "414 or 689 bar (6,000 or 10,000 psi)", "Pipe, flange and direct mount", "NACE sour gas option"],
  image: MANIFOLD_TYPES["5VM"].image,
  imageAlt: "Panam 5-valve instrument manifold",
  primary: { href: "#range", label: "Choose a manifold" },
  secondary: { href: "#valves", label: "2, 3 or 5 valves?" },
  cardsTitle: "Three manifold types",
  cardsLead: "Pick by the instrument: a gauge or single-port transmitter, or a differential pressure transmitter with or without in-place calibration.",
  cards: [
    { title: "2-valve manifolds", text: "One block and one vent for gauges and single-port transmitters, in nine body materials.", tag: "Up to 689 bar (10,000 psi)", href: MANIFOLD_TYPES["2VM"].href, img: MANIFOLD_TYPES["2VM"].image, count: n(M2_MODELS) },
    { title: "3-valve manifolds", text: "Two blocks and an equalising valve for differential pressure transmitters.", tag: "Up to 689 bar (10,000 psi)", href: MANIFOLD_TYPES["3VM"].href, img: MANIFOLD_TYPES["3VM"].image, count: n(M3_MODELS) },
    { title: "5-valve manifolds", text: "Two blocks, an equalising valve and two vent or test valves for DP transmitters.", tag: "Up to 689 bar (10,000 psi)", href: MANIFOLD_TYPES["5VM"].href, img: MANIFOLD_TYPES["5VM"].image, count: n(M5_MODELS) },
  ],
  sections: manSections,
  faq: MAN_FAQ,
  faqTitle: "Manifold questions",
  cta: { title: "Need help choosing a manifold?", text: "Send the instrument, mounting, connection and pressure and our UK team will confirm the right Panam manifold." },
};

const manBack = { href: MAN, label: "Instrument manifolds" };
const manFacets = (third: { key: string; title: string }) => [{ key: "mounting", title: "Mounting" }, { key: "size", title: "Size" }, { key: "type", title: "Connection" }, third, { key: "pressure", title: "Pressure" }];

export const M2_LIST: ListConfig = {
  title: "2-valve manifolds",
  intro: `Panam 2-valve manifolds: ${M2_MODELS.length} part numbers with one block and one vent valve, for pressure gauges and single-port transmitters. Nine body materials, NPT, BSPT, BSPP, M20 and tube ends, rated to 414 bar (6,000 psi) or 689 bar (10,000 psi).`,
  back: manBack, image: MANIFOLD_TYPES["2VM"].image, imageAlt: "Panam 2-valve instrument manifold",
  chips: ["1 block + 1 vent", "414 or 689 bar (6,000 or 10,000 psi)", "9 body materials", "Type L, V, A", "NACE sour gas option"],
  columns: ["Material", "Size", "Connection", "Mounting", "Configuration", "Pressure"],
  facets: [{ key: "material", title: "Material" }, ...manFacets({ key: "config", title: "Configuration" })],
  placeholder: "Search part number, e.g. 2VM-SS-8-R",
  sections: manSections, faq: MAN_FAQ, faqTitle: "2-valve manifold questions",
};

export const M3_LIST: ListConfig = {
  title: "3-valve manifolds",
  intro: `Panam 3-valve manifolds in 316 stainless steel: ${M3_MODELS.length} part numbers with two block valves and an equalising valve, for differential pressure transmitters. Pipe, flange and direct mount, rated to 414 bar (6,000 psi) or 689 bar (10,000 psi).`,
  back: manBack, image: MANIFOLD_TYPES["3VM"].image, imageAlt: "Panam 3-valve instrument manifold",
  chips: ["2 blocks + 1 equalising", "316 stainless steel", "414 or 689 bar (6,000 or 10,000 psi)", "Pipe, flange, direct mount", "NACE sour gas option"],
  columns: ["Material", "Size", "Connection", "Mounting", "Drain / vent", "Pressure"],
  facets: manFacets({ key: "drain", title: "Drain / vent" }),
  placeholder: "Search part number, e.g. 3VM-SS-8-R",
  sections: manSections, faq: MAN_FAQ, faqTitle: "3-valve manifold questions",
};

export const M5_LIST: ListConfig = {
  title: "5-valve manifolds",
  intro: `Panam 5-valve manifolds in 316 stainless steel: ${M5_MODELS.length} part numbers with two block valves, an equalising valve and two vent or test valves, for isolating, venting and calibrating DP transmitters in place. Rated to 414 bar (6,000 psi) or 689 bar (10,000 psi).`,
  back: manBack, image: MANIFOLD_TYPES["5VM"].image, imageAlt: "Panam 5-valve instrument manifold",
  chips: ["2 blocks + 1 equalising + 2 vents", "316 stainless steel", "414 or 689 bar (6,000 or 10,000 psi)", "Pipe, flange, direct mount", "NACE sour gas option"],
  columns: ["Material", "Size", "Connection", "Mounting", "Drain / vent", "Pressure"],
  facets: manFacets({ key: "drain", title: "Drain / vent" }),
  placeholder: "Search part number, e.g. 5VM-SS-4-R-A",
  sections: manSections, faq: MAN_FAQ, faqTitle: "5-valve manifold questions",
};

/* ── DBB & manifolds hub ─────────────────────────────────── */

export const HUB_OVERVIEW: OverviewConfig = {
  kicker: "Valves & manifolds",
  h1: "DBB valves & instrument manifolds",
  lead: "Panam double block & bleed valves and 2, 3 and 5-valve manifolds for isolating, bleeding and equalising instruments on process lines. 316 stainless steel, flanged DBB valves from Class 150 to 2500, manifolds rated to 689 bar (10,000 psi).",
  chips: ["Double block & bleed", "2, 3 and 5-valve manifolds", "Class 150 to 2500", "NACE MR-0175 option"],
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/dbb-fxf.webp",
  imageAlt: "Panam double block and bleed valve",
  primary: { href: "#range", label: "Browse the range" },
  secondary: { href: "#which", label: "DBB valve or manifold?" },
  cardsTitle: "DBB valves and manifolds",
  cardsLead: "Every list has a page for each part number, with specifications and a quote button.",
  cards: [
    { title: "DBB flange to pipe", text: "Primary isolation and bleed straight off the process flange.", tag: "Class 150 to 2500", href: DBB_TYPES.fxp.href, img: DBB_TYPES.fxp.image, count: n(DBB_FXP_MODELS) },
    { title: "DBB flange to flange", text: "Inline isolation and bleed between two flanges.", tag: "Class 150 to 2500", href: DBB_TYPES.fxf.href, img: DBB_TYPES.fxf.image, count: n(DBB_FXF_MODELS) },
    { title: "DBB pipe to pipe", text: "Threaded double block & bleed for small-bore lines.", tag: "Threaded ends", href: DBB_TYPES.pxp.href, img: DBB_TYPES.pxp.image, count: n(DBB_PXP_MODELS) },
    { title: "2-valve manifolds", text: "Block and vent for gauges and single-port transmitters.", tag: "Up to 689 bar (10,000 psi)", href: MANIFOLD_TYPES["2VM"].href, img: MANIFOLD_TYPES["2VM"].image, count: n(M2_MODELS) },
    { title: "3-valve manifolds", text: "Two blocks and an equalising valve for DP transmitters.", tag: "Up to 689 bar (10,000 psi)", href: MANIFOLD_TYPES["3VM"].href, img: MANIFOLD_TYPES["3VM"].image, count: n(M3_MODELS) },
    { title: "5-valve manifolds", text: "Adds two vent or test valves for calibration in place.", tag: "Up to 689 bar (10,000 psi)", href: MANIFOLD_TYPES["5VM"].href, img: MANIFOLD_TYPES["5VM"].image, count: n(M5_MODELS) },
  ],
  sections: [
    {
      id: "which", kicker: "Compare", title: "DBB valve or manifold?",
      paras: [
        "A double block & bleed valve sits at the process tapping or inline, and gives two isolation points and a bleed so you can prove isolation before work starts. A manifold sits at the instrument, and lets you isolate, equalise and vent a gauge or transmitter for maintenance and calibration.",
        "Many installations use both: a DBB valve for primary isolation at the tapping, and a manifold at the transmitter.",
      ],
      table: {
        head: ["", "DBB valve", "Instrument manifold"],
        rows: [
          ["Where it sits", "At the process tapping or inline", "At the gauge or transmitter"],
          ["What it does", "Two blocks and a bleed to prove isolation", "Isolates, equalises and vents the instrument"],
          ["Ends", "Flanged (Class 150 to 2500, PN6 to PN250) or threaded", "Threaded, tube or direct mount"],
          ["Ratings listed", "By flange class; threaded on request", "414 bar (6,000 psi) or 689 bar (10,000 psi)"],
        ],
      },
      links: [{ href: DBB, label: "DBB valves and DBB vs DIB" }, { href: MAN, label: "2, 3 or 5-valve manifolds" }],
    },
  ],
  faq: [DBB_FAQ[0], DBB_FAQ[1], MAN_FAQ[0], MAN_FAQ[1], DBB_FAQ[3]],
  faqTitle: "DBB and manifold questions",
  cta: { title: "Need help with isolation and bleed?", text: "Send the tapping, instrument, pressure and connections and our UK team will suggest a DBB valve, a manifold or both." },
};
