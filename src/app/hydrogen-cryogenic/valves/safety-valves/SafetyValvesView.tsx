"use client";

// Hiflux high pressure safety valves and rupture discs: type page (shared TypePage design, the Needle
// Valves layout). Models table at ./products, a page per model at ./products/<slug>. Figures come from
// ./items. Materials and hydrogen suitability are not confirmed per model, so the copy does not claim
// them; gas relief valves carry KC certification only (UK conformity on request).
import { Box } from "@mui/material";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import GavelOutlinedIcon from "@mui/icons-material/GavelOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import TypePage from "@/src/app/_type/TypePage";
import { DataTable, Section } from "@/src/components/ui";
import { UI } from "@/src/theme/brand";
import { RAW, bar, n, SAFETY_PRODUCTS } from "./items";

const PAGE = "https://www.valvenok.com/hydrogen-cryogenic/valves/safety-valves";
const IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux";

const COMPARE = [
  ["After it operates", "Reseats; the system keeps running", "Must be replaced; the system is fully vented"],
  ["Leakage before operating", "Small seat leakage possible near set pressure", "None until it bursts"],
  ["Best for", "Repeated or routine overpressure events", "Rare events, very high pressures, or as a back-up to a relief valve"],
  ["Maintenance", "Periodic testing and resetting", "Replace at intervals or after bursting"],
];

const QUOTE = [
  "Set pressure (relief valve) or burst pressure (rupture disc), in bar or psi",
  "For a rupture disc: the burst tolerance you need and the temperature it applies at",
  "Media: name the liquid or gas",
  "Connection: cone and thread (UNF) size, e.g. 1/4\" or 9/16\" HP tube",
  "Operating pressure and temperature",
  "Required flow or system volume, if known",
  "Design code: UKCA (PE(S)R 2016) or CE (PED), ASME",
  "Certificates you need with delivery",
];

const FAQ = [
  { icon: CompareArrowsOutlinedIcon, q: "What is the difference between a rupture disc and a safety valve?", a: "A safety or relief valve opens at its set pressure and reseats when pressure drops. A rupture disc bursts at its specified pressure and must be replaced. Discs are leak-tight until they burst and suit very high pressures; valves suit systems that need to keep running after an overpressure event." },
  { icon: LayersOutlinedIcon, q: "Can a relief valve and a rupture disc be used together?", a: "Yes. A disc can be fitted upstream of a relief valve to protect it from corrosive or sticky media, or used as a back-up device. ISO 4126-3 covers safety valve and bursting disc combinations: check the combination against it and your design code." },
  { icon: GavelOutlinedIcon, q: "What conformity do I need to use these in the UK?", a: "In Great Britain, safety accessories come under the Pressure Equipment (Safety) Regulations 2016 (UKCA); in the EU, the Pressure Equipment Directive (CE). Safety accessories are normally category IV. The Hiflux gas relief valves are supplied with Korean KC certification; ask us for the UK or EU conformity of the model you need before you order." },
  { icon: ScienceOutlinedIcon, q: "Are these relief valves rated for hydrogen?", a: "We do not list any of these models as rated for hydrogen. If your media is hydrogen, send us the pressure, temperature and materials you need and we will ask Hiflux whether a model is suitable before we quote." },
  { icon: TuneOutlinedIcon, q: "Can you supply relief valves set to a specific pressure?", a: "Yes. Factory-set relief valves are set to the pressure you specify within the valve's range, from 207 to 4,137 bar (3,000 to 60,000 psi). Field-adjustable models can be reset on site within their range." },
];

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE}#webpage`,
      url: PAGE,
      name: "High Pressure Safety Valves: How to Choose | Valvenok",
      inLanguage: "en-GB",
      // The model list (with its Product ItemList) is the child page
      relatedLink: `https://www.valvenok.com${SAFETY_PRODUCTS}`,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.valvenok.com" },
        { "@type": "ListItem", position: 2, name: "Hydrogen & High Pressure", item: "https://www.valvenok.com/hydrogen-cryogenic" },
        { "@type": "ListItem", position: 3, name: "High Pressure Safety Valves", item: PAGE },
      ],
    },
  ],
};

