"use client";

// Butterfly valves type page, in the Hydrogen Valves section style: hero with every
// family, overview, "which family for which job" finder, family cards with brand
// badges, size chart, guides, FAQ with icons (+ FAQPage JSON-LD), quote CTA.
// Families and their figures: ./families.ts.

import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import AcUnitOutlinedIcon from "@mui/icons-material/AcUnitOutlined";
import SettingsInputComponentOutlinedIcon from "@mui/icons-material/SettingsInputComponentOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { MotionRoot, Words, Reveal, gradientText, L, useInView } from "@/src/app/Common/LightMotion";
import { wrap, Kicker, H2, Lead, pillBtn } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { FAMILIES, BRAND_LOGOS, type Family } from "./families";

const STATS = [
  { value: String(FAMILIES.length), unit: "families", label: "Centric to triple offset, lined, marine and cryogenic" },
  { value: "DN40", unit: "–2600", label: "Size range across the families" },
  { value: "-196", unit: "°C", label: "Lowest rated (cryogenic butt-welded range)" },
  { value: "3", unit: "brands", label: "Value Valves, Mars Valves, Pietro Fiorentini" },
];

// Finder: what the valve is for → the families that fit
const DUTIES = [
  { key: "water", label: "Water, HVAC, general" },
  { key: "large", label: "Large water mains (AWWA)" },
  { key: "process", label: "Process, ANSI class" },
  { key: "steam", label: "High temperature" },
  { key: "fire", label: "Fire safe" },
  { key: "cryogenic", label: "LNG and liquid gases" },
  { key: "chemical", label: "Aggressive chemicals" },
  { key: "marine", label: "Ships and marine" },
  { key: "gas", label: "Gas distribution" },
  { key: "duct", label: "Air and flue gas ducts" },
  { key: "jacket", label: "Condensation or freezing" },
];

const FAQ = [
  { q: "Centric, double eccentric or triple offset?", a: "Centric valves (VF-7) have a rubber seat and suit water, HVAC and general service up to 16 bar. Double eccentric valves (VF-9A) lift the disc off the seat as they open, take PTFE or metal seats and suit ANSI 150LB and 300LB process service up to +500°C. Triple offset valves (VF-8A) are metal or laminated seated, up to ANSI 600LB and +760°C, and fire safe.", icon: CompareArrowsOutlinedIcon },
  { q: "Wafer, lug or flanged?", a: "A wafer valve clamps between two pipe flanges and is the lightest. A lug valve has threaded lugs, so it can close a line with the downstream pipe removed (dead-end service). Flanged and double flanged valves bolt to each flange and suit large bores, such as the AWWA VF-264.", icon: LayersOutlinedIcon },
  { q: "Which butterfly valves suit LNG or liquid nitrogen?", a: "The cryogenic butt-welded range (VF-923AL, VF-925AL, VF-926AL, VF-875L, VF-876L) is tested to BS 6364 at -196°C. The VF-8A triple offset cryogenic variant goes down to -100°C only.", icon: AcUnitOutlinedIcon },
  { q: "Can you supply them with actuators?", a: "Yes. The Value Valves ranges have an ISO 5211 top, so pneumatic, electric, hydraulic or gearbox operators fit directly. Tell us the operator you need when you ask for a quote.", icon: SettingsInputComponentOutlinedIcon },
  { q: "Can I buy online?", a: "The VF-730A centric and VF-910A double eccentric wafer valves have list prices by size and can go in the basket. Every other model is quoted: send the size, class, seat and end connection.", icon: ShoppingCartOutlinedIcon },
];

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const GUIDES = [
  { label: "Butterfly valve guide", href: "/news/butterfly-valve-guide" },
  { label: "Butterfly vs ball vs gate valve", href: "/news/butterfly-valve-vs-ball-valve-vs-gate-valve" },
  { label: "Triple offset butterfly valves explained", href: "/triple-offset-butterfly-valves" },
  { label: "Cryogenic valves", href: "/cryogenic-valves" },
  { label: "Valve actuator sizing", href: "/news/valve-actuator-sizing-torque-guide" },
];

