"use client";

// Butterfly valves type page (shared TypePage design, the Needle Valves layout) with the
// family finder and size chart. Models table at ./products; each family has its own page.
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
import { T } from "@/src/app/Landing/modern/tokens";
import { Reveal, L, useInView } from "@/src/app/Common/LightMotion";
import { Kicker, H2, Lead } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { wrap } from "@/src/app/valves/_theme";
import { UI } from "@/src/theme/brand";
import TypePage from "@/src/app/_type/TypePage";
import { FAMILIES, BRAND_LOGOS } from "./families";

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

const GUIDES = [
  { label: "Butterfly valve guide", href: "/news/butterfly-valve-guide" },
  { label: "Butterfly vs ball vs gate valve", href: "/news/butterfly-valve-vs-ball-valve-vs-gate-valve" },
  { label: "Triple offset butterfly valves explained", href: "/triple-offset-butterfly-valves" },
  { label: "Cryogenic valves", href: "/cryogenic-valves" },
  { label: "Valve actuator sizing", href: "/news/valve-actuator-sizing-torque-guide" },
];

function Finder() {
  const [duty, setDuty] = React.useState(0);
  const fits = FAMILIES.filter((f) => f.duties.includes(DUTIES[duty].key));
  const chip = (on: boolean) => ({
    cursor: "pointer", fontFamily: "inherit", px: 1.5, py: 0.8, borderRadius: 999, fontSize: "0.84rem", fontWeight: on ? 700 : 600,
    border: `1px solid ${on ? T.greenDark : T.border}`, bgcolor: on ? T.greenDark : UI.white, color: on ? "#fff" : T.ink, transition: "all .15s", "&:hover": { borderColor: T.greenDark },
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
                      sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 1, pr: 1.5, borderRadius: "14px", border: `1px solid ${T.border}`, textDecoration: "none", bgcolor: UI.white, transition: "all .15s", "&:hover": { borderColor: UI.tintBorder, bgcolor: T.greenSoft }, "&:hover .arr": { bgcolor: T.green, color: UI.white } }}>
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
        <Box ref={ref} sx={{ borderRadius: "22px", bgcolor: UI.white, border: `1px solid ${T.border}`, boxShadow: T.shadow, p: { xs: 1.5, md: 2.5 } }}>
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

export default function ButterflyHub({ total }: { total: number }) {
  return (
    <TypePage config={{
      kicker: "Process valves", h1: ["Butterfly", "valves"],
      lead: "Twelve butterfly valve families from Value Valves, Mars Valves and Pietro Fiorentini: centric, double eccentric and triple offset, AWWA, marine, PTFE lined, cryogenic and damper designs, DN40 to DN2600.",
      specs: [["Models", String(total)], ["Families", String(FAMILIES.length)], ["Sizes", "DN40–DN2600"], ["Rating", "Up to ANSI 600LB"], ["Temperature", "-196°C to +760°C"], ["Brands", "Value Valves · Mars · Pietro Fiorentini"]],
      models: "/valves/industrial-valves/butterfly-valves/products", total, brands: [],
      visual: { img: FAMILIES.find((f) => f.key === "triple-offset")!.img, alt: "Value Valves triple offset butterfly valve" },
      series: {
        kicker: "Families", title: "Pick a butterfly valve family", lead: "Each one opens its own page, with every model and the full specification.",
        items: FAMILIES.map((f) => ({ key: f.key, name: f.title, brand: f.brand, logo: BRAND_LOGOS[f.brand], note: f.text, img: f.img, href: f.href, figure: f.size, side: f.rating, tags: [f.code, f.temp] })),
      },
      about: {
        title: "A butterfly valve for each duty",
        paras: [
          "A butterfly valve turns a disc a quarter turn to open or close the line. It is shorter and lighter than a gate or ball valve of the same bore, which is why it is the usual choice for water, HVAC and large pipelines. What changes between families is where the shaft sits and what the disc seals against.",
          "Centric valves (VF-7) seal against a rubber liner and cover DN40 to DN1800 for water and general service. Double eccentric valves (VF-9A) lift the disc clear of the seat, for ANSI 150LB and 300LB process service with soft, fire safe or metal seats. Triple offset valves (VF-8A) seal metal to metal up to ANSI 600LB and +760°C. Alongside them are AWWA valves to DN2600, JIS 10K marine valves, PTFE lined valves for chemicals, cryogenic valves to -196°C, dampers for ducts, and gas distribution valves from Pietro Fiorentini.",
        ],
      },
      faq: { title: "Butterfly valve questions", items: FAQ }, guides: GUIDES,
      cta: { title: "Not sure which butterfly valve?", text: "Send us the size, pressure, temperature, media and end connection, and we’ll recommend the valve and quote it." },
    }}>
      <Finder />
      <SizeChart />
    </TypePage>
  );
}
