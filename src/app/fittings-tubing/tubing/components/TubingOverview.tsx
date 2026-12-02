"use client";

// Tubings overview (menu: Tubings & Fittings › Tubings), in the same style as the
// needle and ball valve type pages: split hero with an animated tube cut-away,
// standard vs high pressure, a material picker, how sizes are read, FAQ and CTA.
// "View all models" opens the table at /fittings-tubing/tubing/products.

import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { MotionRoot, Words, Reveal, gradientText, L, useInView } from "@/src/app/Common/LightMotion";
import { groupSite } from "@/src/app/Common/group";
import { wrap, Kicker, H2, Lead, pillBtn } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { TUBING_DATA } from "./data";

const BASE = "/fittings-tubing/tubing/products";
const TOTAL = TUBING_DATA.length;
const fmt = (n: number) => n.toLocaleString("en-GB");
const byType = (type: string) => TUBING_DATA.filter((t) => t.productType === type);
const maxPsi = (list: typeof TUBING_DATA) => Math.max(...list.map((t) => t.workingPressurePsi));
const minPsi = (list: typeof TUBING_DATA) => Math.min(...list.map((t) => t.workingPressurePsi));
const STD = byType("Standard Tubing");
const HPT = byType("High Pressure Tubing");
const MATERIALS = Array.from(new Set(TUBING_DATA.map((t) => t.material)));
const IMG_STD = "https://pblol2.blob.core.windows.net/panam-images/products/tubing/tubing-1.jpg";
const IMG_HP = "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/tubing-2.webp";

const SPECS = [
  ["Tubes", fmt(TOTAL)],
  ["Materials", `${MATERIALS.length}`],
  ["Construction", "Seamless"],
  ["Imperial OD", '1/16" to 2"'],
  ["Metric OD", "3 to 12 mm"],
  ["Pressure", `Up to ${fmt(maxPsi(TUBING_DATA))} psi`],
];

// Material families, as the materials are named in the data
const FAMILIES: { name: string; note: string; tint: string; items: string[] }[] = [
  { name: "Stainless steel", note: "SS 316 for general instrument lines; 6Mo super austenitic; Hiflux STS 316 for high pressure.", tint: "#EAF4FF", items: ["SS 316 Stainless Steel", "6Mo", "STS 316"] },
  { name: "Duplex & super duplex", note: "UNS S31803 and S32205 duplex; S32550, S32750 and S32760 super duplex.", tint: "#EEF9EA", items: ["Duplex 31803", "Duplex 32205", "Duplex 32550", "Duplex 32750", "Duplex 32760"] },
  { name: "Nickel alloys", note: "Monel, Inconel 625 and 825, and Hastelloy.", tint: "#F3EEFF", items: ["Monel Alloy", "Inconel 625", "Inconel 825", "Hastelloy Alloy"] },
  { name: "Copper", note: "Copper tubing in the same imperial and metric sizes.", tint: "#FFF7DD", items: ["Copper"] },
];
const countMat = (m: string) => TUBING_DATA.filter((t) => t.material === m).length;

const FAQ = [
  { q: "Which material do I need?", a: "Match the tube to your fittings and your media. SS 316 suits most instrument lines. Duplex, super duplex, 6Mo and the nickel alloys are chosen for more demanding, corrosive media. If you're not sure, send us your media and conditions." },
  { q: "Standard or high pressure tubing?", a: `Standard tubing covers ${fmt(minPsi(STD))} to ${fmt(maxPsi(STD))} psi depending on size and wall. High pressure tubing goes up to ${fmt(maxPsi(HPT))} psi and is used with cone & thread high pressure fittings.` },
  { q: "How is a tube size written?", a: "As outer diameter × wall thickness, for example 1/4\" × 0.035\". Imperial tubes are sized in inches and metric tubes in millimetres; use the same system as your fittings. For the same outer diameter, a thicker wall gives a higher working pressure." },
  { q: "Do you supply certificates?", a: "Yes. Ask for the material or test certificate you need when you request a quote. Lengths, price and lead time are confirmed on your quote." },
];
const FAQ_ICONS = [ScienceOutlinedIcon, SpeedOutlinedIcon, StraightenOutlinedIcon, VerifiedOutlinedIcon];

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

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
            <stop offset=".45" stopColor="#FFFFFF" />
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
        <path d="M70 100 V240" stroke={T.greenDark} strokeWidth="2" />
        <path d="M64 100 H150 M64 240 H150" stroke="#B9C4CE" strokeDasharray="3 3" />
        <path d="M70 100 l-5 9 h10 z M70 240 l-5 -9 h10 z" fill={T.greenDark} />
        <text x="22" y="174" style={{ fontSize: 14, fontWeight: 800, fill: T.greenDark, fontFamily: "inherit" }}>OD</text>

        {/* wall callout */}
        <path d="M150 104 V118" stroke="#C2413B" strokeWidth="3" />
        <path d="M156 111 L230 62" stroke="#B9C4CE" strokeDasharray="3 3" />
        <text x="234" y="60" style={{ fontSize: 13, fontWeight: 800, fill: "#C2413B", fontFamily: "inherit" }}>Wall thickness</text>

        {/* labels */}
        <text x="262" y="274" style={{ fontSize: 13, fontWeight: 700, fill: T.body, fontFamily: "inherit" }}>Seamless tube</text>
        <text x="110" y="300" style={{ fontSize: 13, fontWeight: 700, fill: T.body, fontFamily: "inherit" }}>Pressure on the wall</text>
        <path d="M150 288 V250" stroke="#B9C4CE" strokeDasharray="3 3" />
      </Box>
      <Box sx={{ mt: 1.5, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 2, fontSize: "0.8rem", fontWeight: 600, color: T.body }}>
        <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
          <Box component="span" sx={{ width: 18, height: 4, borderRadius: 2, bgcolor: T.greenDark }} /> Size = OD × wall
        </Box>
        <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
          <Box component="span" sx={{ width: 18, height: 4, borderRadius: 2, bgcolor: "#C2413B" }} /> Thicker wall, higher pressure
        </Box>
      </Box>
    </Box>
  );
}