const GUIDE = [
  {
    icon: WaterDropOutlinedIcon,
    title: "Liquid or gas service?",
    text: "Liquid relief valves only need to pass a small volume to drop the pressure, so proportional, field-adjustable and factory-set valves suit water, oil and hydraulic lines. Compressed gas stores far more energy and must be vented fast, so choose a valve specified for gas service and pipe the outlet to a safe place. Rupture discs work on both.",
  },
  {
    icon: SpeedOutlinedIcon,
    title: "How to pick a set pressure",
    text: "Set the device at or below the maximum allowable pressure of the weakest part it protects. Keep the normal operating pressure well below it, so the valve does not simmer or the disc fatigue: the manufacturer states the margin each device needs. A rupture disc is ordered to a burst pressure with a tolerance at a stated temperature, because burst pressure changes with temperature.",
  },
  {
    icon: VerifiedOutlinedIcon,
    title: "Design code and conformity",
    text: "Tell us the code you design to: UKCA under PE(S)R 2016, CE under the PED, or ASME. Safety accessories are normally category IV. Using a disc upstream of a relief valve? ISO 4126-3 covers safety valve and bursting disc combinations. We confirm the conformity and certificates per model before you order.",
  },
];

const TOP = Math.max(...RAW.map((i) => i.hi));
// One row per type: figures worked out from the model list
const TYPES = [
  { type: "Relief valve", id: "relief-valves", title: "Relief valves", text: "Proportional, field-adjustable and factory-set, for water and liquid service.", img: "relief-valve.png", tags: ["Proportional", "Field adjustable", "Factory set"] },
  { type: "Gas relief valve", id: "gas-relief-valves", title: "Gas relief valves", text: "Proportional relief valves for gas service. KC certification; UK conformity on request.", img: "relief-valve.png", tags: ["Proportional", "KC certified"] },
  { type: "Rupture disc", id: "rupture-discs", title: "Rupture discs", text: "Non-reclosing discs in low, medium and high pressure classes; burst pressure specified per order.", img: "rupture-disc.png", tags: ["Low", "Medium", "High pressure"] },
  { type: "Safety head", id: "safety-heads", title: "Safety heads", text: "Hold the rupture disc in the line, one for each pressure class.", img: "safety-head.png", tags: ["Low", "Medium", "High pressure"] },
].map((g) => {
  const rows = RAW.filter((i) => i.type === g.type);
  const lo = Math.min(...rows.map((i) => i.lo ?? i.hi)), hi = Math.max(...rows.map((i) => i.hi));
  const rated = rows.every((i) => !i.lo); // discs and heads: one rating per class
  return {
    key: g.id, name: g.title, brand: "Hiflux", count: rows.length, note: g.text, img: `${IMG}/${g.img}`, href: `${SAFETY_PRODUCTS}#${g.id}`, tags: g.tags, side: "Cone & thread", bar: hi / TOP,
    figure: rated ? `Up to ${bar(hi)} bar (${n(hi)} psi)` : `${bar(lo)}–${bar(hi)} bar (${n(lo)}–${n(hi)} psi)`,
  };
});
const at = (id: string) => `${SAFETY_PRODUCTS}#${id}`;

