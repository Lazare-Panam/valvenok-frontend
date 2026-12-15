"use client";

// Bellows sealed valves: hub and type pages (new design, 15 Dec 2026). Content
// only from our own data (standards, patterns, features); sizes, ratings and
// materials are confirmed per model on the quote.

import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SwapVertOutlinedIcon from "@mui/icons-material/SwapVertOutlined";
import CallSplitOutlinedIcon from "@mui/icons-material/CallSplitOutlined";
import TypeView, { type TypeConfig, type TypeSeries } from "../industrial-valves/_pv/TypeView";
import type { VProduct } from "../industrial-valves/_pv/types";
import { SEALED_GLOBE, SEALED_GATE, SEALED_CHECK, SEALED_BASE } from "./_data";

const L = "https://pblol2.blob.core.windows.net/valvenok-images/brands";
const G = Object.fromEntries(SEALED_GLOBE.map((p) => [p.id, p]));
const card = (p: VProduct): TypeSeries => ({
  key: p.id, title: p.name, sub: `${p.code} · ${p.facets?.Type ?? p.category.replace("Bellows Sealed ", "")}`, text: p.benefits?.[0] ?? p.summary,
  tags: [p.specs.find(([k]) => k === "Pattern")?.[1] ?? "", p.badge ?? ""].filter(Boolean), img: p.image, href: p.href, brand: p.code ?? "", cta: "Specs & quote",
});

const COMMON_FAQ = {
  why: { icon: WaterDropOutlinedIcon, q: "Why choose a bellows sealed valve?", a: "A welded metal bellows seals the stem, with the packing as a backup, so nothing escapes along the stem. It suits hazardous, toxic or costly media, and lines where fugitive emissions must be controlled." },
  backup: { icon: ShieldOutlinedIcon, q: "What happens if the bellows fails?", a: "The packing above the bellows is a second seal, so the valve keeps sealing at the stem until it can be serviced. That is the double seal design on our bellows sealed valves." },
  std: { icon: PublicOutlinedIcon, q: "DIN, ANSI or JIS?", a: "Pick the standard your pipeline is built to: DIN for EN / PN flanged systems, ANSI for ASME class ratings, and JIS for Japanese specifications. The standard sets the flanges and face-to-face so the valve fits the line." },
  cert: { icon: VerifiedOutlinedIcon, q: "Which sizes, ratings and certificates are available?", a: "Sizes, pressure ratings, body materials and certificates depend on the model, so we confirm them on the quote. Send the line size, rating, media and temperature." },
};

