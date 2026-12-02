"use client";

// Ball Valves: type page under Hydrogen & High Pressure › Hydrogen Valves.
// Same layout as NeedleValves.tsx: split hero with an animated cut-away,
// a series ladder by pressure, a pattern explainer, FAQ and CTA.

import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import CallSplitOutlinedIcon from "@mui/icons-material/CallSplitOutlined";
import CableOutlinedIcon from "@mui/icons-material/CableOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { MotionRoot, Words, Reveal, gradientText, L, useInView } from "@/src/app/Common/LightMotion";
import { groupSite } from "@/src/app/Common/group";
import { HP_NEEDLE_VALVE_DATA as DATA } from "@/src/app/high-pressure/valves/ball-valves/hooks/hpNeedleValveData";
import { wrap, Kicker, H2, Lead, pillBtn, BRAND_LOGO } from "./HydrogenHub";

const BASE = "/high-pressure/valves/ball-valves/products";
const TOTAL = DATA.length;
const count = (brand: string, series?: string) => DATA.filter((v) => v.brand === brand && (!series || v.series === series)).length;

type Series = { code: string; brand: "Panam" | "Hiflux"; name: string; psi: number; psiLabel: string; conn: string; patterns: string[]; note: string; img: string };
const PANAM_IMG = "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/hp-bv.webp";
const HIFLUX_IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/trunion-ball-valve.png";

const SERIES: Series[] = [
  { code: "HP", brand: "Panam", name: "HP series", psi: 10000, psiLabel: "10,000 psi", conn: "MP cone & thread", patterns: ["3-way 180°", "3-way 90° diverter"], note: "3-way valves in the larger 3/4 and 1 inch sizes.", img: PANAM_IMG },
  { code: "HP1", brand: "Panam", name: "HP1 series", psi: 15000, psiLabel: "15,000 psi", conn: "NPT · MP cone & thread", patterns: ["2-way", "3-way 180°", "3-way 90° diverter"], note: "NPT threads from 1/4 to 1 inch, in all three patterns.", img: PANAM_IMG },
  { code: "HP2", brand: "Panam", name: "HP2 series", psi: 20000, psiLabel: "15,000–20,000 psi", conn: "MP cone & thread", patterns: ["2-way", "3-way 180°", "3-way 90° diverter"], note: "Medium-pressure cone & thread, 1/4 to 3/4 inch.", img: PANAM_IMG },
  { code: "H-BV", brand: "Hiflux", name: "H-BV trunnion series", psi: 60000, psiLabel: "10,000–60,000 psi", conn: "Cone & thread · NPT · PT", patterns: ["2-way 90°", "3-way 90°", "3-way 180°"], note: "Trunnion-mounted STS 316 ball, 1/8 to 3/4 inch, up to 60,000 psi.", img: HIFLUX_IMG },
];

const SPECS = [
  ["Models", `${TOTAL}`],
  ["Pressure", "10,000–60,000 psi"],
  ["Body", "SS 316 / STS 316"],
  ["Connections", "Cone & thread · NPT · PT"],
  ["Patterns", "2-way · 3-way 90° · 3-way 180°"],
  ["Sizes", "1/8 to 1 inch"],
];

const PATTERNS = [
  { name: "2-way", body: "One inlet, one outlet. A quarter turn opens or closes the line. Use it for straight on/off isolation.", paths: ["M20 50 H140"] },
  { name: "3-way 90° diverter", body: "One inlet sends flow to one of two outlets. A quarter turn switches between them.", paths: ["M20 50 H80 V90", "M80 50 H140"] },
  { name: "3-way 180°", body: "A 3-way valve whose handle turns through 180° to switch between ports. Ask us for the flow diagram of the model you need.", paths: ["M20 50 H140", "M80 50 V90"] },
];