function Hero() {
  const sites = [groupSite("Panam Valves"), groupSite("Hiflux UK")];
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", background: `linear-gradient(120deg, ${L.mint} 0%, #FFFFFF 45%, #EAF4FF 100%)`, py: { xs: 5, md: 8 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1fr 1fr" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
        <Box>
          <Kicker>Tubings &amp; fittings</Kicker>
          <Box component="h1" sx={{ m: 0, mb: 2.5, fontSize: { xs: "2.4rem", sm: "3rem", md: "3.8rem" }, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.04, color: T.ink }}>
            <Words text="Seamless" />
            <Words text="tubing" start={200} sx={gradientText} />
          </Box>
          <Lead>
            Seamless instrumentation tubing from Panam and Hiflux in {MATERIALS.length} materials, from SS 316 to duplex, Inconel and Hastelloy. {fmt(TOTAL)} sizes in imperial and metric, standard and high pressure ratings, up to {fmt(maxPsi(TUBING_DATA))} psi.
          </Lead>
          <Box component="dl" sx={{ m: 0, mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)" }, gap: 1, "& > div": { p: 1.5, borderRadius: "14px", bgcolor: "rgba(255,255,255,0.85)", border: `1px solid ${T.border}` }, "& dt": { fontSize: "0.72rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.06em" }, "& dd": { m: 0, mt: 0.25, fontSize: "0.9rem", fontWeight: 700, color: T.ink } }}>
            {SPECS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd className="nocap">{v}</dd>
              </div>
            ))}
          </Box>
          <Box sx={{ display: { xs: "grid", sm: "flex" }, gridTemplateColumns: "1fr", gap: 1.25, mt: 3.5 }}>
            <Box component={Link} href={BASE} sx={{ ...pillBtn(true), justifyContent: "center" }}>
              View all {fmt(TOTAL)} models <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box component={Link} href="/contact" sx={{ ...pillBtn(false), justifyContent: "center" }}>
              Get a quote
            </Box>
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", columnGap: 2.5, rowGap: 0.75, mt: 2, fontSize: "0.85rem" }}>
            {sites.map((s) => (
              <Box key={s.url} component="a" href={s.url} target="_blank" rel="noopener" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, color: T.greenDark, fontWeight: 600, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                {s.name} website <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} />
              </Box>
            ))}
          </Box>
        </Box>
        <Reveal from="right">
          <Box sx={{ p: { xs: 2, md: 3 }, borderRadius: "28px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
            <Box sx={{ mb: 1, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.greenDark }}>How tubing is sized</Box>
            <TubeCutaway />
          </Box>
        </Reveal>
      </Box>
    </Box>
  );
}