function Badge({ brand, h = 18 }: { brand: Family["brand"]; h?: number }) {
  return (
    <Box sx={{ display: "inline-flex", alignItems: "center", px: 1, py: 0.5, borderRadius: 999, bgcolor: "#fff", boxShadow: "0 1px 4px rgba(14,27,18,0.08)" }}>
      <Box component="img" src={BRAND_LOGOS[brand]} alt={brand} title={brand} sx={{ height: h, maxWidth: 96, width: "auto", objectFit: "contain", display: "block" }} />
    </Box>
  );
}

function Hero() {
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #EEF9EA 0%, #F7FBF5 55%, #FFFFFF 100%)", pt: { xs: 5, md: 8 }, pb: { xs: 5, md: 7 } }}>
      <Box aria-hidden sx={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(46,139,30,0.10) 1px, transparent 1px)", backgroundSize: "22px 22px", maskImage: "linear-gradient(180deg, black, transparent 80%)", pointerEvents: "none" }} />
      <Box sx={{ ...wrap, position: "relative", textAlign: "center" }}>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Kicker>Industrial valves</Kicker>
        </Box>
        <Box component="h1" sx={{ m: 0, mb: 2, fontSize: { xs: "2.4rem", sm: "3.2rem", md: "4.2rem" }, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.02, color: T.ink }}>
          <Words text="Butterfly" />
          <Words text="Valves" start={200} sx={gradientText} />
        </Box>
        <Box component="p" sx={{ m: 0, mx: "auto", maxWidth: 720, fontSize: { xs: "1rem", md: "1.12rem" }, lineHeight: 1.7, color: T.body }}>
          Twelve butterfly valve families from Value Valves, Mars Valves and Pietro Fiorentini: centric, double eccentric and triple offset, AWWA, marine, PTFE lined, cryogenic and damper designs, DN40 to DN2600.
        </Box>
        <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 1.25, mt: 3.5 }}>
          <Box component="a" href="#finder" sx={pillBtn(true)}>Help me choose <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
          <Box component={Link} href="/contact" sx={pillBtn(false)}>Get a quote</Box>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 1, mt: 2.5 }}>
          {(Object.keys(BRAND_LOGOS) as Family["brand"][]).map((b) => <Badge key={b} brand={b} h={20} />)}
        </Box>
      </Box>

      {/* Product strip: every family, one tap to its page */}
      <Box sx={{ position: "relative", mt: { xs: 4.5, md: 6 }, maxWidth: 1400, mx: "auto", px: { xs: 0, md: 4 } }}>
        <Box sx={{ display: "flex", gap: { xs: 1, md: 1.5 }, justifyContent: { xl: "center" }, overflowX: "auto", px: { xs: 2, md: 0 }, pb: 1, scrollSnapType: "x mandatory", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }}>
          {FAMILIES.map((f, i) => (
            <Box key={f.key} component={Link} href={f.href}
              sx={{ flexShrink: 0, width: { xs: 108, md: 112 }, scrollSnapAlign: "start", textAlign: "center", textDecoration: "none", animation: `wordIn .6s cubic-bezier(.2,.8,.2,1) ${300 + i * 50}ms both`, "&:hover .ph": { transform: "translateY(-6px)", boxShadow: T.shadowHover, borderColor: "#BFE5B3" }, "&:hover .nm": { color: T.greenDark } }}>
              <Box className="ph" sx={{ mx: "auto", width: { xs: 92, md: 100 }, height: { xs: 92, md: 100 }, borderRadius: "50%", bgcolor: "#fff", border: "1px solid #DCEBD6", boxShadow: T.shadow, display: "grid", placeItems: "center", overflow: "hidden", transition: "all .25s" }}>
                <Box component="img" src={f.img} alt={f.title} loading="eager" sx={{ width: "72%", height: "72%", objectFit: "contain", mixBlendMode: "multiply" }} />
              </Box>
              <Box className="nm" sx={{ mt: 1.25, fontSize: "0.8rem", fontWeight: 700, color: T.ink, lineHeight: 1.25, transition: "color .2s" }}>{f.title}</Box>
              <Box sx={{ mt: 0.25, fontSize: "0.72rem", color: T.muted }}>{f.size}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Stats() {
  return (
    <Box sx={{ ...wrap, mt: { xs: 1, md: 2 }, position: "relative", zIndex: 1 }}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: { xs: 1.5, md: 2 } }}>
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 90}>
            <Box sx={{ height: "100%", boxSizing: "border-box", p: { xs: 2, md: 3 }, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, borderTop: `4px solid ${[L.lime, L.sky, L.sun, "rgba(183,166,240,0.6)"][i]}` }}>
              <Box sx={{ fontSize: { xs: "1.6rem", md: "2.2rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink, lineHeight: 1.1 }}>
                {s.value}
                <Box component="span" sx={{ fontSize: "0.5em", ml: 0.5, color: T.greenDark }}>{s.unit}</Box>
              </Box>
              <Box component="p" sx={{ m: 0, mt: 0.75, fontSize: "0.85rem", color: T.body, lineHeight: 1.4 }}>{s.label}</Box>
            </Box>
          </Reveal>
        ))}
      </Box>
    </Box>
  );
}

