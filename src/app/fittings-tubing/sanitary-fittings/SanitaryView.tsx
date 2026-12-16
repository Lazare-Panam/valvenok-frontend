"use client";

// Sanitary Fittings: category page under the Tubings & Fittings tab (shared CategoryPage layout, which
// was taken from this page). It helps the buyer pick one of the two categories (Tri-Clamp Clamps,
// Ferrules & End Caps); product details, lists and part codes live on those pages.

import * as React from "react";
import { Box } from "@mui/material";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import QrCode2OutlinedIcon from "@mui/icons-material/QrCode2Outlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import RuleRoundedIcon from "@mui/icons-material/RuleRounded";
import CleaningServicesOutlinedIcon from "@mui/icons-material/CleaningServicesOutlined";
import { T } from "@/src/app/Landing/modern/tokens";
import { UI } from "@/src/theme/brand";
import { useInView } from "@/src/app/Common/LightMotion";
import CategoryPage, { type Category, type CategoryPageConfig } from "@/src/app/_category/CategoryPage";
import { SAN_FERRULE_IMG, SAN_BRAND, SAN_BRAND_LOGO } from "./data";

const IMG = "https://pblol2.blob.core.windows.net/valvenok-images/brands/Adaptix";

const CATEGORIES: Category[] = [
  {
    key: "clamps",
    title: "Tri-Clamp Clamps",
    does: "Hold two ferrules together on a gasket",
    text: "Close a tri-clamp joint with a wing nut, or use the double-bolted clamp, tightened with a tool, for high operating pressures.",
    products: ["Single pin heavy-duty tri-clamp", "Double-bolted high-pressure clamp"],
    sub: ["2 products", "up to 50 bar"],
    tag: "up to 50 bar",
    img: `${IMG}/single-pin-clamp.jpg`,
    href: "/fittings-tubing/sanitary-fittings/tri-clamp-clamps",
  },
  {
    key: "ferrules",
    title: "Ferrules & End Caps",
    does: "Turn a tube end into a clamp connection, or close it off",
    text: "Weld-on ferrules for the tube ends, blind covers to close a port, and sight glass caps to see inside a line or vessel.",
    products: ["Tri-clamp ferrule", "Blind cover", "Sight glass end cap"],
    sub: ["3 products", "up to 25 bar"],
    tag: "up to 25 bar",
    img: SAN_FERRULE_IMG,
    cover: true,
    href: "/fittings-tubing/sanitary-fittings/ferrules-end-caps",
  },
];

const STATS = [
  { value: "5", unit: "products", label: "Clamps, ferrules and end caps" },
  { value: "DN 6–300", unit: "", label: "½″ to 12″, ISO 2852 / DIN 32676 / BS 4825" },
  { value: "304 / 316L", unit: "", label: "Also 316, 304L and duplex stainless" },
  { value: "3.1", unit: "cert", label: "EN 10204 material certificate with every delivery" },
];

// Finder: what the buyer needs to do → which parts, from which categories
const JOBS: CategoryPageConfig["finder"]["jobs"] = [
  { label: "Join two tubes", picks: ["ferrules", "clamps"], parts: "2 ferrules, 1 gasket and 1 single pin clamp per joint." },
  { label: "High-pressure joint", picks: ["ferrules", "clamps"], parts: "2 ferrules, 1 gasket and 1 double-bolted clamp, tightened with a tool." },
  { label: "Close off a port", picks: ["ferrules", "clamps"], parts: "A blind cover, a gasket and a clamp on the existing ferrule." },
  { label: "See inside a line or vessel", picks: ["ferrules", "clamps"], parts: "A sight glass end cap, a gasket and a clamp on the existing ferrule." },
];

const FAQS = [
  { q: "What is a tri-clamp connection?", a: "Two ferrules welded to the tube ends, a gasket between them, and a clamp that holds them together. It is quick to open and close, and leaves a nearly smooth bore with no dead spots or biofilms, so it cleans easily." },
  { q: "Which standards do these fittings match?", a: "DIN 32676, ISO 2852, ISO 1127, BS 4825 and ASME BPE, from DN 6 to DN 300 (½″ to 12″). Custom sizes on request." },
  { q: "Do they come with a material certificate?", a: "Yes. Every delivery comes with an EN 10204 3.1 material certificate, and each part is marked with size, heat number and material grade." },
  { q: "Are tri-clamp fittings suitable for CIP and SIP?", a: "Yes. Adaptix lists CIP / SIP among their applications. Ferrules and blind covers are rated for sterilising at 150 °C, and sight glass end caps work from −30 to 230 °C." },
];
/** One icon per question, in order */
const FAQ_ICONS = [LinkRoundedIcon, RuleRoundedIcon, VerifiedOutlinedIcon, CleaningServicesOutlinedIcon];