function Ratings() {
  const cards = [
    { name: "Standard tubing", list: STD, img: IMG_STD, href: `${BASE}?type=standard`, note: `Panam seamless tubing in all ${MATERIALS.length - 1} Panam materials, imperial 1/16" to 2" and metric 3 to 12 mm.`, tint: "#EAF4FF" },
    { name: "High pressure tubing", list: HPT, img: IMG_HP, href: `${BASE}?type=high-pressure`, note: "Panam high pressure tubing in small sizes, plus Hiflux STS 316 tubing for cone & thread systems.", tint: "#FFF1E6" },
  ];
  return (
    <Box component="section" aria-labelledby="h2-rating" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 4 }}>
          <Kicker>Rating</Kicker>
          <H2 id="h2-rating">Standard or high pressure</H2>
          <Lead>Two ratings. Each one opens the model table filtered to that rating.</Lead>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 2 }}>
          {cards.map((c, i) => (
            <Reveal key={c.name} delay={i * 80}>
              <Box component={Link} href={c.href} sx={{ display: "grid", gridTemplateColumns: { xs: "96px 1fr", sm: "140px 1fr" }, gap: 2.5, alignItems: "center", p: { xs: 2, md: 2.5 }, borderRadius: "24px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadowHover, transform: "translateY(-2px)" }, "&:hover .arr": { color: T.greenDark } }}>
                <Box sx={{ aspectRatio: "1 / 1", borderRadius: "18px", bgcolor: c.tint, display: "grid", placeItems: "center", overflow: "hidden" }}>
                  <Box component="img" src={c.img} alt={c.name} sx={{ width: "82%", height: "82%", objectFit: "contain", mixBlendMode: "multiply" }} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Box sx={{ fontSize: "0.78rem", fontWeight: 700, color: T.muted }}>{fmt(c.list.length)} tubes</Box>
                  <Box sx={{ fontSize: { xs: "1.15rem", md: "1.35rem" }, fontWeight: 800, color: T.ink, letterSpacing: "-0.01em" }}>{c.name}</Box>
                  <Box className="nocap" sx={{ mt: 0.25, fontSize: "0.95rem", fontWeight: 800, color: T.greenDark }}>
                    {fmt(minPsi(c.list))} to {fmt(maxPsi(c.list))} psi
                  </Box>
                  <Box sx={{ mt: 0.5, fontSize: "0.88rem", color: T.body, lineHeight: 1.5 }}>{c.note}</Box>
                  <Box className="arr" sx={{ mt: 1, display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: "0.88rem", fontWeight: 700, color: T.ink, transition: "color .2s" }}>
                    See {c.name.toLowerCase()} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
                  </Box>
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Materials() {
  return (
    <Box component="section" id="materials" aria-labelledby="h2-mat" sx={{ py: { xs: 7, md: 10 }, bgcolor: T.surface, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 4 }}>
          <Kicker>Materials</Kicker>
          <H2 id="h2-mat">Pick a material</H2>
          <Lead>{MATERIALS.length} materials in four families. Tap a material to see every size in it.</Lead>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 2 }}>
          {FAMILIES.map((f, i) => (
            <Reveal key={f.name} delay={i * 60}>
              <Box sx={{ height: "100%", p: { xs: 2.25, md: 3 }, borderRadius: "24px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 0.75 }}>
                  <Box sx={{ width: 14, height: 14, borderRadius: "5px", bgcolor: f.tint, border: `1px solid ${T.border}` }} />
                  <Box component="h3" sx={{ m: 0, fontSize: "1.15rem", fontWeight: 800, color: T.ink }}>{f.name}</Box>
                </Box>
                <Box component="p" sx={{ m: 0, mb: 2, fontSize: "0.9rem", color: T.body, lineHeight: 1.55 }}>{f.note}</Box>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                  {f.items.filter((m) => countMat(m) > 0).map((m) => (
                    <Box key={m} component={Link} href={`${BASE}?material=${encodeURIComponent(m)}`} sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 1.5, py: 0.8, borderRadius: 999, bgcolor: f.tint, border: `1px solid ${T.border}`, textDecoration: "none", fontSize: "0.88rem", fontWeight: 700, color: T.ink, transition: "all .15s", "&:hover": { borderColor: T.greenDark, color: T.greenDark } }}>
                      {m}
                      <Box component="span" sx={{ fontSize: "0.72rem", fontWeight: 700, color: T.muted }}>{countMat(m)}</Box>
                      <ArrowForwardRoundedIcon sx={{ fontSize: 15 }} />
                    </Box>
                  ))}
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Units() {
  const cards = [
    { k: "Imperial", v: '1/16" to 2" OD', d: "Walls in inches, e.g. 1/4\" × 0.035\". Use with imperial tube fittings.", href: `${BASE}?unit=imperial`, n: TUBING_DATA.filter((t) => t.unit === "imperial").length },
    { k: "Metric", v: "3 to 12 mm OD", d: "Walls in millimetres, e.g. 6 × 1 mm. Use with metric tube fittings.", href: `${BASE}?unit=metric`, n: TUBING_DATA.filter((t) => t.unit === "metric").length },
  ];
  return (
    <Box component="section" aria-labelledby="h2-units" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1.4fr" }, gap: { xs: 3, md: 6 }, alignItems: "center" }}>
          <Box>
            <Kicker>Sizes</Kicker>
            <H2 id="h2-units">Imperial or metric</H2>
            <Lead>Use the same size system as your fittings. A 1/4&quot; tube and a 6 mm tube are close, but they don&apos;t seal in each other&apos;s fittings.</Lead>
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.5 }}>
            {cards.map((c) => (
              <Box key={c.k} component={Link} href={c.href} sx={{ p: 2.5, borderRadius: "22px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadowHover } }}>
                <Box sx={{ fontSize: "0.78rem", fontWeight: 700, color: T.muted }}>{fmt(c.n)} tubes</Box>
                <Box sx={{ fontSize: "1.25rem", fontWeight: 800, color: T.ink }}>{c.k}</Box>
                <Box className="nocap" sx={{ fontSize: "0.95rem", fontWeight: 800, color: T.greenDark, mb: 0.75 }}>{c.v}</Box>
                <Box sx={{ fontSize: "0.88rem", color: T.body, lineHeight: 1.5 }}>{c.d}</Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function Faq() {
  return (
    <Box component="section" aria-labelledby="h2-faq" sx={{ py: { xs: 7, md: 10 }, bgcolor: T.surface }}>
      <Box sx={{ ...wrap, maxWidth: 900 }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Kicker>FAQ</Kicker>
          <H2 id="h2-faq">Tubing questions</H2>
        </Box>
        <Box sx={{ display: "grid", gap: 1.25 }}>
          {FAQ.map((f, i) => (
            <Box
              component="details"
              key={f.q}
              open={i === 0}
              sx={{
                borderRadius: "16px",
                bgcolor: "#fff",
                border: `1px solid ${T.border}`,
                "& summary": { listStyle: "none", cursor: "pointer", px: 2.5, py: 2, fontWeight: 700, color: T.ink, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 },
                "& summary::-webkit-details-marker": { display: "none" },
                "& summary::after": { content: '"+"', flexShrink: 0, width: 28, height: 28, borderRadius: "50%", bgcolor: T.greenSoft, color: T.greenDark, fontWeight: 800, display: "grid", placeItems: "center", lineHeight: "28px", textAlign: "center" },
                "&[open] summary::after": { content: '"–"' },
              }}
            >
              <Box component="summary">
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.75 }}>
                  <Box sx={{ flexShrink: 0, width: 40, height: 40, borderRadius: "12px", bgcolor: T.greenSoft, color: T.greenDark, display: "grid", placeItems: "center" }}>
                    {React.createElement(FAQ_ICONS[i % FAQ_ICONS.length], { sx: { fontSize: 21 } })}
                  </Box>
                  <Box component="h3" sx={{ m: 0, font: "inherit" }}>{f.q}</Box>
                </Box>
              </Box>
              <Box component="p" sx={{ m: 0, pl: { xs: 2.5, sm: "78px" }, pr: 2.5, pb: 2.25, color: T.body, lineHeight: 1.7 }}>{f.a}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Cta() {
  return (
    <Box component="section" aria-labelledby="h2-cta" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        <Box sx={{ p: { xs: 3.5, md: 6 }, borderRadius: "28px", background: `linear-gradient(120deg, ${L.mint} 0%, #EAF4FF 55%, #FFF7DD 100%)`, border: `1px solid ${T.border}`, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, justifyContent: "space-between", gap: 3 }}>
          <Box>
            <Box component="h2" id="h2-cta" sx={{ m: 0, mb: 1, fontSize: { xs: "1.6rem", md: "2.2rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink }}>Know the size you need?</Box>
            <Box component="p" sx={{ m: 0, maxWidth: 620, lineHeight: 1.7, color: T.body }}>
              Search all {fmt(TOTAL)} tubes by material, outer diameter and wall, or send us your media and pressure and we’ll pick the tube. Need fittings too? See our <Box component={Link} href="/fittings-tubing/instrumentation-fittings/tube-fittings/connectors" sx={{ color: T.greenDark, fontWeight: 700 }}>tube fittings</Box>.
            </Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", flexShrink: 0 }}>
            <Box component={Link} href={BASE} sx={pillBtn(true)}>
              Search models <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box component={Link} href="/contact" sx={pillBtn(false)}>
              Get a quote
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function TubingOverview() {
  return (
    <MotionRoot sx={{ ...textReset, bgcolor: "#fff" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <Hero />
      <Ratings />
      <Materials />
      <Units />
      <Faq />
      <Cta />
    </MotionRoot>
  );
}