function Intro() {
  return (
    <Box component="section" aria-labelledby="h2-intro" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1fr 1fr" }, gap: { xs: 3, md: 7 }, alignItems: "center" }}>
        <Box>
          <Kicker>Overview</Kicker>
          <H2 id="h2-intro">A Butterfly Valve For Each Duty</H2>
          <Box component="p" sx={{ m: 0, mb: 2, fontSize: "1rem", lineHeight: 1.75, color: T.body }}>
            A butterfly valve turns a disc a quarter turn to open or close the line. It is shorter and lighter than a gate or ball valve of the same bore, which is why it is the usual choice for water, HVAC and large pipelines. What changes between families is where the shaft sits and what the disc seals against.
          </Box>
          <Box component="p" sx={{ m: 0, mb: 2, fontSize: "1rem", lineHeight: 1.75, color: T.body }}>
            Centric valves (VF-7) seal against a rubber liner and cover DN40 to DN1800 for water and general service. Double eccentric valves (VF-9A) lift the disc clear of the seat, for ANSI 150LB and 300LB process service with soft, fire safe or metal seats. Triple offset valves (VF-8A) seal metal to metal up to ANSI 600LB and +760°C. Alongside them are AWWA valves to DN2600, JIS 10K marine valves, PTFE lined valves for chemicals, cryogenic valves to -196°C, dampers for ducts, and gas distribution valves from Pietro Fiorentini.
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
            {GUIDES.slice(0, 2).map((g) => (
              <Box key={g.href} component={Link} href={g.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: "0.92rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                {g.label} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
              </Box>
            ))}
          </Box>
        </Box>
        <Reveal from="right">
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5 }}>
            {FAMILIES.slice(0, 4).map((f) => (
              <Box key={f.key} component={Link} href={f.href} sx={{ position: "relative", aspectRatio: "1 / 1", borderRadius: "22px", bgcolor: L.mint, border: `1px solid ${T.border}`, display: "grid", placeItems: "center", textDecoration: "none", "&:hover": { boxShadow: T.shadowHover } }}>
                <Box component="img" src={f.img} alt={f.title} loading="lazy" sx={{ width: "66%", height: "66%", objectFit: "contain", mixBlendMode: "multiply" }} />
                <Box sx={{ position: "absolute", bottom: 10, left: 10, right: 10, fontSize: "0.8rem", fontWeight: 800, color: T.ink, textAlign: "center" }}>{f.code}</Box>
              </Box>
            ))}
          </Box>
        </Reveal>
      </Box>
    </Box>
  );
}

