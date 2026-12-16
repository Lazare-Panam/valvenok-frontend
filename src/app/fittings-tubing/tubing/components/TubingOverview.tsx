"use client";

// Tubings (menu: Tubings & Fittings › Tubings): category page in the shared CategoryPage layout.
// Standard and high pressure tubing, tooling and supports each have their own type page; the table of
// every tube is at /fittings-tubing/tubing/products. Counts and ratings come from the tube data.
import * as React from "react";
import { Box } from "@mui/material";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SquareFootOutlinedIcon from "@mui/icons-material/SquareFootOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import { T } from "@/src/app/Landing/modern/tokens";
import { UI } from "@/src/theme/brand";
import { useInView } from "@/src/app/Common/LightMotion";
import { BRAND_LOGO } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { HIFLUX_TUBE_LINES } from "@/src/app/hydrogen-cryogenic/tube/tubeData";
import { psiRange } from "@/src/app/_type/derive";
import CategoryPage, { type Category } from "@/src/app/_category/CategoryPage";
import { TUBE_SUPPORTS_DATA, TUBING_DATA } from "./data";

const BASE = "/fittings-tubing/tubing/products";
const TOTAL = TUBING_DATA.length;
const fmt = (n: number) => n.toLocaleString("en-GB");
const byType = (type: string) => TUBING_DATA.filter((t) => t.productType === type);
const maxPsi = (list: typeof TUBING_DATA) => Math.max(...list.map((t) => t.workingPressurePsi));
const minPsi = (list: typeof TUBING_DATA) => Math.min(...list.map((t) => t.workingPressurePsi));
const STD = byType("Standard Tubing");
const HPT = byType("High Pressure Tubing");
const MATERIALS = Array.from(new Set(TUBING_DATA.map((t) => t.material)));
const countMat = (m: string) => TUBING_DATA.filter((t) => t.material === m).length;
const unit = (u: string) => TUBING_DATA.filter((t) => t.unit === u).length;
const range = (list: typeof TUBING_DATA) => psiRange(list.map((t) => t.workingPressurePsi)) ?? "";

const PANAM = { name: "Panam", logo: BRAND_LOGO.Panam, scale: 1.6 }, HIFLUX = { name: "Hiflux", logo: BRAND_LOGO.Hiflux };
const CATS: Category[] = [
  {
    key: "standard", title: "Standard Tubing", does: "Seamless tube for instrument and process lines",
    text: `Panam seamless tubing in all ${MATERIALS.length - 1} Panam materials, imperial 1/16" to 2" and metric 3 to 12 mm.`,
    products: ["SS 316", "Duplex & super duplex", "Nickel alloys", "6Mo", "Copper"], sub: [`${fmt(STD.length)} tubes`, "Panam"], tag: range(STD),
    img: "https://pblol2.blob.core.windows.net/panam-images/products/tubing/tubing-1.jpg", href: "/fittings-tubing/tubing/standard", brands: [PANAM],
  },
  {
    key: "high", title: "High Pressure Tubing", does: "Thick-walled tube for high pressure lines",
    text: "Panam high pressure tubing in small sizes, plus Hiflux STS 316 tubing for cone & thread systems.",
    products: ["Hiflux STS 316", "12 Panam materials"], sub: [`${fmt(HPT.length)} tubes`, "Panam, Hiflux"], tag: range(HPT),
    img: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/tubing-2.webp", href: "/high-pressure/tubing/high-pressure-tubing", brands: [PANAM, HIFLUX],
  },
  {
    key: "tooling", title: "Tubing & Tooling", does: "Tube, ready-made nipples and the tools to make the ends",
    text: "Everything to make up a cone & thread line: Hiflux tube, ready-made nipples, and the tools to cone and thread tube on site.",
    products: ["High pressure tube", "Coned & threaded nipples", "Coning & threading tools"], sub: [`${HIFLUX_TUBE_LINES.length} product lines`, "Hiflux"], tag: "Tools for 1/4\" to 9/16\" tube",
    img: HIFLUX_TUBE_LINES.find((l) => l.type === "Tooling Set")?.image ?? HIFLUX_TUBE_LINES[0].image, href: "/hydrogen-cryogenic/tube", brands: [HIFLUX],
  },
  {
    key: "supports", title: "Tube Supports", does: "Clamps that hold the tube to the frame",
    text: "Clamps that hold high pressure tube to the frame, so its own weight and pump vibration do not work on the joints.",
    products: ["1 line", "2 lines", "3 lines"], sub: [`${TUBE_SUPPORTS_DATA.length} models`, "Hiflux"], tag: "STS 316",
    img: TUBE_SUPPORTS_DATA[0].imageUrl, href: "/high-pressure/tubing/tube-supports", brands: [HIFLUX],
  },
];