export default function SafetyValvesView() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <TypePage config={{
        kicker: "Hydrogen valves", h1: ["High pressure safety valves", "and rupture discs"],
        lead: "Overpressure protection for systems from 69 to 4,137 bar (1,000 to 60,000 psi). Hiflux relief valves open at a set pressure and close again; rupture discs burst once and vent the system completely.",
        specs: [["Models", String(RAW.length)], ["Pressure", "69–4,137 bar (1,000–60,000 psi)"], ["Types", "Relief valves · Discs · Heads"], ["Connection", "Cone & thread (UNF)"], ["Service", "Liquid · Gas"], ["Factory set", "From 207 bar (3,000 psi)"]],
        models: SAFETY_PRODUCTS, total: RAW.length, brands: ["Hiflux"],
        visual: { draw: "relief", title: "How a relief valve works" },
        series: { title: "Pick a type of protection", lead: "Four types, all with cone and thread (UNF) high pressure connections. Each one opens its models in the product table.", items: TYPES },
        which: {
          title: "Which one for which job",
          rows: [
            { job: "Protect a water or liquid line and keep it running", pick: "Relief valve: opens, then reseats", href: at("relief-valves") },
            { job: "Reset the pressure on site", pick: "Field-adjustable relief valve", href: at("relief-valves") },
            { job: "Protect a gas line", pick: "Proportional gas relief valve", href: at("gas-relief-valves") },
            { job: "Vent a very high pressure system completely, or back up a relief valve", pick: "Rupture disc", href: at("rupture-discs") },
            { job: "Hold a rupture disc in the line", pick: "Safety head of the same pressure class", href: at("safety-heads") },
            { job: "Instrument lines up to 1,034 bar (15,000 psi)", pick: "Panam RVL, RVH and PRVH relief valves", href: "/valves/instrumentation-valves/relief-valves" },
          ],
        },
        about: {
          title: "Two ways to protect a high pressure system",
          paras: [
            "Hiflux high pressure relief valves are spring-loaded. When system pressure reaches the set point the valve lifts and vents, then reseats once pressure falls back. They protect pumps, intensifiers, test benches and gas lines from pressure spikes and regulator failures.",
            "A rupture disc (also called a bursting disc) is a thin, non-reclosing membrane that bursts at its specified pressure and vents the system completely. It is ordered to a burst pressure, with a tolerance, at a stated temperature, and held in a safety head that screws into the system. It has no moving parts and does not leak before it bursts, so it is used as the primary relief device on very high-pressure systems or as a back-up to a relief valve. Once burst, the disc must be replaced.",
          ],
        },
        points: { kicker: "Choosing", title: "Three questions before you choose", items: GUIDE },
        faq: { title: "High pressure safety valve questions", items: FAQ },
        guides: [{ label: "Safety valve vs relief valve", href: "/news/safety-valve-vs-relief-valve" }, { label: "All safety & relief valves", href: "/valves/safety-relief-valves" }, { label: "High pressure fittings & tubing", href: "/hydrogen-cryogenic/fittings" }],
        cta: { title: "Know your set pressure?", text: "Send the set or burst pressure, the media and the connection, and we’ll confirm the Hiflux model and its certificates with the quote." },
      }}>
        <Section id="compare" bg="surface" eyebrow="Compare" title="Relief Valve or Rupture Disc?">
          <DataTable caption="Relief valve and rupture disc compared" minWidth={620}
            columns={[{ key: "k", label: "", width: "24%" }, { key: "a", label: "Relief valve" }, { key: "b", label: "Rupture disc" }]}
            rows={COMPARE.map(([k, a, b]) => ({ id: k, k: <strong>{k}</strong>, a, b }))} />
        </Section>
        <Section id="quote" eyebrow="Before you ask" title="What We Need for a Quote">
          <Box component="ol" sx={{ m: 0, p: 0, listStyle: "none", display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 1.25 }}>
            {QUOTE.map((q, i) => (
              <Box component="li" key={q} sx={{ display: "flex", gap: 1.5, alignItems: "center", p: 1.5, borderRadius: "14px", bgcolor: UI.white, border: `1px solid ${UI.border}`, color: UI.body }}>
                <Box sx={{ flexShrink: 0, width: 30, height: 30, borderRadius: "50%", bgcolor: UI.tint, color: UI.action, fontWeight: 800, display: "grid", placeItems: "center", fontSize: "0.85rem" }}>{i + 1}</Box>
                <span>{q}</span>
              </Box>
            ))}
          </Box>
        </Section>
      </TypePage>
    </>
  );
}