/* ── Hub: /valves/sealed-valves ── */
const HUB: TypeConfig = {
  kicker: "Sealed valves",
  h1: ["Bellows Sealed", "Valves"],
  lead: "Bellows sealed globe, gate and check valves with a welded metal bellows and packing backup on the stem, for zero stem leakage on hazardous, toxic and costly media. 14 models to DIN, ANSI and JIS.",
  heroImg: G["din-plus"].image,
  heroAlt: "DIN standard bellows sealed globe valve (Plus)",
  tags: ["#bellows-sealed", "#zero-stem-leakage", "#DIN", "#ANSI", "#JIS", "#fugitive-emissions"],
  stats: [
    { value: "3 types", label: "Globe, gate and check valves" },
    { value: `${SEALED_GLOBE.length + SEALED_GATE.length + SEALED_CHECK.length} models`, label: "Each with its own product page" },
    { value: "DIN · ANSI · JIS", label: "Standards covered by the range" },
    { value: "Double seal", label: "Welded bellows plus packing backup" },
  ],
  intro: {
    h2: "A metal barrier around the stem",
    text: (
      <>
        In an ordinary valve the stem passes through packing, and packing can leak as it wears. In a <strong>bellows sealed valve</strong> a thin metal bellows is welded to the stem at one end and to the bonnet at the other, so it stretches and compresses as the valve opens and closes and forms a complete metal barrier between the media and the atmosphere. Packing above the bellows gives a second seal. Valvenok supplies <strong>bellows sealed globe valves</strong> for throttling and regulating (DIN Plus, Extend and Super, ANSI, ANSI high pressure, JIS, Y-type and angle), <strong>bellows sealed gate valves</strong> for on/off isolation (DIN and ANSI) and a <strong>DIN bellows sealed lift check valve</strong>. Choose a bellows seal for steam and thermal oil, toxic or flammable chemicals, vacuum, and any line where stem emissions are costly or not allowed.
      </>
    ),
  },
  series: {
    title: "Sealed globe, gate and check valves",
    lead: "Open a type for its models, or go straight to the model lists.",
    items: [
      { key: "globe", title: "Bellows Sealed Globe Valves", sub: `${SEALED_GLOBE.length} models · DIN · ANSI · JIS`, text: "For throttling and regulating flow. Plus, Extend and Super DIN versions, ANSI and ANSI high pressure, JIS, Y-type and angle patterns.", tags: ["Throttling", "Y-type & angle"], img: G["din-plus"].image, href: `${SEALED_BASE}/globe-valves`, brand: "Globe", cta: "View globe valves" },
      { key: "gate", title: "Bellows Sealed Gate Valves", sub: `${SEALED_GATE.length} models · DIN · ANSI`, text: "For on/off isolation with a full bore. Auto-welded bellows with packing backup.", tags: ["Isolation", "Auto-welded bellows"], img: SEALED_GATE[1].image, href: `${SEALED_BASE}/gate-valves`, brand: "Gate", cta: "View gate valves" },
      { key: "check", title: "Bellows Sealed Check Valves", sub: `${SEALED_CHECK.length + 1} models · DIN`, text: "Lift check and globe check valves that stop reverse flow, with a bellows sealed stem.", tags: ["Non-return", "DIN"], img: SEALED_CHECK[0].image, href: `${SEALED_BASE}/check-valves`, brand: "Check", cta: "View check valves" },
    ],
  },
  table: {
    title: "The range at a glance",
    lead: "Standards and patterns from our model data. Sizes, pressure ratings and body materials are confirmed per model on the quote.",
    head: ["Type", "Standards", "Patterns / versions", "Duty", "Models"],
    rows: [
      [{ text: "Globe valves", href: `${SEALED_BASE}/globe-valves/products` }, "DIN, ANSI, JIS", "Plus, Extend, Super, high pressure, Y-type, angle, globe check, gland packing", "Throttling and regulating", String(SEALED_GLOBE.length)],
      [{ text: "Gate valves", href: `${SEALED_BASE}/gate-valves/products` }, "DIN, ANSI", "Bellows + packing double seal", "On/off isolation", String(SEALED_GATE.length)],
      [{ text: "Check valves", href: `${SEALED_BASE}/check-valves/products` }, "DIN", "Lift check (globe check under globe valves)", "Non-return", String(SEALED_CHECK.length)],
    ],
    note: "Seal on every bellows model: welded metal bellows with packing backup. The DIN gland packing globe valve has a packed stem and no bellows.",
  },
  which: {
    title: "Which sealed valve for which job",
    rows: [
      { need: "Throttle or regulate flow on hazardous media", pick: "Bellows sealed globe valve (DIN, ANSI or JIS)", href: `${SEALED_BASE}/globe-valves` },
      { need: "High temperature or corrosive media", pick: "DIN Extend: bellows in a protected space, titanium triple seal", href: G["din-extend"].href },
      { need: "Wear and corrosion on the stem", pick: "DIN Super: double stem in wear and corrosion resistant materials", href: G["din-super"].href },
      { need: "Viscous or caking media, lower pressure loss", pick: "Y-type bellows sealed globe valve", href: G["y-type"].href },
      { need: "A valve at a pipe corner", pick: "Angle type bellows sealed globe valve, no separate elbow", href: G["angle-type"].href },
      { need: "On/off isolation with a full bore", pick: "Bellows sealed gate valve (DIN or ANSI)", href: `${SEALED_BASE}/gate-valves` },
      { need: "Stop reverse flow with a sealed stem", pick: "DIN bellows sealed lift check valve", href: SEALED_CHECK[0].href },
    ],
  },
  notes: {
    title: "How to select a bellows sealed valve",
    lead: "Send these with your enquiry. If you’re unsure of any, send what you have and we’ll help.",
    items: [
      { heading: "Valve type", text: "Globe to throttle or regulate, gate for on/off isolation, check to stop reverse flow." },
      { heading: "Standard and rating", text: "DIN (PN), ANSI (ASME class) or JIS (K rating), to match the line’s flanges and pressure rating." },
      { heading: "Media and temperature", text: "What flows through the valve and the design temperature decide the body, bellows and seal materials, and whether an Extend or Super version is the better fit." },
      { heading: "Size and ends", text: "Nominal size and end connections. We confirm the sizes available for each model on the quote." },
      { heading: "Cycles and operation", text: "How often the valve operates, and whether it is handwheel or actuator operated. Bellows life depends on the number of cycles." },
      { heading: "Certificates", text: "Material certificates, pressure test reports or other documents your project needs. Certification varies by model and is confirmed on the quote." },
    ],
  },
  brands: {
    title: "Related process valve brands",
    items: [
      { name: "Fisher", logo: `${L}/fisher-logo.jpg`, text: "Lined globe valves for corrosive media", href: "/valves/industrial-valves/globe-valve/fisher-rss-lined" },
      { name: "Bonney Forge", logo: `${L}/bf-logo.jpg`, text: "Welded bonnet globe valves, Class 4500", href: "/valves/industrial-valves/globe-valve/bonney-forge-welded-bonnet" },
      { name: "Velan", logo: `${L}/velan-logo.png`, text: "Cast steel swing check valves", href: "/valves/industrial-valves/check-valves/velan-swing-check" },
    ],
  },
  faq: {
    title: "Bellows sealed valve questions",
    items: [
      COMMON_FAQ.why,
      COMMON_FAQ.backup,
      { icon: CompareArrowsOutlinedIcon, q: "Bellows seal or gland packing?", a: "Gland packing seals the stem by compression and can leak as it wears, so it needs adjusting. A bellows seal is a welded metal barrier with the packing as a backup. Choose packing for general service and a bellows where stem leakage isn’t acceptable." },
      COMMON_FAQ.std,
      { icon: BuildOutlinedIcon, q: "What are the Plus, Extend and Super versions?", a: "All three are DIN globe valves. Plus has a conical disc and the bellows + packing double seal. Extend protects the bellows from the media and adds a titanium seal element for a triple seal. Super adds a double stem in wear and corrosion resistant materials." },
      COMMON_FAQ.cert,
    ],
  },
  guides: [
    { label: "Bellows sealed globe valve models", href: `${SEALED_BASE}/globe-valves/products` },
    { label: "Bellows sealed gate valve models", href: `${SEALED_BASE}/gate-valves/products` },
    { label: "Industrial globe valves", href: "/valves/industrial-valves/globe-valve" },
    { label: "Butterfly vs ball vs gate valve", href: "/news/butterfly-valve-vs-ball-valve-vs-gate-valve" },
  ],
  cta: {
    title: "Need a bellows sealed valve?",
    text: "Send us the valve type, standard, size, rating, media and temperature, and we’ll match a model and quote it with the certificates you need.",
  },
};