const FAQ = [
  { q: "Which material do I need?", a: "Match the tube to your fittings and your media. SS 316 suits most instrument lines. Duplex, super duplex, 6Mo and the nickel alloys are chosen for more demanding, corrosive media. If you're not sure, send us your media and conditions." },
  { q: "Standard or high pressure tubing?", a: `Standard tubing covers ${fmt(minPsi(STD))} to ${fmt(maxPsi(STD))} psi depending on size and wall. High pressure tubing goes up to ${fmt(maxPsi(HPT))} psi and is used with cone & thread high pressure fittings.` },
  { q: "How is a tube size written?", a: "As outer diameter × wall thickness, for example 1/4\" × 0.035\". Imperial tubes are sized in inches and metric tubes in millimetres; use the same system as your fittings. For the same outer diameter, a thicker wall gives a higher working pressure." },
  { q: "Do you supply certificates?", a: "Yes. Ask for the material or test certificate you need when you request a quote. Lengths, price and lead time are confirmed on your quote." },
];
const FAQ_ICONS = [ScienceOutlinedIcon, SpeedOutlinedIcon, StraightenOutlinedIcon, VerifiedOutlinedIcon];

/* ── Animated cut-away: a tube end showing OD, wall and the pressure it holds ── */
function TubeCutaway() {
  const [ref, on] = useInView<HTMLDivElement>(0.3);
  return (
    <Box ref={ref}>
      <Box
        component="svg"
        viewBox="0 0 420 340"
        role="img"
        aria-label="Cut-away of a seamless tube: the outer diameter and wall thickness set the working pressure the tube can hold"
        sx={{
          width: "100%",
          height: "auto",
          display: "block",
          "@keyframes tbPulse": { "0%,100%": { transform: "scale(0.82)", opacity: 0.25 }, "50%": { transform: "scale(1)", opacity: 0.9 } },
          "@keyframes tbFlow": { from: { strokeDashoffset: 36 }, to: { strokeDashoffset: 0 } },
          "& .press": { transformOrigin: "150px 170px", transformBox: "view-box", animation: on ? "tbPulse 2.4s ease-in-out infinite" : "none" },
          "& .flow": { animation: on ? "tbFlow 1.2s linear infinite" : "none" },
        }}
      >
        <defs>
          <linearGradient id="tbSteel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F4F7FA" />
            <stop offset=".45" stopColor={UI.white} />
            <stop offset="1" stopColor="#BFCBD7" />
          </linearGradient>
          <radialGradient id="tbRing" cx=".5" cy=".5" r=".5">
            <stop offset=".72" stopColor="#D6DFE8" />
            <stop offset="1" stopColor="#9AA9B8" />
          </radialGradient>
        </defs>

        {/* tube body running off to the right */}
        <path d="M150 100 H390 A20 70 0 0 1 390 240 H150 Z" fill="url(#tbSteel)" stroke="#8E9CAB" strokeWidth="2" />
        <path d="M150 128 H390" stroke="#E3EAF1" strokeWidth="2" />
        {/* flow along the bore */}
        <path className="flow" d="M200 170 H380" fill="none" stroke={T.green} strokeWidth="5" strokeLinecap="round" strokeDasharray="10 8" />

        {/* tube end: outer ring = wall, inner = bore */}
        <ellipse cx="150" cy="170" rx="50" ry="70" fill="url(#tbRing)" stroke="#7C8B9A" strokeWidth="2" />
        <ellipse cx="150" cy="170" rx="36" ry="52" fill="#fff" stroke="#7C8B9A" strokeWidth="1.5" />
        {/* pressure pushing on the wall */}
        <g className="press">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const r = (a * Math.PI) / 180;
            const x1 = 150 + Math.cos(r) * 14, y1 = 170 + Math.sin(r) * 20;
            const x2 = 150 + Math.cos(r) * 30, y2 = 170 + Math.sin(r) * 44;
            return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={T.green} strokeWidth="3" strokeLinecap="round" />;
          })}
        </g>

        {/* OD dimension */}
        <path d="M70 100 V240" stroke={UI.action} strokeWidth="2" />
        <path d="M64 100 H150 M64 240 H150" stroke="#B9C4CE" strokeDasharray="3 3" />
        <path d="M70 100 l-5 9 h10 z M70 240 l-5 -9 h10 z" fill={UI.action} />
        <text x="22" y="174" style={{ fontSize: 14, fontWeight: 800, fill: UI.action, fontFamily: "inherit" }}>OD</text>

        {/* wall callout */}
        <path d="M150 104 V118" stroke="#C2413B" strokeWidth="3" />
        <path d="M156 111 L230 62" stroke="#B9C4CE" strokeDasharray="3 3" />
        <text x="234" y="60" style={{ fontSize: 13, fontWeight: 800, fill: "#C2413B", fontFamily: "inherit" }}>Wall thickness</text>

        {/* labels */}
        <text x="262" y="274" style={{ fontSize: 13, fontWeight: 700, fill: UI.body, fontFamily: "inherit" }}>Seamless tube</text>
        <text x="110" y="300" style={{ fontSize: 13, fontWeight: 700, fill: UI.body, fontFamily: "inherit" }}>Pressure on the wall</text>
        <path d="M150 288 V250" stroke="#B9C4CE" strokeDasharray="3 3" />
      </Box>
      <Box sx={{ mt: 1.5, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 2, fontSize: "0.8rem", fontWeight: 600, color: UI.body }}>
        <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
          <Box component="span" sx={{ width: 18, height: 4, borderRadius: 2, bgcolor: UI.action }} /> Size = OD × wall
        </Box>
        <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
          <Box component="span" sx={{ width: 18, height: 4, borderRadius: 2, bgcolor: "#C2413B" }} /> Thicker wall, higher pressure
        </Box>
      </Box>
    </Box>
  );
}

