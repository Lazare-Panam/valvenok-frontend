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
import CategoryPage, { type Category } from "@/src/app/_category/CategoryPage";
import { BellowsDrawing } from "@/src/app/_category/drawings";
import { type TypeConfig, type TypeSeries } from "../industrial-valves/_pv/TypeView";
import ValveTypePage from "../industrial-valves/_pv/ValveTypePage";
import type { VProduct } from "../industrial-valves/_pv/types";
import { SEALED_GLOBE, SEALED_GATE, SEALED_CHECK, SEALED_BASE } from "./_data";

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

/* ── Category page: /valves/sealed-valves (shared CategoryPage layout) ── */
const SEALED_CATS: Category[] = [
  { key: "globe", title: "Globe Valves", does: "Throttles and regulates flow", text: "For throttling and regulating flow. Plus, Extend and Super DIN versions, ANSI and ANSI high pressure, JIS, Y-type and angle patterns.", products: ["Plus, Extend & Super", "High pressure", "Y-type", "Angle"], sub: [`${SEALED_GLOBE.length} models`, "DIN, ANSI, JIS"], tag: "DIN · ANSI · JIS", img: G["din-plus"].image, href: `${SEALED_BASE}/globe-valves` },
  { key: "gate", title: "Gate Valves", does: "On/off isolation with a full bore", text: "For on/off isolation with a full bore. Auto-welded bellows with packing backup.", products: ["Isolation", "Auto-welded bellows"], sub: [`${SEALED_GATE.length} models`, "DIN, ANSI"], tag: "DIN · ANSI", img: SEALED_GATE[1].image, href: `${SEALED_BASE}/gate-valves` },
  { key: "check", title: "Check Valves", does: "Stops reverse flow, with a sealed stem", text: "Lift check and globe check valves that stop reverse flow, with a bellows sealed stem.", products: ["Lift check", "Globe check"], sub: [`${SEALED_CHECK.length + 1} models`, "DIN"], tag: "DIN", img: SEALED_CHECK[0].image, href: `${SEALED_BASE}/check-valves` },
];