/* ── Globe: /valves/sealed-valves/globe-valves ── */
const GLOBE: TypeConfig = {
  kicker: "Sealed valves",
  h1: ["Bellows Sealed", "Globe Valves"],
  lead: `${SEALED_GLOBE.length} globe valve models to DIN, ANSI and JIS with a welded metal bellows and packing backup on the stem, for throttling and regulating hazardous media without stem leakage.`,
  heroImg: G["din-plus"].image,
  heroAlt: "DIN standard bellows sealed globe valve (Plus)",
  tags: ["#bellows-sealed", "#globe-valve", "#DIN", "#ANSI", "#JIS", "#Y-type", "#angle"],
  stats: [
    { value: `${SEALED_GLOBE.length} models`, label: "Each with its own product page" },
    { value: "DIN · ANSI · JIS", label: "Standards" },
    { value: "Triple seal", label: "Titanium seal element on the DIN Extend" },
    { value: "Y-type & angle", label: "Lower pressure loss, or a valve at a corner" },
  ],
  intro: {
    h2: "Regulate flow, keep the stem sealed",
    text: (
      <>
        A globe valve throttles and regulates flow, and a bellows seal keeps that stem leak-free however often it moves. The <strong>DIN Plus</strong> has a conical disc that clears impurities from the seat and the bellows + packing double seal. The <strong>DIN Extend</strong> houses the bellows in a protected space, away from the media’s pressure and temperature, and adds a titanium seal element for a triple seal. The <strong>DIN Super</strong> has a double stem in wear and corrosion resistant materials. ANSI and JIS versions suit ASME and Japanese specifications, the <strong>ANSI high pressure</strong> version has the bellows welded at both ends, the <strong>Y-type</strong> lowers flow resistance for viscous or caking media and the <strong>angle type</strong> replaces an elbow at a pipe corner.
      </>
    ),
  },
  series: { title: "All bellows sealed globe valve models", lead: "Each card opens the product page. See the model list to filter by standard and type.", items: SEALED_GLOBE.map(card) },
  which: {
    title: "Which model for which job",
    rows: [
      { need: "General DIN service, reliable seat", pick: "DIN Plus: conical disc, bellows + packing", href: G["din-plus"].href },
      { need: "High temperature or corrosive media", pick: "DIN Extend: protected bellows, titanium triple seal", href: G["din-extend"].href },
      { need: "Wear and corrosion on the stem", pick: "DIN Super: double stem", href: G["din-super"].href },
      { need: "ASME class line", pick: "ANSI bellows sealed globe valve", href: G["ansi-standard"].href },
      { need: "High pressure ASME service", pick: "ANSI high pressure bellows sealed globe valve", href: G["ansi-high-pressure"].href },
      { need: "Viscous or caking media", pick: "Y-type bellows sealed globe valve", href: G["y-type"].href },
      { need: "Valve at a pipe corner", pick: "Angle type bellows sealed globe valve", href: G["angle-type"].href },
    ],
  },
  faq: { title: "Sealed globe valve questions", items: [COMMON_FAQ.why, COMMON_FAQ.backup, { icon: CallSplitOutlinedIcon, q: "When should I choose a Y-type globe valve?", a: "When pressure loss matters or the media is viscous or tends to cake: the straight flow path of the Y-type lowers resistance compared with a standard globe pattern." }, COMMON_FAQ.std, COMMON_FAQ.cert] },
  guides: [
    { label: "All bellows sealed globe valve models", href: `${SEALED_BASE}/globe-valves/products` },
    { label: "Bellows sealed valves overview", href: SEALED_BASE },
    { label: "Industrial globe valves", href: "/valves/industrial-valves/globe-valve" },
  ],
  cta: { title: "Need a sealed globe valve?", text: "Send us the standard, size, rating, media and temperature and we’ll match a model and quote it." },
};

