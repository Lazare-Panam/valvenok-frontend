"use client";

// Builds a butterfly valve series page (SeriesView) from the series' catalogue data:
// hero with the photo, a size ladder of every model (each links to its product page),
// a "how it's built" band from the catalogue features, an overview, the full spec
// table, the other butterfly families, FAQ with icons (+ FAQPage JSON-LD) and a quote CTA.
import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { T } from "@/src/app/Landing/modern/tokens";
import { Reveal, L } from "@/src/app/Common/LightMotion";
import { wrap, Kicker, H2, Lead } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { KeepUnits } from "@/src/app/Common/KeepUnits";
import SeriesView, { type SeriesDef, type Rung } from "./SeriesView";
import { FAMILIES, BRAND_LOGOS } from "./families";
import type { BItem } from "./types";
import { clean } from "./helpers";

export type SeriesSrc = {
  key: string; // FAMILIES key, to leave this series out of "other families"
  kicker: string;
  h1: [string, string];
  lead: string;
  overview: string[]; // ~150 words in 1–3 paragraphs
  heroSpecs: [string, string][]; // 6 tiles
  techSpecs: { label: string; value: string }[]; // full table from the catalogue
  features: { title: string; body: string }[];
  image: string;
  imageAlt: string;
  catalog: string;
  productsHref: string;
  items: BItem[];
  ladder: { title: string; lead: string; tabKey?: string; tabs?: string[]; dn: (i: BItem) => [number, number]; range: (i: BItem) => string; side: (i: BItem) => string; chips: (i: BItem) => string[] };
  faq: { q: string; a: string; icon: SvgIconComponent }[];
  cta: { title: string; body: string };
  guides?: { label: string; href: string }[];
};

function HeroPhoto({ s }: { s: SeriesSrc }) {
  return (
    <Box sx={{ position: "relative", borderRadius: "20px", bgcolor: "#fff", display: "grid", placeItems: "center", aspectRatio: "4 / 3", overflow: "hidden" }}>
      <Box component="img" src={s.image} alt={s.imageAlt} sx={{ width: "82%", height: "82%", objectFit: "contain", mixBlendMode: "multiply" }} />
      <Box component="img" src={BRAND_LOGOS["Value Valves"]} alt="Value Valves" sx={{ position: "absolute", top: 8, left: 8, height: 30, width: "auto" }} />
      <Box sx={{ position: "absolute", bottom: 8, left: 8, right: 8, display: "flex", flexWrap: "wrap", gap: 0.75, justifyContent: "center" }}>
        {s.heroSpecs.slice(0, 3).map(([, v]) => (
          <Box key={v} component="span" sx={{ px: 1.25, py: 0.4, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: "0.78rem", fontWeight: 800 }}><KeepUnits text={v} /></Box>
        ))}
      </Box>
    </Box>
  );
}