function Finder() {
  const [duty, setDuty] = React.useState(0);
  const fits = FAMILIES.filter((f) => f.duties.includes(DUTIES[duty].key));
  const chip = (on: boolean) => ({
    cursor: "pointer", fontFamily: "inherit", px: 1.5, py: 0.8, borderRadius: 999, fontSize: "0.84rem", fontWeight: on ? 700 : 600,
    border: `1px solid ${on ? T.greenDark : T.border}`, bgcolor: on ? T.greenDark : "#fff", color: on ? "#fff" : T.ink, transition: "all .15s", "&:hover": { borderColor: T.greenDark },
  });
  return (
    <Box component="section" id="finder" aria-labelledby="h2-finder" sx={{ py: { xs: 7, md: 10 }, bgcolor: T.surface, scrollMarginTop: 140 }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "0.8fr 1.2fr" }, gap: { xs: 3, md: 7 }, alignItems: "center" }}>
        <Box>
          <Kicker>Which family for which job</Kicker>
          <H2 id="h2-finder">Not Sure Which Butterfly Valve?</H2>
          <Lead>Pick what the valve is for. We’ll point you to the families that fit, with their size range and rating.</Lead>
        </Box>
        <Reveal from="right">
          <Box sx={{ p: "2px", borderRadius: "26px", background: "linear-gradient(120deg, #9BE38A, #A9DCF7, #FFE08A, #C9B9F2, #9BE38A)", backgroundSize: "300% 300%", animation: "bgShift 8s ease infinite", boxShadow: "0 30px 70px -20px rgba(46,139,30,0.25)" }}>
            <Box sx={{ bgcolor: "rgba(255,255,255,0.98)", borderRadius: "24px", p: { xs: 2.5, md: 3.5 } }}>
              <Box sx={{ fontSize: "0.85rem", fontWeight: 700, color: T.ink, mb: 1 }}>What is the valve for?</Box>
              <Box role="group" aria-label="Duty" sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mb: 2.5 }}>
                {DUTIES.map((d, i) => (
                  <Box key={d.key} component="button" type="button" aria-pressed={i === duty} onClick={() => setDuty(i)} sx={chip(i === duty)}>{d.label}</Box>
                ))}
              </Box>
              <Box aria-live="polite" sx={{ borderTop: `1px solid ${T.border}`, pt: 2 }}>
                <Box sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.muted, mb: 1.25 }}>{fits.length === 1 ? "Start with" : "Good options"}</Box>
                <Box sx={{ display: "grid", gap: 1 }}>
                  {fits.map((f) => (
                    <Box key={f.key} component={Link} href={f.href}
                      sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 1, pr: 1.5, borderRadius: "14px", border: `1px solid ${T.border}`, textDecoration: "none", bgcolor: "#fff", transition: "all .15s", "&:hover": { borderColor: "#BFE5B3", bgcolor: T.greenSoft }, "&:hover .arr": { bgcolor: T.green, color: T.greenDeep } }}>
                      <Box sx={{ flexShrink: 0, width: 56, height: 56, borderRadius: "12px", bgcolor: T.surface, display: "grid", placeItems: "center", overflow: "hidden" }}>
                        <Box component="img" src={f.img} alt={f.title} sx={{ width: "80%", height: "80%", objectFit: "contain", mixBlendMode: "multiply" }} />
                      </Box>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Box sx={{ fontWeight: 800, color: T.ink, fontSize: "0.95rem" }}>{f.title}</Box>
                        <Box sx={{ fontSize: "0.8rem", color: T.body }}>{f.size} · {f.rating} · {f.brand}</Box>
                      </Box>
                      <Box className="arr" sx={{ flexShrink: 0, width: 30, height: 30, borderRadius: "50%", border: `1px solid ${T.border}`, display: "grid", placeItems: "center", color: T.ink, transition: "all .15s" }}>
                        <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Reveal>
      </Box>
    </Box>
  );
}