const FAQ = [
  { q: "Ball valve or needle valve?", a: "A ball valve opens or closes fully with a quarter turn, so it is quick to operate and gives a straight flow path. A needle valve takes several turns and is better when you need fine flow control. For fast isolation, choose a ball valve." },
  { q: "Which pattern do I need?", a: "Use a 2-way valve to open and close a single line. Use a 3-way valve to send flow from one inlet to one of two outlets, or to switch between two supplies." },
  { q: "Which connection should I choose?", a: "Match the fittings already on your line. NPT and PT threads suit lower-pressure lines up to 15,000 psi. Cone & thread connections are used at higher pressures and go up to 60,000 psi in the Hiflux range." },
  { q: "Do you supply certificates?", a: "Yes. Ask for the material or test certificate you need when you request a quote. Certification varies by model." },
];
const FAQ_ICONS = [CompareArrowsOutlinedIcon, CallSplitOutlinedIcon, CableOutlinedIcon, VerifiedOutlinedIcon];

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

/* ── Animated cut-away: a quarter turn of the handle rotates the ball's bore across the flow ── */
function BallCutaway() {
  const [ref, on] = useInView<HTMLDivElement>(0.3);
  return (
    <Box ref={ref}>
      <Box
        component="svg"
        viewBox="0 0 420 360"
        role="img"
        aria-label="Cut-away of a ball valve: a quarter turn of the handle rotates the ball so its bore lines up with the pipe (open) or sits across it (closed)"
        sx={{
          width: "100%",
          height: "auto",
          display: "block",
          "@keyframes bvBall": { "0%,15%": { transform: "rotate(0deg)" }, "40%,70%": { transform: "rotate(90deg)" }, "95%,100%": { transform: "rotate(0deg)" } },
          "@keyframes bvHandle": { "0%,15%": { transform: "rotate(0deg)" }, "40%,70%": { transform: "rotate(90deg)" }, "95%,100%": { transform: "rotate(0deg)" } },
          "@keyframes bvFlow": { "0%,12%": { opacity: 1 }, "30%,78%": { opacity: 0 }, "95%,100%": { opacity: 1 } },
          "@keyframes bvShut": { "0%,36%": { opacity: 0 }, "42%,68%": { opacity: 1 }, "74%,100%": { opacity: 0 } },
          "& .ball": { transformOrigin: "210px 225px", transformBox: "view-box", animation: on ? "bvBall 6s ease-in-out infinite" : "none" },
          "& .handle": { transformOrigin: "210px 70px", transformBox: "view-box", animation: on ? "bvHandle 6s ease-in-out infinite" : "none" },
          "& .flow": { animation: on ? "bvFlow 6s ease-in-out infinite" : "none" },
          "& .shut": { animation: on ? "bvShut 6s ease-in-out infinite" : "none", opacity: 0 },
        }}
      >
        <defs>
          <linearGradient id="bvSteel" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#E3EAF1" />
            <stop offset=".5" stopColor="#FBFDFE" />
            <stop offset="1" stopColor="#C9D4DF" />
          </linearGradient>
          <linearGradient id="bvBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F3F6F9" />
            <stop offset="1" stopColor="#D2DBE4" />
          </linearGradient>
          <radialGradient id="bvBallFill" cx=".35" cy=".35" r=".75">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#B7C4D1" />
          </radialGradient>
          <pattern id="bvHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#C3CCD5" strokeWidth="1.2" />
          </pattern>
        </defs>

        {/* body, cut away */}
        <rect x="60" y="150" width="300" height="150" rx="16" fill="url(#bvBody)" stroke="#8E9CAB" strokeWidth="2" />
        <rect x="60" y="150" width="300" height="150" rx="16" fill="url(#bvHatch)" opacity=".6" />
        {/* straight-through passage */}
        <rect x="60" y="212" width="300" height="26" fill="#fff" />
        <path d="M60 212 H150 M270 212 H360 M60 238 H150 M270 238 H360" stroke="#8E9CAB" strokeWidth="2" />
        {/* seats */}
        <rect x="146" y="196" width="10" height="58" rx="3" fill="#E9D27A" stroke="#C6A93E" strokeWidth="1.5" />
        <rect x="264" y="196" width="10" height="58" rx="3" fill="#E9D27A" stroke="#C6A93E" strokeWidth="1.5" />

        {/* flow */}
        <g className="flow">
          <path d="M70 225 H350" fill="none" stroke={T.green} strokeWidth="6" strokeLinecap="round" strokeDasharray="10 8" />
        </g>

        {/* ball with bore, rotates a quarter turn */}
        <g className="ball">
          <circle cx="210" cy="225" r="52" fill="url(#bvBallFill)" stroke="#7C8B9A" strokeWidth="2" />
          <rect x="158" y="212" width="104" height="26" fill="#fff" stroke="#7C8B9A" strokeWidth="1.5" />
        </g>
        <g className="flow">
          <path d="M160 225 H260" fill="none" stroke={T.green} strokeWidth="6" strokeLinecap="round" strokeDasharray="10 8" />
        </g>
        <g className="shut">
          <circle cx="140" cy="225" r="15" fill="none" stroke="#E2554F" strokeWidth="3" />
          <text x="96" y="276" style={{ fontSize: 13, fontWeight: 800, fill: "#C2413B", fontFamily: "inherit" }}>Sealed</text>
        </g>

        {/* stem + bonnet */}
        <rect x="203" y="70" width="14" height="104" rx="3" fill="url(#bvSteel)" stroke="#7C8B9A" strokeWidth="1.5" />
        <rect x="180" y="118" width="60" height="34" rx="6" fill="url(#bvSteel)" stroke="#8E9CAB" strokeWidth="2" />

        {/* handle seen from above: lines up with the pipe when open, crosses it when closed */}
        <g className="handle">
          <rect x="130" y="62" width="160" height="16" rx="8" fill={T.greenDark} />
        </g>
        <circle cx="210" cy="70" r="10" fill="#fff" stroke={T.greenDark} strokeWidth="3" />

        {/* labels */}
        {[
          { x: 300, y: 56, t: "Handle" },
          { x: 250, y: 140, t: "Stem" },
          { x: 188, y: 318, t: "Ball" },
          { x: 14, y: 205, t: "Inlet" },
          { x: 366, y: 205, t: "Outlet" },
        ].map((l) => (
          <text key={l.t} x={l.x} y={l.y} style={{ fontSize: 13, fontWeight: 700, fill: T.body, fontFamily: "inherit" }}>
            {l.t}
          </text>
        ))}
        <path d="M210 304 V280" stroke="#B9C4CE" strokeDasharray="3 3" />
      </Box>
      <Box sx={{ mt: 1.5, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 2, fontSize: "0.8rem", fontWeight: 600, color: T.body }}>
        <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
          <Box component="span" sx={{ width: 18, height: 4, borderRadius: 2, bgcolor: T.green }} /> Open: bore lines up with the pipe
        </Box>
        <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
          <Box component="span" sx={{ width: 10, height: 10, borderRadius: "50%", border: "2px solid #E2554F" }} /> Closed: a quarter turn blocks the flow
        </Box>
      </Box>
    </Box>
  );
}