function Extras({ s }: { s: SeriesSrc }) {
  const others = FAMILIES.filter((f) => f.key !== s.key).slice(0, 8);
  return (
    <>
      {/* Overview + full specification */}
      <Box component="section" aria-labelledby="h2-overview" sx={{ pb: { xs: 7, md: 10 } }}>
        <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "0.9fr 1.1fr" }, gap: { xs: 4, md: 7 }, alignItems: "start" }}>
          <Box>
            <Kicker>Overview</Kicker>
            <H2 id="h2-overview">About The Series</H2>
            {s.overview.map((p) => (
              <Box key={p.slice(0, 24)} component="p" sx={{ m: 0, mb: 2, fontSize: "1rem", lineHeight: 1.75, color: T.body }}>{p}</Box>
            ))}
            {s.guides && (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mt: 1 }}>
                {s.guides.map((g) => (
                  <Box key={g.href} component={Link} href={g.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: "0.92rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                    {g.label} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
                  </Box>
                ))}
              </Box>
            )}
          </Box>
          <Box>
            <Box component="h3" sx={{ m: 0, mb: 1.5, fontSize: "1.2rem", fontWeight: 800, color: T.ink }}>Full Specification</Box>
            <Box component="dl" sx={{
              m: 0, borderRadius: "18px", border: `1px solid ${T.border}`, overflow: "hidden", bgcolor: "#fff",
              "& > div": { display: "grid", gridTemplateColumns: { xs: "130px 1fr", sm: "190px 1fr" }, borderTop: `1px solid ${T.border}` },
              "& > div:first-of-type": { borderTop: 0 },
              "& > div:nth-of-type(odd)": { bgcolor: "#FAFCFA" },
              "& dt": { px: 2, py: 1.3, fontSize: "0.85rem", fontWeight: 600, color: T.body },
              "& dd": { m: 0, px: 2, py: 1.3, fontSize: "0.9rem", fontWeight: 700, color: T.ink },
            }}>
              {s.techSpecs.map((r) => <div key={r.label}><dt>{r.label}</dt><dd><KeepUnits text={clean(r.value)} /></dd></div>)}
            </Box>
          </Box>
        </Box>
      </Box>

      {/* The rest of the catalogue features */}
      {s.features.length > 6 && (
        <Box component="section" aria-labelledby="h2-features" sx={{ pb: { xs: 7, md: 10 } }}>
          <Box sx={wrap}>
            <Box sx={{ mb: 3 }}>
              <Kicker>Design details</Kicker>
              <H2 id="h2-features">More From The Catalogue</H2>
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(3, 1fr)" }, gap: 2 }}>
              {s.features.slice(6).map((f, i) => (
                <Reveal key={f.title} delay={(i % 3) * 70}>
                  <Box sx={{ height: "100%", boxSizing: "border-box", p: 2.5, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}`, borderTop: `4px solid ${[L.lime, L.sky, L.sun][i % 3]}` }}>
                    <Box component="h3" sx={{ m: 0, mb: 0.75, fontSize: "1.02rem", fontWeight: 800, color: T.ink }}>{f.title}</Box>
                    <Box component="p" sx={{ m: 0, fontSize: "0.9rem", lineHeight: 1.6, color: T.body }}><KeepUnits text={clean(f.body)} /></Box>
                  </Box>
                </Reveal>
              ))}
            </Box>
          </Box>
        </Box>
      )}

      {/* Other butterfly families */}
      <Box component="section" aria-labelledby="h2-other" sx={{ py: { xs: 7, md: 9 }, bgcolor: T.surface }}>
        <Box sx={wrap}>
          <Box sx={{ mb: 3 }}>
            <Kicker>Butterfly valves</Kicker>
            <H2 id="h2-other">Other Butterfly Valve Families</H2>
            <Lead>Need a different class, seat or end connection? Every family links to its own models.</Lead>
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: { xs: 1.25, md: 2 } }}>
            {others.map((f) => (
              <Box key={f.key} component={Link} href={f.href} sx={{ display: "flex", flexDirection: "column", borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${T.border}`, overflow: "hidden", textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadowHover, transform: "translateY(-2px)" } }}>
                <Box sx={{ position: "relative", height: { xs: 96, md: 130 }, bgcolor: L.mint, display: "grid", placeItems: "center" }}>
                  <Box component="img" src={f.img} alt={f.title} loading="lazy" sx={{ maxWidth: "62%", maxHeight: "78%", objectFit: "contain", mixBlendMode: "multiply" }} />
                  <Box sx={{ position: "absolute", top: 8, left: 8, px: 1, py: 0.4, borderRadius: 999, bgcolor: "#fff", display: "flex" }}>
                    <Box component="img" src={BRAND_LOGOS[f.brand]} alt={f.brand} sx={{ height: 16, width: "auto" }} />
                  </Box>
                </Box>
                <Box sx={{ p: 1.5 }}>
                  <Box sx={{ fontSize: "0.92rem", fontWeight: 800, color: T.ink, lineHeight: 1.3 }}>{f.title}</Box>
                  <Box sx={{ mt: 0.5, fontSize: "0.78rem", fontWeight: 700, color: T.greenDark }}>{f.size}</Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default function ButterflySeries({ s }: { s: SeriesSrc }) {
  const L2 = s.ladder;
  const rungs: Rung[] = s.items.map((i) => {
    const [lo, hi] = L2.dn(i);
    return { code: i.model, tab: L2.tabKey ? i.facets[L2.tabKey] : "All", name: i.sub, note: clean(i.points?.[0] ?? i.rfq.description), lo, hi, range: L2.range(i), side: L2.side(i), chips: L2.chips(i), href: i.href ?? s.productsHref };
  });
  const max = Math.max(...rungs.map((r) => r.hi));
  const def: SeriesDef = {
    kicker: s.kicker,
    h1: s.h1,
    lead: s.lead,
    specs: s.heroSpecs,
    total: s.items.length,
    productsHref: s.productsHref,
    catalog: s.catalog,
    image: s.image,
    imageAlt: s.imageAlt,
    howTitle: "Value Valves catalogue range",
    how: <HeroPhoto s={s} />,
    ladder: {
      kicker: "Models",
      title: L2.title,
      lead: L2.lead,
      tabs: L2.tabs?.map((t) => ({ k: t, label: t })),
      rungs,
      max,
      logFrom: 25,
    },
    build: { title: "How it’s built", image: s.image, imageAlt: s.imageAlt, points: s.features.slice(0, 6).map((f) => [f.title, clean(f.body)]) },
    extra: <Extras s={s} />,
    faqTitle: "Common questions",
    faq: s.faq,
    cta: s.cta,
    brand: "Value Valves",
  };
  return <SeriesView def={def} />;
}