function Families() {
  return (
    <Box component="section" id="families" aria-labelledby="h2-families" sx={{ py: { xs: 7, md: 10 }, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
          <Kicker>Families</Kicker>
          <H2 id="h2-families">Every Butterfly Valve We Supply</H2>
          <Lead center>Pick a family to see every model, with the full specification and a product page for each.</Lead>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: { xs: 1.25, md: 2.5 } }}>
          {FAMILIES.map((f, i) => (
            <Reveal key={f.key} delay={(i % 4) * 70}>
              <Box component={Link} href={f.href}
                sx={{ display: "flex", flexDirection: "column", height: "100%", boxSizing: "border-box", borderRadius: { xs: "16px", sm: "22px" }, bgcolor: "#fff", border: `1px solid ${T.border}`, overflow: "hidden", textDecoration: "none", color: "inherit", transition: "transform .25s, box-shadow .25s, border-color .25s", "&:hover": { transform: "translateY(-4px)", boxShadow: T.shadowHover, borderColor: "#CFEBC6" }, "&:hover .go": { bgcolor: T.green, color: T.greenDeep }, "&:hover img.ph": { transform: "scale(1.06)" } }}>
                <Box sx={{ position: "relative", height: { xs: 118, sm: 190 }, bgcolor: L.mint, display: "grid", placeItems: "center", overflow: "hidden" }}>
                  <Box className="ph" component="img" src={f.img} alt={f.title} loading="lazy" sx={{ maxWidth: "70%", maxHeight: "78%", objectFit: "contain", mixBlendMode: "multiply", transition: "transform .4s" }} />
                  <Box sx={{ position: "absolute", top: 12, left: 12 }}><Badge brand={f.brand} /></Box>
                  <Box sx={{ position: "absolute", top: 12, right: 12, px: 1, py: 0.3, borderRadius: 999, bgcolor: T.ink, color: "#fff", fontSize: "0.7rem", fontWeight: 800 }}>{f.code}</Box>
                </Box>
                <Box sx={{ p: { xs: 1.5, sm: 2.5 }, display: "flex", flexDirection: "column", flex: 1 }}>
                  <Box component="h3" sx={{ m: 0, mb: 0.75, fontSize: { xs: "0.92rem", sm: "1.1rem" }, lineHeight: 1.25, fontWeight: 800, color: T.ink, letterSpacing: "-0.01em" }}>{f.title}</Box>
                  <Box component="p" sx={{ m: 0, mb: { xs: 1.25, sm: 2 }, fontSize: { xs: "0.78rem", sm: "0.9rem" }, lineHeight: 1.5, color: T.body, flex: 1 }}>{f.text}</Box>
                  <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                    <Box component="span" sx={{ px: 1.25, py: 0.5, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: { xs: "0.7rem", sm: "0.78rem" }, fontWeight: 700, whiteSpace: "nowrap" }}>{f.size}</Box>
                    <Box className="go" component="span" sx={{ display: { xs: "none", sm: "inline-flex" }, alignItems: "center", gap: 0.5, whiteSpace: "nowrap", px: 1.5, py: 0.6, borderRadius: 999, border: `1px solid ${T.border}`, fontSize: "0.82rem", fontWeight: 700, color: T.ink, transition: "all .2s" }}>
                      View range <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
                    </Box>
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

// Size chart on a log scale, DN25 to DN2600
const LO = 25, HI = 2600;
// Rounded so server and browser produce the same style (Math.log can differ in the last digit → hydration mismatch)
const pos = (n: number) => Math.round((Math.log(n / LO) / Math.log(HI / LO)) * 10000) / 100;
const TICKS = [50, 100, 300, 600, 1200, 2600];

function SizeChart() {
  const [ref, on] = useInView<HTMLDivElement>(0.15);
  return (
    <Box component="section" aria-labelledby="h2-sizes" sx={{ py: { xs: 7, md: 10 }, bgcolor: T.surface }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 4 }}>
          <Kicker>Size ranges</Kicker>
          <H2 id="h2-sizes">How Big Does Each Family Go?</H2>
          <Lead>Each bar shows the size range of the family, DN25 to DN2600 on a log scale. Ratings and temperatures are on the right.</Lead>
        </Box>
        <Box ref={ref} sx={{ borderRadius: "22px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, p: { xs: 1.5, md: 2.5 } }}>
          <Box sx={{ display: { xs: "none", md: "grid" }, gridTemplateColumns: "280px 1fr 240px", gap: 3, px: 1.5, pb: 1.25, borderBottom: `1px solid ${T.border}` }}>
            <Box />
            <Box sx={{ position: "relative", height: 18 }}>
              {TICKS.map((t) => (
                <Box key={t} component="span" sx={{ position: "absolute", left: `${pos(t)}%`, transform: t === HI ? "translateX(-100%)" : "translateX(-50%)", fontSize: "0.72rem", fontWeight: 600, color: T.muted, whiteSpace: "nowrap" }}>DN{t}</Box>
              ))}
            </Box>
            <Box sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: T.muted, textAlign: "right" }}>Rating · temperature</Box>
          </Box>
          {FAMILIES.map((f, i) => (
            <Box key={f.key} component={Link} href={f.href}
              sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "280px 1fr 240px" }, gap: { xs: 0.75, md: 3 }, alignItems: "center", px: 1.5, py: { xs: 1.5, md: 1.25 }, borderRadius: "14px", textDecoration: "none", transition: "background-color .15s", "&:hover": { bgcolor: T.greenSoft }, "&:hover .ttl": { color: T.greenDark } }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, minWidth: 0 }}>
                <Box component="img" src={BRAND_LOGOS[f.brand]} alt={f.brand} sx={{ height: 16, width: 54, objectFit: "contain", flexShrink: 0 }} />
                <Box className="ttl" sx={{ fontWeight: 800, color: T.ink, fontSize: "0.92rem", transition: "color .15s" }}>{f.title}</Box>
              </Box>
              <Box>
                <Box sx={{ position: "relative", height: 12, borderRadius: 999, bgcolor: "#EEF2EF", overflow: "hidden" }}>
                  <Box sx={{ position: "absolute", top: 0, bottom: 0, left: `${pos(f.dn[0])}%`, width: on ? `${Math.max(pos(f.dn[1]) - pos(f.dn[0]), 1.5)}%` : 0, borderRadius: 999, background: `linear-gradient(90deg, #B8EAA8, ${T.green})`, transition: `width 1s cubic-bezier(.2,.8,.2,1) ${i * 70}ms` }} />
                </Box>
                <Box sx={{ mt: 0.4, fontSize: "0.76rem", fontWeight: 700, color: T.ink }}>{f.size}</Box>
              </Box>
              <Box sx={{ fontSize: "0.8rem", color: T.body, textAlign: { md: "right" } }}>{f.rating} · {f.temp}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Guides() {
  return (
    <Box component="section" aria-labelledby="h2-guides" sx={{ py: { xs: 7, md: 9 } }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 3 }}>
          <Kicker>Guides</Kicker>
          <H2 id="h2-guides">Read Before You Choose</H2>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(5, 1fr)" }, gap: 1.5 }}>
          {GUIDES.map((g, i) => (
            <Box key={g.href} component={Link} href={g.href} sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 2, p: 2.25, minHeight: 110, borderRadius: "18px", border: `1px solid ${T.border}`, background: ["linear-gradient(135deg, #EEF9EA 0%, #FFFFFF 100%)", "linear-gradient(135deg, #EAF4FF 0%, #FFFFFF 100%)", "linear-gradient(135deg, #FFF7E6 0%, #FFFFFF 100%)", "linear-gradient(135deg, #F3EEFF 0%, #FFFFFF 100%)"][i % 4], textDecoration: "none", "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadowHover } }}>
              <Box sx={{ fontWeight: 800, color: T.ink, fontSize: "0.98rem", lineHeight: 1.3 }}>{g.label}</Box>
              <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: "0.82rem", fontWeight: 700, color: T.greenDark }}>Read <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} /></Box>
            </Box>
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
          <H2 id="h2-faq">Butterfly Valve Questions</H2>
        </Box>
        <Box sx={{ display: "grid", gap: 1.25 }}>
          {FAQ.map((f, i) => (
            <Box component="details" key={f.q} open={i === 0}
              sx={{ borderRadius: "16px", bgcolor: "#fff", border: `1px solid ${T.border}`, "& summary": { listStyle: "none", cursor: "pointer", px: 2.5, py: 2, fontWeight: 700, color: T.ink, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 }, "& summary::-webkit-details-marker": { display: "none" }, "& summary::after": { content: '"+"', flexShrink: 0, width: 28, height: 28, borderRadius: "50%", bgcolor: T.greenSoft, color: T.greenDark, fontWeight: 800, display: "grid", placeItems: "center", lineHeight: "28px", textAlign: "center" }, "&[open] summary::after": { content: '"–"' } }}>
              <Box component="summary">
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.75 }}>
                  <Box sx={{ flexShrink: 0, width: 40, height: 40, borderRadius: "12px", bgcolor: T.greenSoft, color: T.greenDark, display: "grid", placeItems: "center" }}>
                    {React.createElement(f.icon, { sx: { fontSize: 21 } })}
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
            <Box component="h2" id="h2-cta" sx={{ m: 0, mb: 1, fontSize: { xs: "1.6rem", md: "2.2rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink }}>Not Sure Which Butterfly Valve?</Box>
            <Box component="p" sx={{ m: 0, maxWidth: 620, lineHeight: 1.7, color: T.body }}>
              Send us the size, pressure, temperature, media and end connection, and we’ll recommend the valve and quote it.
            </Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", flexShrink: 0 }}>
            <Box component={Link} href="/contact" sx={pillBtn(true)}>Get a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
            <Box component={Link} href="/quick-order" sx={pillBtn(false)}>Quick Order</Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function ButterflyHub() {
  return (
    <MotionRoot sx={{ ...textReset, bgcolor: "#fff" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <Hero />
      <Stats />
      <Intro />
      <Finder />
      <Families />
      <SizeChart />
      <Guides />
      <Faq />
      <Cta />
    </MotionRoot>
  );
}