/* ── How a tri-clamp joint works: ferrules + gasket, clamp closes round them ── */
function JointDiagram() {
  const [ref, on] = useInView<HTMLDivElement>(0.3);
  const [closed, setClosed] = React.useState<boolean | null>(null); // null = auto-play
  const anim = closed === null && on;
  const state = closed ?? false;
  return (
    <Box ref={ref}>
      <Box
        component="svg"
        viewBox="0 0 420 260"
        role="img"
        aria-label="Two ferrules with a gasket between them; the clamp closes around the ferrule flanges and squeezes them onto the gasket"
        sx={{
          width: "100%",
          height: "auto",
          display: "block",
          // Labels: bigger on phones, where the drawing is shown small
          "& text": { fontSize: { xs: "19px", sm: "15px", md: "13px" } },
          "& text.sm": { fontSize: { xs: "16px", sm: "13px", md: "11px" } },
          "@keyframes tcL": { "0%,15%": { transform: "translateX(-26px)" }, "40%,80%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-26px)" } },
          "@keyframes tcR": { "0%,15%": { transform: "translateX(26px)" }, "40%,80%": { transform: "translateX(0)" }, "100%": { transform: "translateX(26px)" } },
          "@keyframes tcTop": { "0%,35%": { transform: "translateY(-46px)", opacity: 0 }, "50%,80%": { transform: "translateY(0)", opacity: 1 }, "95%,100%": { transform: "translateY(-46px)", opacity: 0 } },
          "@keyframes tcBot": { "0%,35%": { transform: "translateY(46px)", opacity: 0 }, "50%,80%": { transform: "translateY(0)", opacity: 1 }, "95%,100%": { transform: "translateY(46px)", opacity: 0 } },
          "@keyframes tcOk": { "0%,52%": { opacity: 0 }, "58%,80%": { opacity: 1 }, "88%,100%": { opacity: 0 } },
          "& .l, & .r, & .ct, & .cb, & .ok": { transition: "transform .6s ease, opacity .4s ease" },
          "& .l": anim ? { animation: "tcL 7s ease-in-out infinite" } : { transform: state ? "none" : "translateX(-26px)" },
          "& .r": anim ? { animation: "tcR 7s ease-in-out infinite" } : { transform: state ? "none" : "translateX(26px)" },
          "& .ct": anim ? { animation: "tcTop 7s ease-in-out infinite" } : { transform: state ? "none" : "translateY(-46px)", opacity: state ? 1 : 0 },
          "& .cb": anim ? { animation: "tcBot 7s ease-in-out infinite" } : { transform: state ? "none" : "translateY(46px)", opacity: state ? 1 : 0 },
          "& .ok": anim ? { animation: "tcOk 7s ease-in-out infinite" } : { opacity: state ? 1 : 0 },
        }}
      >
        <defs>
          <linearGradient id="tcSteel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F6F9FB" />
            <stop offset=".5" stopColor="#DCE3EA" />
            <stop offset="1" stopColor="#B7C3CF" />
          </linearGradient>
        </defs>
        {/* left: tube + ferrule (short sleeve welded on, flaring out to a flange) */}
        <g className="l">
          <rect x="20" y="106" width="120" height="48" fill="url(#tcSteel)" stroke="#8E9CAB" strokeWidth="2" />
          <path d="M140 104 H172 L194 84 H204 V176 H194 L172 156 H140 Z" fill="url(#tcSteel)" stroke="#5C6B7A" strokeWidth="2" />
          <rect x="20" y="118" width="184" height="24" fill="#fff" stroke="none" />
          <path d="M140 100 V112 M140 148 V160" stroke="#C08A2E" strokeWidth="3" />
          <text x="34" y="96" style={{ fontWeight: 700, fill: UI.muted, fontFamily: "inherit" }}>Tube</text>
          <text className="sm" x="100" y="186" style={{ fontWeight: 700, fill: "#A06F1E", fontFamily: "inherit" }}>weld</text>
          <text x="70" y="52" style={{ fontWeight: 800, fill: UI.ink, fontFamily: "inherit" }}>Ferrule</text>
          <path d="M120 58 L176 96" stroke="#8E9CAB" strokeDasharray="3 3" />
        </g>
        {/* right: tube + ferrule */}
        <g className="r">
          <rect x="280" y="106" width="120" height="48" fill="url(#tcSteel)" stroke="#8E9CAB" strokeWidth="2" />
          <path d="M280 104 H248 L226 84 H216 V176 H226 L248 156 H280 Z" fill="url(#tcSteel)" stroke="#5C6B7A" strokeWidth="2" />
          <rect x="216" y="118" width="184" height="24" fill="#fff" stroke="none" />
          <path d="M280 100 V112 M280 148 V160" stroke="#C08A2E" strokeWidth="3" />
        </g>
        <rect x="204" y="86" width="12" height="88" rx="3" fill="#2F3A45" />
        <rect x="204" y="118" width="12" height="24" fill="#fff" />
        <text x="290" y="216" style={{ fontWeight: 700, fill: UI.body, fontFamily: "inherit" }}>Gasket</text>
        <path d="M286 211 L218 168" stroke="#B9C4CE" strokeDasharray="3 3" />
        <g className="ct">
          <path d="M180 82 L194 64 H226 L240 82 V90 H232 L222 78 H198 L188 90 H180 Z" fill={UI.action} />
          <text x="250" y="70" style={{ fontWeight: 700, fill: UI.action, fontFamily: "inherit" }}>Clamp</text>
        </g>
        <g className="cb">
          <path d="M180 178 L194 196 H226 L240 178 V170 H232 L222 182 H198 L188 170 H180 Z" fill={UI.action} />
        </g>
        <g className="ok">
          <path d="M34 130 H386" stroke={T.green} strokeWidth="6" strokeLinecap="round" strokeDasharray="10 8" />
          <text x="24" y="246" style={{ fontWeight: 800, fill: UI.action, fontFamily: "inherit" }}>Sealed: smooth bore, no threads</text>
        </g>
      </Box>
      <Box role="group" aria-label="Show the joint" sx={{ mt: 1.5, display: "flex", justifyContent: "center", gap: 1 }}>
        {([["Apart", false], ["Clamped", true]] as const).map(([label, v]) => {
          const active = closed === v;
          return (
            <Box
              key={label}
              component="button"
              type="button"
              aria-pressed={active}
              onClick={() => setClosed(v)}
              sx={{ cursor: "pointer", fontFamily: "inherit", px: 2, py: 0.75, borderRadius: 999, fontSize: "0.85rem", fontWeight: 700, border: `1px solid ${active ? T.green : UI.border}`, bgcolor: active ? UI.tintStrong : "#fff", color: active ? UI.action : UI.body }}
            >
              {label}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

// Quality and finish: taken from the Adaptix datasheets (same for every product)
const WITH_ORDER = [
  { icon: VerifiedOutlinedIcon, title: "EN 10204 3.1 certificate", text: "with every delivery" },
  { icon: QrCode2OutlinedIcon, title: "Marked on every part", text: "maker, size, heat number and material grade" },
  { icon: ScienceOutlinedIcon, title: "Test reports available", text: "mechanical, chemical, NDT, IGC and PMI" },
  { icon: ShieldOutlinedIcon, title: "180-day warranty", text: "packed on pallets, in cases or cartons" },
];
const FIGURES = [
  { value: "Ra < 0.4", unit: "µm", label: "Inside surface of ferrules and caps (< 0.8 µm outside)" },
  { value: "H3 / H4", unit: "", label: "Hygienic class to DIN 11866" },
  { value: "5", unit: "grades", label: "316L, 316, 304, 304L or duplex" },
];
const FINISHES = ["Mechanically polished", "Electropolished", "Mirror polished"];

const FOOD_APP = "/applications/food-dairy-pharma";
// Each use opens the industry page that covers it
const USES: [string, string][] = [
  ["Dairy and food processing", FOOD_APP], ["Chemical processing", "/applications/chemical"], ["Pharma and WFI transfer", FOOD_APP],
  ["CIP / SIP cleaning loops", FOOD_APP], ["Filtration", FOOD_APP], ["Sampling points", FOOD_APP],
  ["Fermentation and cell culture", FOOD_APP], ["Filling lines", FOOD_APP], ["Vessels and process tubing", FOOD_APP],
];

export default function SanitaryView() {
  return (
    <CategoryPage config={{
      h1: ["Sanitary", "fittings"],
      lead: "Polished stainless-steel tri-clamp clamps, ferrules and end caps for dairy, food, pharma and biotech lines. A tri-clamp joint is quick to open and close, and leaves a nearly smooth bore with no dead spots, so it cleans easily.",
      brands: [{ name: SAN_BRAND, logo: SAN_BRAND_LOGO }], cats: CATEGORIES, stats: STATS,
      finder: { kicker: "Fitting finder", title: "Not sure which parts?", lead: "Pick what you need to do and we’ll show which parts make up the joint.", ask: "What do you need to do?", need: "You’ll need", jobs: JOBS },
      types: { title: "Every sanitary fitting we supply", lead: `Two categories from ${SAN_BRAND}, all in polished stainless steel with a 3.1 certificate.` },
      how: {
        title: "Three parts make one joint",
        steps: [["Ferrules", "are welded to the two tube ends."], ["A gasket", "sits between the two ferrule faces."], ["The clamp", "closes round both flanges and squeezes them onto the gasket."]],
        drawing: <JointDiagram />,
      },
      quality: {
        kicker: "Quality & finish", title: "The same standard on every part",
        lead: "Every clamp, ferrule and cap comes with the same paperwork and marking. The parts that touch the product share the same hygienic finish.",
        list: { title: "With every order", items: WITH_ORDER },
        panel: { title: "Finish & hygiene", figures: FIGURES, chipsTitle: "Surface finishes", chips: FINISHES },
      },
      uses: { title: "Where they’re used", links: USES },
      faq: { title: "Sanitary fitting questions", items: FAQS.map((f, i) => ({ ...f, icon: FAQ_ICONS[i % FAQ_ICONS.length] })) },
      cta: { title: "Need sanitary fittings?", text: "Send us the tube size, material, finish and quantities, and we’ll quote with the 3.1 certificate included." },
    }} />
  );
}