export default function TubingOverview() {
  return (
    <CategoryPage config={{
      h1: ["Seamless", "tubing"],
      lead: `Seamless instrumentation tubing from Panam and Hiflux in ${MATERIALS.length} materials, from SS 316 to duplex, Inconel and Hastelloy. ${fmt(TOTAL)} sizes in imperial and metric, in standard and high pressure ratings, with the tooling and supports to fit it.`,
      brands: [PANAM, HIFLUX], cats: CATS,
      stats: [
        { value: fmt(TOTAL), unit: "tubes", label: "Seamless, standard and high pressure" },
        { value: String(MATERIALS.length), unit: "materials", label: "SS 316, duplex, 6Mo, nickel alloys and copper" },
        { value: "1/16″–2″", unit: "OD", label: "Imperial sizes; metric from 3 to 12 mm" },
        { value: fmt(maxPsi(TUBING_DATA)), unit: "psi", label: "Highest rating, high pressure tubing" },
      ],
      finder: {
        kicker: "Tubing finder", title: "Not sure which tubing?", lead: "Pick what you need to do and we’ll show which tube or tool to look at.", ask: "What do you need to do?", need: "You’ll need",
        jobs: [
          { label: "Run an instrument line", parts: "SS 316 tube in the same size system as your fittings, imperial or metric.", picks: ["standard"] },
          { label: "Carry corrosive media", parts: "Duplex, super duplex, 6Mo or a nickel alloy tube, matched to the media.", picks: ["standard"] },
          { label: "Run a high pressure line", parts: "High pressure tube in the same pressure class as your cone & thread fittings.", picks: ["high", "tooling"] },
          { label: "Make tube ends on site", parts: "A coning tool, then a threading tool with the die and guide bushing for the tube size.", picks: ["tooling"] },
          { label: "Stop a tube run from moving", parts: "A support for the tube size, holding one, two or three lines.", picks: ["supports"] },
        ],
      },
      types: { title: "All the tubing we supply", lead: "Four categories from Panam and Hiflux. Each one opens its own page, with every model in its table." },
      how: {
        kicker: "How it is sized", title: "Two numbers set the rating",
        steps: [["Outer diameter", "is matched to your fittings."], ["Wall thickness", "sets the working pressure: for the same outer diameter, a thicker wall holds more."], ["The size", "is written as OD × wall, for example 1/4\" × 0.035\"."]],
        drawing: <TubeCutaway />,
      },
      quality: {
        kicker: "Materials & sizes", title: "Pick a material or a size system",
        lead: `${MATERIALS.length} materials in imperial and metric sizes. Tap one to see every tube in it.`,
        list: {
          title: "Before you order",
          items: [
            { icon: StraightenOutlinedIcon, title: `Imperial, ${fmt(unit("imperial"))} tubes`, text: "1/16\" to 2\" OD, walls in inches", href: `${BASE}?unit=imperial` },
            { icon: SquareFootOutlinedIcon, title: `Metric, ${fmt(unit("metric"))} tubes`, text: "3 to 12 mm OD, walls in millimetres", href: `${BASE}?unit=metric` },
            { icon: CompareArrowsOutlinedIcon, title: "Don’t mix the two", text: "1/4\" and 6 mm are close, but don’t seal in each other’s fittings" },
            { icon: VerifiedOutlinedIcon, title: "Certificates", text: "ask for the one you need with your quote" },
          ],
        },
        panel: {
          title: "Material families",
          figures: [
            { value: "3", unit: "stainless", label: "SS 316, 6Mo super austenitic and Hiflux STS 316 for high pressure" },
            { value: "5", unit: "duplex", label: "UNS S31803 and S32205; S32550, S32750 and S32760 super duplex" },
            { value: "4", unit: "nickel", label: "Monel, Inconel 625 and 825, and Hastelloy" },
          ],
          chipsTitle: "Every material", chips: MATERIALS.map((m) => ({ label: m, href: `${BASE}?material=${encodeURIComponent(m)}`, count: countMat(m) })),
        },
      },
      uses: { title: "Goes with this tubing", links: [["Tube fittings", "/fittings-tubing/instrumentation-fittings/tube-fittings"], ["High pressure fittings", "/high-pressure/fittings"], ["Cone & threaded nipples", "/high-pressure/cone-threaded-nipples"], ["Hydrogen tubing", "/high-pressure/tubing"], ["Panam Valves website", "https://www.panamvalve.com/"], ["Hiflux UK website", "https://www.hiflux.uk.com/"]] },
      faq: { title: "Tubing questions", items: FAQ.map((f, i) => ({ ...f, icon: FAQ_ICONS[i % FAQ_ICONS.length] })) },
      cta: { title: "Know the size you need?", text: `Search all ${fmt(TOTAL)} tubes by material, outer diameter and wall, or send us your media and pressure and we’ll pick the tube.`, second: { label: "Search models", href: BASE } },
    }} />
  );
}