/* ── Gate: /valves/sealed-valves/gate-valves ── */
const GATE: TypeConfig = {
  kicker: "Sealed valves",
  h1: ["Bellows Sealed", "Gate Valves"],
  lead: "DIN and ANSI bellows sealed gate valves for on/off isolation: an auto-welded metal bellows with packing backup forms a complete barrier between the media and the atmosphere.",
  heroImg: SEALED_GATE[1].image,
  heroAlt: "ANSI standard bellows sealed gate valve",
  tags: ["#bellows-sealed", "#gate-valve", "#DIN", "#ANSI", "#isolation"],
  stats: [
    { value: `${SEALED_GATE.length} models`, label: "DIN and ANSI" },
    { value: "Auto-welded", label: "Bellows welded to stem and connecting plate" },
    { value: "Double seal", label: "Bellows plus packing backup" },
    { value: "Full bore", label: "On/off isolation" },
  ],
  intro: {
    h2: "Isolation without stem leakage",
    text: (
      <>
        A gate valve isolates a line with a full bore when open, and is used fully open or fully closed rather than for throttling. In our <strong>bellows sealed gate valves</strong> the lower end of the metal bellows is automatically welded to the stem assembly and the upper end to the connecting plate, forming a complete metal barrier between the fluid and the atmosphere. Packing above the bellows gives a second seal. Choose the <strong>DIN</strong> version for EN / PN pipework and the <strong>ANSI</strong> version for ASME class lines.
      </>
    ),
  },
  series: { title: "Bellows sealed gate valve models", lead: "Each card opens the product page with details and a quote.", items: SEALED_GATE.map(card) },
  which: {
    title: "Which model for which job",
    rows: [
      { need: "EN / PN flanged pipework", pick: "DIN bellows sealed gate valve", href: SEALED_GATE[0].href },
      { need: "ASME class pipework", pick: "ANSI bellows sealed gate valve", href: SEALED_GATE[1].href },
      { need: "Need to throttle flow instead", pick: "Bellows sealed globe valve", href: `${SEALED_BASE}/globe-valves` },
    ],
  },
  faq: { title: "Sealed gate valve questions", items: [COMMON_FAQ.why, { icon: CompareArrowsOutlinedIcon, q: "Gate valve or globe valve?", a: "A gate valve is for on/off isolation with little pressure drop when open. A globe valve is for throttling and regulating. Both are available bellows sealed." }, COMMON_FAQ.backup, COMMON_FAQ.std, COMMON_FAQ.cert] },
  guides: [
    { label: "Bellows sealed gate valve models", href: `${SEALED_BASE}/gate-valves/products` },
    { label: "Bellows sealed valves overview", href: SEALED_BASE },
    { label: "Ball valve vs gate valve", href: "/news/ball-valve-vs-gate-valve" },
  ],
  cta: { title: "Need a sealed gate valve?", text: "Send us the standard, size, rating, media and temperature and we’ll quote the right model." },
};