function Hero() {
  const panam = groupSite("Panam Valves");
  const hiflux = groupSite("Hiflux UK");
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", background: `linear-gradient(120deg, ${L.mint} 0%, #FFFFFF 45%, #FFF7E6 100%)`, py: { xs: 5, md: 8 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1fr 1fr" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
        <Box>
          <Kicker>Hydrogen valves</Kicker>
          <Box component="h1" sx={{ m: 0, mb: 2.5, fontSize: { xs: "2.4rem", sm: "3rem", md: "3.8rem" }, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.04, color: T.ink }}>
            <Words text="High pressure" />
            <Words text="ball valves" start={250} sx={gradientText} />
          </Box>
          <Lead>
            A drilled ball turns a quarter turn to open or close the line, giving fast, full-bore isolation on high pressure gas and hydrogen lines. {TOTAL} models from Panam and Hiflux, 10,000 to 60,000 psi, in 2-way and 3-way patterns.
          </Lead>
          <Box component="dl" sx={{ m: 0, mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)" }, gap: 1, "& > div": { p: 1.5, borderRadius: "14px", bgcolor: "rgba(255,255,255,0.85)", border: `1px solid ${T.border}` }, "& dt": { fontSize: "0.72rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.06em" }, "& dd": { m: 0, mt: 0.25, fontSize: "0.9rem", fontWeight: 700, color: T.ink } }}>
            {SPECS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </Box>
          <Box sx={{ display: { xs: "grid", sm: "flex" }, gridTemplateColumns: "1fr", gap: 1.25, mt: 3.5 }}>
            <Box component={Link} href={BASE} sx={{ ...pillBtn(true), justifyContent: "center" }}>
              View all {TOTAL} models <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box component={Link} href="/contact" sx={{ ...pillBtn(false), justifyContent: "center" }}>
              Get a quote
            </Box>
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", columnGap: 2.5, rowGap: 0.75, mt: 2, fontSize: "0.85rem" }}>
            {[panam, hiflux].map((s) => (
              <Box key={s.url} component="a" href={s.url} target="_blank" rel="noopener" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, color: T.greenDark, fontWeight: 600, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                {s.name} website <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} />
              </Box>
            ))}
          </Box>
        </Box>
        <Reveal from="right">
          <Box sx={{ p: { xs: 2, md: 3 }, borderRadius: "28px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
            <Box sx={{ mb: 1, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.greenDark }}>How a ball valve works</Box>
            <BallCutaway />
          </Box>
        </Reveal>
      </Box>
    </Box>
  );
}

function SeriesLadder() {
  const [brand, setBrand] = React.useState<"All" | "Panam" | "Hiflux">("All");
  const list = SERIES.filter((s) => brand === "All" || s.brand === brand);
  const max = 60000;
  return (
    <Box component="section" id="series" aria-labelledby="h2-series" sx={{ py: { xs: 7, md: 10 }, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, justifyContent: "space-between", alignItems: { md: "flex-end" }, gap: 2, mb: 4 }}>
          <Box>
            <Kicker>Series</Kicker>
            <H2 id="h2-series">Pick a series by pressure</H2>
            <Lead>Four series, lowest to highest pressure. Each one opens the product table filtered to that series.</Lead>
          </Box>
          <Box role="tablist" aria-label="Brand" sx={{ display: "inline-flex", p: 0.5, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, alignSelf: { xs: "flex-start", md: "auto" } }}>
            {(["All", "Panam", "Hiflux"] as const).map((b) => (
              <Box
                key={b}
                component="button"
                role="tab"
                aria-selected={brand === b}
                onClick={() => setBrand(b)}
                sx={{ cursor: "pointer", border: 0, fontFamily: "inherit", px: 2, py: 0.9, borderRadius: 999, fontSize: "0.88rem", fontWeight: 700, bgcolor: brand === b ? "#fff" : "transparent", color: brand === b ? T.ink : T.body, boxShadow: brand === b ? "0 1px 4px rgba(14,27,18,0.12)" : "none", transition: "all .15s" }}
              >
                {b === "All" ? `All (${TOTAL})` : `${b} (${count(b)})`}
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ display: "grid", gap: 1.5 }}>
          {list.map((s, i) => (
            <Reveal key={s.code} delay={i * 60}>
              <Box
                component={Link}
                href={`${BASE}?series=${encodeURIComponent(s.code)}`}
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "72px 1fr 32px", md: "96px 1.3fr 1.4fr 1fr 40px" },
                  gap: { xs: 1.5, md: 3 },
                  alignItems: "center",
                  p: { xs: 1.5, md: 2 },
                  borderRadius: "20px",
                  bgcolor: "#fff",
                  border: `1px solid ${T.border}`,
                  textDecoration: "none",
                  transition: "all .2s",
                  "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadowHover, transform: "translateY(-2px)" },
                  "&:hover .arr": { bgcolor: T.green, color: T.greenDeep, borderColor: T.green },
                }}
              >
                <Box sx={{ width: { xs: 72, md: 96 }, height: { xs: 72, md: 96 }, borderRadius: "16px", bgcolor: s.brand === "Panam" ? "#EAF4FF" : "#FFF7DD", display: "grid", placeItems: "center", overflow: "hidden" }}>
                  <Box component="img" src={s.img} alt={s.name} sx={{ width: "80%", height: "80%", objectFit: "contain", mixBlendMode: "multiply" }} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.25 }}>
                    <Box component="img" src={BRAND_LOGO[s.brand]} alt={s.brand} sx={{ height: 16, maxWidth: 60, objectFit: "contain" }} />
                    <Box component="span" sx={{ fontSize: "0.75rem", fontWeight: 700, color: T.muted }}>{count(s.brand, s.code)} models</Box>
                  </Box>
                  <Box sx={{ fontSize: { xs: "1.05rem", md: "1.2rem" }, fontWeight: 800, color: T.ink, letterSpacing: "-0.01em" }}>{s.name}</Box>
                  <Box sx={{ fontSize: "0.85rem", color: T.body, lineHeight: 1.45 }}>{s.note}</Box>
                </Box>
                <Box sx={{ gridColumn: { xs: "1 / -1", md: "auto" }, gridRow: { xs: 2, md: "auto" } }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1, mb: 0.5, fontSize: "0.82rem" }}>
                    <Box component="span" sx={{ fontWeight: 800, color: T.ink }}>{s.psiLabel}</Box>
                    <Box component="span" sx={{ color: T.muted, textAlign: "right" }}>{s.conn}</Box>
                  </Box>
                  <Box sx={{ height: 10, borderRadius: 999, bgcolor: "#EEF2EF", overflow: "hidden" }}>
                    <Box sx={{ height: "100%", width: `${Math.min(100, (s.psi / max) * 100)}%`, borderRadius: 999, background: `linear-gradient(90deg, #B8EAA8, ${T.green})` }} />
                  </Box>
                </Box>
                <Box sx={{ display: { xs: "none", md: "flex" }, flexWrap: "wrap", gap: 0.5 }}>
                  {s.patterns.map((p) => (
                    <Box key={p} component="span" sx={{ px: 1, py: 0.3, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: "0.74rem", fontWeight: 600, color: T.body }}>{p}</Box>
                  ))}
                </Box>
                <Box className="arr" sx={{ gridColumn: { xs: 3, md: "auto" }, gridRow: { xs: 1, md: "auto" }, width: { xs: 32, md: 40 }, height: { xs: 32, md: 40 }, borderRadius: "50%", border: `1px solid ${T.border}`, display: "grid", placeItems: "center", color: T.ink, transition: "all .2s" }}>
                  <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Patterns() {
  return (
    <Box component="section" aria-labelledby="h2-patterns" sx={{ pb: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 4 }}>
          <Kicker>Patterns</Kicker>
          <H2 id="h2-patterns">2-way or 3-way?</H2>
          <Lead>Every series comes in more than one flow pattern. Pick the one that matches what the valve has to do.</Lead>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
          {PATTERNS.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <Box sx={{ height: "100%", p: 3, borderRadius: "24px", bgcolor: "#fff", border: `1px solid ${T.border}`, background: i === 1 ? "linear-gradient(120deg, #EAF4FF 0%, #F3EEFF 100%)" : "#fff" }}>
                <Box component="svg" viewBox="0 0 160 110" aria-hidden sx={{ width: "100%", maxWidth: 220, height: "auto", display: "block", mb: 2 }}>
                  <rect x="10" y="38" width="140" height="24" rx="6" fill="#F1F5F8" stroke="#C9D4DF" />
                  {p.paths.length > 1 && <rect x="68" y="50" width="24" height="52" rx="6" fill="#F1F5F8" stroke="#C9D4DF" />}
                  <circle cx="80" cy="50" r="20" fill="#fff" stroke="#8E9CAB" strokeWidth="2" />
                  {p.paths.map((d) => (
                    <path key={d} d={d} fill="none" stroke={T.green} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="8 6" />
                  ))}
                </Box>
                <Box component="h3" sx={{ m: 0, mb: 0.75, fontSize: "1.15rem", fontWeight: 800, color: T.ink }}>{p.name}</Box>
                <Box component="p" sx={{ m: 0, color: T.body, lineHeight: 1.6, fontSize: "0.95rem" }}>{p.body}</Box>
              </Box>
            </Reveal>
          ))}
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
          <H2 id="h2-faq">Ball valve questions</H2>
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
            <Box component="h2" id="h2-cta" sx={{ m: 0, mb: 1, fontSize: { xs: "1.6rem", md: "2.2rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink }}>Know the part number?</Box>
            <Box component="p" sx={{ m: 0, maxWidth: 620, lineHeight: 1.7, color: T.body }}>
              Search all {TOTAL} ball valves by size, connection and pattern, or send us your duty and we’ll pick the model.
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

export default function BallValves() {
  return (
    <MotionRoot sx={{ ...textReset, bgcolor: "#fff" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <Hero />
      <SeriesLadder />
      <Patterns />
      <Faq />
      <Cta />
    </MotionRoot>
  );
}