function SealedCategory() {
  return (
    <CategoryPage config={{
      kicker: "Valves & Manifolds", h1: ["Bellows sealed", "valves"],
      lead: "Bellows sealed globe, gate and check valves with a welded metal bellows and packing backup on the stem, for zero stem leakage on hazardous, toxic and costly media. 14 models to DIN, ANSI and JIS.",
      brands: [], cats: SEALED_CATS,
      stats: [
        { value: String(SEALED_GLOBE.length + SEALED_GATE.length + SEALED_CHECK.length), unit: "models", label: "Each with its own product page" },
        { value: "3", unit: "types", label: "Globe, gate and check valves" },
        { value: "3", unit: "standards", label: "DIN, ANSI and JIS" },
        { value: "Double", unit: "seal", label: "Welded bellows plus packing backup" },
      ],
      finder: {
        kicker: "Valve finder", title: "Not sure which sealed valve?", lead: "Pick the job and we’ll show the type and the version to look at.", ask: "What does it need to do?", need: "You’ll need",
        jobs: [
          { label: "Throttle hazardous media", parts: "A bellows sealed globe valve, to DIN, ANSI or JIS.", picks: ["globe"] },
          { label: "High temperature or corrosive media", parts: "The DIN Extend globe valve: bellows in a protected space, titanium triple seal.", picks: ["globe"] },
          { label: "Viscous or caking media", parts: "The Y-type globe valve, with lower pressure loss.", picks: ["globe"] },
          { label: "Turn a pipe corner", parts: "The angle type globe valve, with no separate elbow.", picks: ["globe"] },
          { label: "On/off isolation, full bore", parts: "A bellows sealed gate valve, to DIN or ANSI.", picks: ["gate"] },
          { label: "Stop reverse flow", parts: "The DIN bellows sealed lift check valve.", picks: ["check"] },
        ],
      },
      types: { title: "Every sealed valve we supply", lead: "Three types. Each one opens its own page, with every model in its table." },
      how: {
        title: "A metal barrier around the stem",
        steps: [["A thin metal bellows", "is welded to the stem at one end and to the bonnet at the other."], ["It stretches and compresses", "as the valve opens and closes, so nothing escapes along the stem."], ["Packing above it", "gives a second seal, and keeps sealing until the valve can be serviced."]],
        drawing: <BellowsDrawing />,
      },
      quality: {
        kicker: "Selecting", title: "How to select a bellows sealed valve", lead: "Sizes, pressure ratings, body materials and certificates depend on the model, so we confirm them on the quote.",
        list: {
          title: "Send these with your enquiry",
          items: [
            { icon: PublicOutlinedIcon, title: "Standard and rating", text: "DIN (PN), ANSI (ASME class) or JIS (K rating), to match the line’s flanges" },
            { icon: WaterDropOutlinedIcon, title: "Media and temperature", text: "they decide the body, bellows and seal materials" },
            { icon: BuildOutlinedIcon, title: "Cycles and operation", text: "bellows life depends on the number of cycles" },
            { icon: VerifiedOutlinedIcon, title: "Size, ends and certificates", text: "confirmed for each model on the quote" },
          ],
        },
        panel: {
          title: "Models by type",
          figures: [{ value: String(SEALED_GLOBE.length), unit: "globe", label: "Throttling and regulating, DIN, ANSI and JIS" }, { value: String(SEALED_GATE.length), unit: "gate", label: "On/off isolation, DIN and ANSI" }, { value: String(SEALED_CHECK.length), unit: "lift check", label: "Non-return, DIN. The globe check is listed under globe valves" }],
          chipsTitle: "Go straight to a version",
          chips: ([["DIN Plus", "din-plus"], ["DIN Extend", "din-extend"], ["DIN Super", "din-super"], ["Y-type", "y-type"], ["Angle type", "angle-type"]] as const).map(([label, id]) => ({ label, href: G[id].href })),
        },
      },
      uses: { title: "Guides and related pages", links: [["Butterfly vs ball vs gate valve", "/news/butterfly-valve-vs-ball-valve-vs-gate-valve"], ["Industrial globe valves", "/valves/industrial-valves/globe-valve"], ["Industrial check valves", "/valves/industrial-valves/check-valves"], ["Process valves", "/valves/industrial-valves"]] },
      faq: { title: "Bellows sealed valve questions", items: [
      COMMON_FAQ.why,
      COMMON_FAQ.backup,
      { icon: CompareArrowsOutlinedIcon, q: "Bellows seal or gland packing?", a: "Gland packing seals the stem by compression and can leak as it wears, so it needs adjusting. A bellows seal is a welded metal barrier with the packing as a backup. Choose packing for general service and a bellows where stem leakage isn’t acceptable." },
      COMMON_FAQ.std,
      { icon: BuildOutlinedIcon, q: "What are the Plus, Extend and Super versions?", a: "All three are DIN globe valves. Plus has a conical disc and the bellows + packing double seal. Extend protects the bellows from the media and adds a titanium seal element for a triple seal. Super adds a double stem in wear and corrosion resistant materials." },
      COMMON_FAQ.cert,
      ] },
      cta: { title: "Need a bellows sealed valve?", text: "Send us the valve type, standard, size, rating, media and temperature, and we’ll match a model and quote it with the certificates you need." },
    }} />
  );
}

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
        A globe valve throttles and regulates flow, and a bellows seal keeps that stem leak-free however often it moves. The <strong>DIN Plus</strong>{" "}has a conical disc that clears impurities from the seat and the bellows + packing double seal. The <strong>DIN Extend</strong>{" "}houses the bellows in a protected space, away from the media’s pressure and temperature, and adds a titanium seal element for a triple seal. The <strong>DIN Super</strong>{" "}has a double stem in wear and corrosion resistant materials. ANSI and JIS versions suit ASME and Japanese specifications, the <strong>ANSI high pressure</strong>{" "}version has the bellows welded at both ends, the <strong>Y-type</strong>{" "}lowers flow resistance for viscous or caking media and the <strong>angle type</strong>{" "}replaces an elbow at a pipe corner.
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
        A gate valve isolates a line with a full bore when open, and is used fully open or fully closed rather than for throttling. In our <strong>bellows sealed gate valves</strong>{" "}the lower end of the metal bellows is automatically welded to the stem assembly and the upper end to the connecting plate, forming a complete metal barrier between the fluid and the atmosphere. Packing above the bellows gives a second seal. Choose the <strong>DIN</strong>{" "}version for EN / PN pipework and the <strong>ANSI</strong>{" "}version for ASME class lines.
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
        A <strong>lift check valve</strong>{" "}has a disc that lifts off its seat with forward flow and drops back when the flow stops or reverses. Our <strong>DIN bellows sealed lift check valve</strong>{" "}adds a metal bellows that seals the stem between the media and the atmosphere, for process, chemical, pharmaceutical and power plant lines where fugitive emissions must be controlled. The <strong>DIN bellows seal globe check valve</strong>{" "}combines a globe valve and a check valve in one body, with a conical disc and coated sand cast body.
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

export const SealedHubView = () => <SealedCategory />;
export const SealedGlobeView = () => <ValveTypePage c={GLOBE} models={`${SEALED_BASE}/globe-valves/products`} total={SEALED_GLOBE.length} specs={[["Models", String(SEALED_GLOBE.length)], ["Standards", "DIN · ANSI · JIS"], ["Stem seal", "Welded bellows + packing"], ["Duty", "Throttling & regulating"], ["Patterns", "Straight · Y-type · Angle"], ["Sizes", "Confirmed on quote"]]} />;
export const SealedGateView = () => <ValveTypePage c={GATE} models={`${SEALED_BASE}/gate-valves/products`} total={SEALED_GATE.length} specs={[["Models", String(SEALED_GATE.length)], ["Standards", "DIN · ANSI"], ["Stem seal", "Welded bellows + packing"], ["Duty", "On/off isolation"], ["Bore", "Full bore"], ["Sizes", "Confirmed on quote"]]} />;
export const SealedCheckView = () => <ValveTypePage c={CHECK} models={`${SEALED_BASE}/check-valves/products`} total={SEALED_CHECK.length} modelsLabel="View all models" specs={[["Standard", "DIN"], ["Types", "Lift check · Globe check"], ["Stem seal", "Welded bellows"], ["Duty", "Non-return"], ["Operation", "Self-acting"], ["Sizes", "Confirmed on quote"]]} />;
