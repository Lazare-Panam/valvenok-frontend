"use client";

// High pressure safety valves and rupture discs (Hiflux): the SELECTION GUIDE.
// Relief valve vs rupture disc, liquid vs gas, how to set the pressure, design
// code. The model list (all 13 models, Product ItemList) is ./products, so the
// two pages answer different searches. Figures come from ./items. Materials and
// hydrogen suitability are not confirmed per model, so the copy does not claim
// them; gas relief valves carry KC certification only (UK conformity on request).

import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import GavelOutlinedIcon from "@mui/icons-material/GavelOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import { titleCase } from "@/src/app/Common/titleCase";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { MotionRoot, LightBackdrop, Words, Reveal, gradientText, L } from "@/src/app/Common/LightMotion";
import { wrap, Kicker, H2, Lead, pillBtn } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { RAW, bar, n, SAFETY_PRODUCTS } from "./items";

const PAGE = "https://www.valvenok.com/hydrogen-cryogenic/valves/safety-valves";
const IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux";

/* ───────────────────────── data ───────────────────────── */

const ITEMS = RAW;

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
    {
      "@type": "FAQPage",
      "@id": `${PAGE}#faq`,
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

const photo = { objectFit: "contain", mixBlendMode: "multiply" } as const;

/* ───────────────────────── sections ───────────────────────── */

function Hero() {
  const tiles = [
    { t: "Relief valves", s: "69 – 4,137 bar (1,000 – 60,000 psi)", img: `${IMG}/relief-valve.png`, tint: "#EAF4FF" },
    { t: "Rupture discs", s: "Rated up to 4,137 bar", img: `${IMG}/rupture-disc.png`, tint: "#FFF7DD" },
    { t: "Safety heads", s: "Up to 4,137 bar", img: `${IMG}/safety-head.png`, tint: L.mint },
  ];
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", bgcolor: L.cream, pt: { xs: 4, md: 9 }, pb: { xs: 6, md: 10 } }}>
      <LightBackdrop />
      <Box sx={{ ...wrap, position: "relative", display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "1.1fr 0.9fr" }, gap: { xs: 3.5, md: 7 }, alignItems: "center" }}>
        <Box>
          <Kicker>Selection guide</Kicker>
          <Box component="h1" sx={{ m: 0, mb: 2.5, fontSize: { xs: "2.1rem", sm: "2.7rem", md: "3.3rem" }, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.06, color: T.ink }}>
            <Words text="High Pressure Safety Valves" />
            <Words text="and Rupture Discs" start={250} sx={gradientText} />
          </Box>
          <Lead>
            How to choose overpressure protection for systems from 69 to 4,137 bar (1,000 to 60,000 psi): relief valve or rupture disc, liquid or gas, and how to set the pressure. Valvenok supplies Hiflux relief valves, factory set from 207 bar (3,000 psi), and rupture discs with safety heads, with burst pressures specified per order up to 4,137 bar, with tolerance at a stated temperature. They are used on test rigs, hydraulic systems and other high pressure service.
          </Lead>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 3 }}>
            {["69 – 4,137 bar", "Factory set from 207 bar", "Cone and thread (UNF)"].map((t) => (
              <Box key={t} component="span" sx={{ px: 1.5, py: 0.5, borderRadius: 999, fontSize: "0.8rem", fontWeight: 600, color: T.greenDark, bgcolor: "rgba(255,255,255,0.75)", border: "1px solid #D6EDCE" }}>{t}</Box>
            ))}
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: { xs: 3, md: 4 } }}>
            <Box component={Link} href={SAFETY_PRODUCTS} sx={{ ...pillBtn(true), gap: 0.5 }}>
              View all 13 models <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box component={Link} href="/contact" sx={pillBtn(false)}>Request a quote</Box>
          </Box>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: { xs: 1, md: 1.5 } }}>
          {tiles.map((x, i) => (
            <Box key={x.t} sx={{ gridColumn: i === 0 ? "1 / -1" : "auto", bgcolor: "#fff", borderRadius: { xs: "16px", md: "22px" }, border: `1px solid ${T.border}`, boxShadow: T.shadow, p: { xs: 1, md: 1.5 } }}>
              <Box sx={{ height: { xs: 90, md: i === 0 ? 150 : 120 }, borderRadius: "14px", bgcolor: x.tint, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                <Box component="img" src={x.img} alt={`Hiflux high pressure ${x.t.toLowerCase()}`} loading="eager" sx={{ ...photo, display: "block", height: { xs: 70, md: i === 0 ? 120 : 92 }, width: "auto", maxWidth: "80%" }} />
              </Box>
              <Box component="p" sx={{ m: 0, mt: 1, fontSize: { xs: "0.8rem", md: "0.9rem" }, fontWeight: 800, color: T.ink }}>{x.t}</Box>
              <Box component="p" className="nocap" sx={{ m: 0, mt: 0.25, fontSize: "0.75rem", fontWeight: 600, color: T.muted }}>{x.s}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

// One card per type, like the actuator series pages: the full table lives on the models page
const GROUPS = [
  { type: "Relief valve", id: "relief-valves", title: "Relief valves", text: "Proportional, field-adjustable and factory-set, for water and liquid service.", img: "relief-valve.png", tint: "#EAF4FF" },
  { type: "Gas relief valve", id: "gas-relief-valves", title: "Gas relief valves", text: "Proportional relief valves for gas service. KC certification; UK conformity on request.", img: "relief-valve.png", tint: "#F3EEFF" },
  { type: "Rupture disc", id: "rupture-discs", title: "Rupture discs", text: "Non-reclosing discs in low, medium and high pressure classes; burst pressure specified per order.", img: "rupture-disc.png", tint: "#FFF7DD" },
  { type: "Safety head", id: "safety-heads", title: "Safety heads", text: "Hold the rupture disc in the line, one for each pressure class.", img: "safety-head.png", tint: L.mint },
].map((g) => {
  const rows = ITEMS.filter((i) => i.type === g.type);
  const lo = Math.min(...rows.map((i) => i.lo ?? i.hi));
  const hi = Math.max(...rows.map((i) => i.hi));
  const disc = rows.every((i) => !i.lo); // discs and heads: one rating per class
  return { ...g, count: rows.length, range: disc ? `Up to ${bar(hi)} bar` : `${bar(lo)} – ${bar(hi)} bar`, href: `${SAFETY_PRODUCTS}#${g.id}` };
});

function Models() {
  return (
    <Box component="section" id="models" aria-labelledby="h2-models" sx={{ scrollMarginTop: 190, py: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        <Box sx={{ mb: { xs: 3, md: 4 }, display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 2 }}>
          <Box>
            <Kicker>The range</Kicker>
            <H2 id="h2-models">Hiflux Safety Valves and Rupture Discs</H2>
            <Lead>{ITEMS.length} models in four types, all with cone and thread (UNF) high pressure connections. Pick a type to see its models on the model list.</Lead>
          </Box>
          <Box component={Link} href={SAFETY_PRODUCTS} sx={{ ...pillBtn(true), gap: 0.5 }}>
            View all {ITEMS.length} models <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
          </Box>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: 2 }}>
          {GROUPS.map((g, k) => (
            <Reveal key={g.type} delay={k * 80}>
              <Box component={Link} href={g.href} sx={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", borderRadius: "22px", bgcolor: "#fff", border: `1px solid ${T.border}`, overflow: "hidden", textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadowHover, transform: "translateY(-4px)" } }}>
                <Box sx={{ height: 150, bgcolor: g.tint, display: "grid", placeItems: "center", position: "relative" }}>
                  <Box component="img" src={`${IMG}/${g.img}`} alt={`Hiflux ${g.title.toLowerCase()}`} loading="lazy" sx={{ ...photo, height: 110, width: "auto", maxWidth: "70%" }} />
                  <Box component="span" sx={{ position: "absolute", top: 12, left: 12, px: 1.25, py: 0.4, borderRadius: 999, bgcolor: "#fff", border: `1px solid ${T.border}`, fontSize: "0.75rem", fontWeight: 700, color: T.ink }}>{g.count} {g.count === 1 ? "model" : "models"}</Box>
                </Box>
                <Box sx={{ p: 2.25, display: "flex", flexDirection: "column", flex: 1 }}>
                  <Box component="h3" sx={{ m: 0, mb: 0.75, fontSize: "1.15rem", fontWeight: 800, color: T.ink }}>{titleCase(g.title)}</Box>
                  <Box component="p" sx={{ m: 0, mb: 2, fontSize: "0.9rem", lineHeight: 1.55, color: T.body, flex: 1 }}>{g.text}</Box>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                    <Box component="span" className="nocap" sx={{ px: 1.25, py: 0.5, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: "0.78rem", fontWeight: 700 }}>{g.range}</Box>
                    <ArrowForwardRoundedIcon sx={{ color: T.greenDark, fontSize: 20 }} />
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

function Explainer({ id, kicker, title, img, tint, children, points, flip }: { id: string; kicker: string; title: string; img: string; tint: string; children: React.ReactNode; points: string[]; flip?: boolean }) {
  return (
    <Box component="section" aria-labelledby={id} sx={{ py: { xs: 6, md: 9 }, bgcolor: flip ? "#fff" : T.surface }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 4, md: 8 }, alignItems: "center" }}>
        <Box sx={{ order: { md: flip ? 2 : 1 } }}><Reveal from={flip ? "right" : "left"}>
          <Kicker>{kicker}</Kicker>
          <H2 id={id}>{title}</H2>
          <Lead>{children}</Lead>
          <Box component="ul" sx={{ m: 0, mt: 2.5, p: 0, listStyle: "none", display: "grid", gap: 1.25 }}>
            {points.map((p) => (
              <Box component="li" key={p} sx={{ display: "flex", gap: 1.25, color: T.body, lineHeight: 1.6 }}>
                <CheckCircleOutlineRoundedIcon sx={{ fontSize: 20, color: T.greenDark, mt: "2px", flexShrink: 0 }} />
                <span>{p}</span>
              </Box>
            ))}
          </Box>
        </Reveal></Box>
        <Box sx={{ order: { md: flip ? 1 : 2 } }}><Reveal from={flip ? "left" : "right"}>
          <Box sx={{ borderRadius: "28px", bgcolor: tint, border: `1px solid ${T.border}`, height: { xs: 240, md: 340 }, display: "grid", placeItems: "center" }}>
            <Box component="img" src={img} alt={title} loading="lazy" sx={{ ...photo, height: { xs: 180, md: 260 }, width: "auto", maxWidth: "80%" }} />
          </Box>
        </Reveal></Box>
      </Box>
    </Box>
  );
}

function Compare() {
  return (
    <Box component="section" aria-labelledby="h2-compare" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={{ ...wrap, maxWidth: 1000 }}>
        <Box sx={{ mb: 3 }}>
          <Kicker>Choosing</Kicker>
          <H2 id="h2-compare">Relief Valve or Rupture Disc?</H2>
        </Box>
        <Box sx={{ overflowX: "auto", borderRadius: "18px", border: `1px solid ${T.border}` }}>
          <Box component="table" sx={{ width: "100%", minWidth: 620, borderCollapse: "collapse", fontSize: "0.92rem", "& th, & td": { textAlign: "left", px: 2.25, py: 1.5, borderBottom: `1px solid ${T.border}`, verticalAlign: "top" }, "& thead th": { bgcolor: T.greenSoft, color: T.greenDeep, fontWeight: 800 }, "& tr:last-of-type td, & tr:last-of-type th": { borderBottom: 0 }, "& tbody th": { fontWeight: 700, color: T.ink, bgcolor: "#fff" }, "& td": { color: T.body } }}>
            <thead><tr><th scope="col" /><th scope="col">Relief valve</th><th scope="col">Rupture disc</th></tr></thead>
            <tbody>
              {COMPARE.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}
            </tbody>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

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

function Guide() {
  return (
    <Box component="section" aria-labelledby="h2-guide" sx={{ py: { xs: 7, md: 10 }, bgcolor: T.surface }}>
      <Box sx={wrap}>
        <Box sx={{ mb: { xs: 3, md: 4 }, maxWidth: 760 }}>
          <Kicker>Selection guide</Kicker>
          <H2 id="h2-guide">Three Questions Before You Choose</H2>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
          {GUIDE.map((g) => (
            <Box key={g.title} sx={{ p: { xs: 2.5, md: 3 }, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
              <Box sx={{ width: 44, height: 44, borderRadius: "12px", bgcolor: T.greenSoft, color: T.greenDark, display: "grid", placeItems: "center", mb: 1.75 }}>
                <g.icon sx={{ fontSize: 23 }} />
              </Box>
              <Box component="h3" sx={{ m: 0, mb: 1, fontSize: "1.15rem", fontWeight: 800, color: T.ink }}>{g.title}</Box>
              <Box component="p" sx={{ m: 0, color: T.body, lineHeight: 1.7, fontSize: "0.95rem" }}>{g.text}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Quote() {
  return (
    <Box component="section" aria-labelledby="h2-quote" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 4, md: 7 } }}>
        <Box>
          <Kicker>Before you ask</Kicker>
          <H2 id="h2-quote">What We Need for a Quote</H2>
          <Box component="ol" sx={{ m: 0, mt: 2, p: 0, listStyle: "none", display: "grid", gap: 1.25 }}>
            {QUOTE.map((q, i) => (
              <Box component="li" key={q} sx={{ display: "flex", gap: 1.5, alignItems: "center", p: 1.5, borderRadius: "14px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
                <Box sx={{ flexShrink: 0, width: 30, height: 30, borderRadius: "50%", bgcolor: T.greenSoft, color: T.greenDark, fontWeight: 800, display: "grid", placeItems: "center", fontSize: "0.85rem" }}>{i + 1}</Box>
                <Box component="span" sx={{ color: T.body }}>{q}</Box>
              </Box>
            ))}
          </Box>
        </Box>
        <Box sx={{ display: "grid", gap: 2, alignContent: "start" }}>
          <Kicker>Related</Kicker>
          {[
            { t: "Instrumentation Relief Valves", d: "For instrument and hydraulic lines up to 1,034 bar (15,000 psi): PANAM® RVL, RVH and PRVH, 340 configurations, from our group company Panam Valves.", href: "/valves/instrumentation-valves/relief-valves" },
            { t: "Safety Valve vs Relief Valve", d: "The difference, how they work, sizing and UK testing rules.", href: "/news/safety-valve-vs-relief-valve" },
            { t: "Hiflux Model List", d: "All 13 relief valves, rupture discs and safety heads, with full specifications.", href: SAFETY_PRODUCTS },
            { t: "All Safety & Relief Valves", d: "Every range we supply, from 3.4 bar (50 psi) instrument lines to 4,137 bar (60,000 psi).", href: "/valves/safety-relief-valves" },
            { t: "High Pressure Fittings & Tubing", d: "Hiflux cone and thread fittings and tubing to match.", href: "/hydrogen-cryogenic/fittings" },
          ].map((x) => (
            <Box key={x.href} component={Link} href={x.href} sx={{ display: "flex", alignItems: "center", gap: 2, p: 2.25, borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadowHover } }}>
              <Box sx={{ flex: 1 }}>
                <Box component="p" sx={{ m: 0, fontWeight: 800, color: T.ink }}>{titleCase(x.t)}</Box>
                <Box component="p" sx={{ m: 0, mt: 0.5, fontSize: "0.88rem", color: T.body, lineHeight: 1.55 }}>{x.d}</Box>
              </Box>
              <ArrowForwardRoundedIcon sx={{ color: T.greenDark }} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Faq() {
  return (
    <Box component="section" id="faq" aria-labelledby="h2-faq" sx={{ scrollMarginTop: 190, py: { xs: 7, md: 10 }, bgcolor: T.surface }}>
      <Box sx={{ ...wrap, maxWidth: 900 }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Kicker>FAQ</Kicker>
          <H2 id="h2-faq">High Pressure Safety Valve FAQs</H2>
        </Box>
        <Box sx={{ display: "grid", gap: 1.25 }}>
          {FAQ.map((f, i) => (
            <Box component="details" key={f.q} open={i === 0}
              sx={{
                borderRadius: "16px", bgcolor: "#fff", border: `1px solid ${T.border}`,
                "& summary": { listStyle: "none", cursor: "pointer", px: 2.5, py: 2, fontWeight: 700, color: T.ink, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 },
                "& summary::-webkit-details-marker": { display: "none" },
                "& summary::after": { content: '"+"', flexShrink: 0, width: 28, height: 28, borderRadius: "50%", bgcolor: T.greenSoft, color: T.greenDark, fontWeight: 800, display: "grid", placeItems: "center", lineHeight: "28px", textAlign: "center" },
                "&[open] summary::after": { content: '"–"' },
              }}>
              <Box component="summary">
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.75 }}>
                  <Box sx={{ flexShrink: 0, width: 40, height: 40, borderRadius: "12px", bgcolor: T.greenSoft, color: T.greenDark, display: "grid", placeItems: "center" }}>
                    <f.icon sx={{ fontSize: 21 }} />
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
        <Box sx={{ p: { xs: 3.5, md: 6 }, borderRadius: "28px", background: `linear-gradient(120deg, #EAF4FF 0%, ${L.mint} 55%, #FFF7DD 100%)`, border: `1px solid ${T.border}`, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, justifyContent: "space-between", gap: 3 }}>
          <Box>
            <Box component="h2" id="h2-cta" sx={{ m: 0, mb: 1, fontSize: { xs: "1.6rem", md: "2.2rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink }}>Need High Pressure Overpressure Protection?</Box>
            <Box component="p" sx={{ m: 0, maxWidth: 620, lineHeight: 1.7, color: T.body }}>
              Send us your set or burst pressure, media, connection and design code, and we will match the right Hiflux relief valve or rupture disc.
            </Box>
          </Box>
          <Box sx={{ flexShrink: 0, display: "flex", flexWrap: "wrap", gap: 1 }}>
            <Box component={Link} href="/contact" sx={pillBtn(true)}>
              Request a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box component="a" href="https://www.hiflux.uk.com/" target="_blank" rel="noopener" sx={{ ...pillBtn(false), gap: 0.5 }}>
              Hiflux UK <ArrowOutwardRoundedIcon sx={{ fontSize: 16 }} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function SafetyValvesView() {
  return (
    <MotionRoot sx={{ ...textReset, bgcolor: "#fff" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <Hero />
      <Models />
      <Explainer id="h2-relief" kicker="Relief valves" title="High Pressure Safety and Relief Valves" img={`${IMG}/relief-valve.png`} tint="#EAF4FF"
        points={[
          "Pressure range 69 to 4,137 bar (1,000 to 60,000 psi); factory-set models from 207 bar (3,000 psi)",
          "Proportional, field-adjustable and factory-set types for water and liquid service",
          `Proportional gas relief valves, 69 to ${bar(29000)} bar (1,000 to ${n(29000)} psi); KC certification, UK conformity (UKCA / CE) on request`,
          "Medium and high pressure cone and thread (UNF) connections",
        ]}>
        Hiflux high pressure relief valves are spring-loaded. When system pressure reaches the set point the valve lifts and vents, then reseats once pressure falls back. They protect pumps, intensifiers, test benches and gas lines from pressure spikes and regulator failures.
      </Explainer>
      <Explainer id="h2-rupture" kicker="Rupture discs" title="Rupture Discs and Safety Heads" img={`${IMG}/rupture-disc.png`} tint="#FFF7DD" flip
        points={[
          `Low, medium and high pressure classes, rated up to ${bar(11500)}, ${bar(20000)} and ${bar(60000)} bar (${n(11500)}, ${n(20000)} and ${n(60000)} psi)`,
          "Burst pressure and tolerance specified per order, at a stated temperature",
          "Matching safety heads for each pressure class, cone and thread (UNF) connections",
        ]}>
        A rupture disc (also called a bursting disc) is a thin, non-reclosing membrane that bursts at its specified pressure and vents the system completely. It is ordered to a burst pressure, with a tolerance, at a stated temperature. It is held in a safety head that screws into the system. Rupture discs have no moving parts and do not leak before they burst, so they are used as the primary relief device on very high-pressure systems or as a back-up to a relief valve. Once burst, the disc must be replaced.
      </Explainer>
      <Compare />
      <Guide />
      <Quote />
      <Faq />
      <Cta />
    </MotionRoot>
  );
}