/* ── Check: /valves/sealed-valves/check-valves ── */
const CHECK: TypeConfig = {
  kicker: "Sealed valves",
  h1: ["Bellows Sealed", "Check Valves"],
  lead: "DIN bellows sealed lift check valves that stop reverse flow, with a welded metal bellows on the stem for zero stem leakage, plus a DIN bellows seal globe check valve.",
  heroImg: SEALED_CHECK[0].image,
  heroAlt: "DIN standard bellows sealed lift check valve",
  tags: ["#bellows-sealed", "#check-valve", "#lift-check", "#DIN", "#non-return"],
  stats: [
    { value: "2 models", label: "Lift check and globe check" },
    { value: "DIN", label: "Standard" },
    { value: "Zero", label: "Stem leakage, bellows barrier" },
    { value: "Non-return", label: "No operator needed" },
  ],
  intro: {
    h2: "Stop backflow, keep the stem sealed",
    text: (
      <>
        A <strong>lift check valve</strong> has a disc that lifts off its seat with forward flow and drops back when the flow stops or reverses. Our <strong>DIN bellows sealed lift check valve</strong> adds a metal bellows that seals the stem between the media and the atmosphere, for process, chemical, pharmaceutical and power plant lines where fugitive emissions must be controlled. The <strong>DIN bellows seal globe check valve</strong> combines a globe valve and a check valve in one body, with a conical disc and coated sand cast body.
      </>
    ),
  },
  series: { title: "Bellows sealed check valve models", lead: "Each card opens the product page with details and a quote.", items: [...SEALED_CHECK, G["din-check"]].map(card) },
  which: {
    title: "Which model for which job",
    rows: [
      { need: "Non-return only, DIN pipework", pick: "DIN bellows sealed lift check valve", href: SEALED_CHECK[0].href },
      { need: "Shut-off and non-return in one valve", pick: "DIN bellows seal globe check valve", href: G["din-check"].href },
      { need: "Larger lines, no sealed stem needed", pick: "Industrial swing or dual plate check valves", href: "/valves/industrial-valves/check-valves" },
    ],
  },
  faq: { title: "Sealed check valve questions", items: [{ icon: SwapVertOutlinedIcon, q: "How does a lift check valve work?", a: "Forward flow lifts the disc off the seat; when the flow stops or reverses the disc drops back and seals, so no operator is needed." }, COMMON_FAQ.why, COMMON_FAQ.std, COMMON_FAQ.cert] },
  guides: [
    { label: "Bellows sealed check valve models", href: `${SEALED_BASE}/check-valves/products` },
    { label: "Bellows sealed valves overview", href: SEALED_BASE },
    { label: "Industrial check valves", href: "/valves/industrial-valves/check-valves" },
  ],
  cta: { title: "Need a sealed check valve?", text: "Send us the size, rating, media, temperature and orientation and we’ll quote the right model." },
};

export const SealedHubView = () => <TypeView c={HUB} />;
export const SealedGlobeView = () => <TypeView c={GLOBE} />;
export const SealedGateView = () => <TypeView c={GATE} />;
export const SealedCheckView = () => <TypeView c={CHECK} />;
