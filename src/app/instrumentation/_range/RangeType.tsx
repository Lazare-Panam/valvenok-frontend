"use client";

// Type page for an Instrumentation-tab range (level 2 in docs/SITE-RULES.md), in the
// style of the needle valve and hydrogen valve type pages:
// hero → intro → which model for which job → series cards → (model list) → FAQ → guides → quote.
import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { MotionRoot, Words, Reveal, L, PASTELS } from "@/src/app/Common/LightMotion";
import { KeepUnits } from "@/src/app/Common/KeepUnits";
import { Kicker, H2, Lead } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { DataTable, FaqSection } from "@/src/components/ui";
import { UI, withAlpha } from "@/src/theme/brand";
import { W as wrap, btn as pillBtn, accentWord } from "@/src/app/fittings-tubing/_kit/look";
import Photo from "./Photo";

export type TypeCard = {
  title: string;
  note: string;
  img: string | null;
  href: string;
  /** Headline figure pill, e.g. "Up to 250 bar (3,626 psi)" */
  badge: string;
  brand?: { name: string; logo?: string };
  chips?: string[];
  /** e.g. "4 models" */
  count?: string;
};

export type TypeConfig = {
  kicker: string;
  h1: [string, string];
  lead: string;
  facts: [string, string][];
  image: string | null;
  imageAlt: string;
  primary: { label: string; href: string };
  intro: { kicker: string; h2: string; paras: React.ReactNode[] };
  which: { h2: string; lead: string; rows: { job: string; pick: string; href: string }[] };
  cards: { kicker: string; h2: string; lead: string; items: TypeCard[] };
  faq: { h2: string; items: { q: string; a: string; icon: SvgIconComponent }[] };
  guides: { label: string; href: string }[];
  cta: { title: string; text: string };
};

const TINTS = [L.mint, ...PASTELS.slice(1).map((p) => p.tint)];

function Hero({ c }: { c: TypeConfig }) {
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", background: `linear-gradient(120deg, ${L.mint} 0%, ${UI.white} 45%, ${PASTELS[2].tint} 100%)`, py: { xs: 5, md: 8 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1.05fr 0.95fr" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
        <Box>
          <Kicker>{c.kicker}</Kicker>
          <Box component="h1" sx={{ m: 0, mb: 2.5, fontSize: { xs: "2.3rem", sm: "2.9rem", md: "3.5rem" }, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05, color: UI.ink }}>
            <Words text={c.h1[0]} />
            <Words text={c.h1[1]} start={200} sx={accentWord} />
          </Box>
          <Lead><KeepUnits text={c.lead} /></Lead>
          <Box component="dl" sx={{ m: 0, mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)" }, gap: 1, "& > div": { p: 1.5, borderRadius: "14px", bgcolor: withAlpha(UI.white, 0.85), border: `1px solid ${UI.border}` }, "& dt": { fontSize: "0.72rem", fontWeight: 700, color: UI.muted, textTransform: "uppercase !important", letterSpacing: "0.06em" }, "& dd": { m: 0, mt: 0.25, fontSize: "0.9rem", fontWeight: 700, color: UI.ink } }}>
            {c.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd><KeepUnits text={v} /></dd>
              </div>
            ))}
          </Box>
          <Box sx={{ display: { xs: "grid", sm: "flex" }, gridTemplateColumns: "1fr", gap: 1.25, mt: 3.5 }}>
            <Box component={Link} href={c.primary.href} sx={{ ...pillBtn(true), justifyContent: "center" }}>
              {c.primary.label} <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box component={Link} href="/contact" sx={{ ...pillBtn(false), justifyContent: "center" }}>Get a quote</Box>
          </Box>
        </Box>
        <Reveal from="right">
          <Box sx={{ aspectRatio: "5 / 4", borderRadius: "28px", bgcolor: UI.white, border: `1px solid ${UI.border}`, boxShadow: UI.shadow, display: "grid", placeItems: "center", overflow: "hidden" }}>
            <Photo src={c.image} alt={c.imageAlt} size="78%" />
          </Box>
        </Reveal>
      </Box>
    </Box>
  );
}

function Intro({ c }: { c: TypeConfig }) {
  return (
    <Box component="section" id="overview" aria-labelledby="h2-intro" sx={{ py: { xs: 7, md: 10 }, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Kicker>{c.intro.kicker}</Kicker>
        <H2 id="h2-intro">{c.intro.h2}</H2>
        {c.intro.paras.map((p, i) => (
          <Box key={i} component="p" sx={{ m: 0, mt: i ? 2 : 0, maxWidth: 760, fontSize: { xs: "1rem", md: "1.06rem" }, lineHeight: 1.75, color: UI.body, "& a": { color: UI.action, fontWeight: 700 } }}>{typeof p === "string" ? <KeepUnits text={p} /> : p}</Box>
        ))}
      </Box>
    </Box>
  );
}

function Which({ c }: { c: TypeConfig }) {
  return (
    <Box component="section" id="which" aria-labelledby="h2-which" sx={{ pb: { xs: 7, md: 10 }, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 3 }}>
          <Kicker>Selector</Kicker>
          <H2 id="h2-which">{c.which.h2}</H2>
          <Lead><KeepUnits text={c.which.lead} /></Lead>
        </Box>
        <DataTable caption={c.which.h2}
          columns={[{ key: "job", label: "Your job", width: "45%" }, { key: "pick", label: "Pick" }]}
          rows={c.which.rows.map((r) => ({ id: r.job, href: r.href, job: <KeepUnits text={r.job} />, pick: <KeepUnits text={r.pick} /> }))} />
      </Box>
    </Box>
  );
}

function Cards({ c }: { c: TypeConfig }) {
  return (
    <Box component="section" id="range" aria-labelledby="h2-cards" sx={{ py: { xs: 7, md: 10 }, bgcolor: UI.surface, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 4 }}>
          <Kicker>{c.cards.kicker}</Kicker>
          <H2 id="h2-cards">{c.cards.h2}</H2>
          <Lead>{c.cards.lead}</Lead>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: `repeat(${c.cards.items.length % 4 === 0 ? 4 : c.cards.items.length <= 2 ? 2 : 3}, 1fr)` }, gap: 2 }}>
          {c.cards.items.map((s, i) => (
            <Reveal key={s.href} delay={i * 50}>
              <Box component={Link} href={s.href} sx={{ height: "100%", display: "flex", flexDirection: "column", p: 1.5, borderRadius: "22px", bgcolor: UI.white, border: `1px solid ${UI.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: UI.tintBorder, boxShadow: T.shadowHover, transform: "translateY(-3px)" } }}>
                <Box sx={{ position: "relative", aspectRatio: "4 / 3", borderRadius: "16px", bgcolor: TINTS[i % TINTS.length], display: "grid", placeItems: "center", overflow: "hidden" }}>
                  <Photo src={s.img} alt={s.title} size="74%" />
                  {s.brand && (
                    <Box sx={{ position: "absolute", top: 10, left: 10, display: "inline-flex", alignItems: "center", px: 1, py: 0.5, borderRadius: 999, bgcolor: withAlpha(UI.white, 0.92), border: `1px solid ${UI.border}` }}>
                      {s.brand.logo ? <Box component="img" src={s.brand.logo} alt={s.brand.name} sx={{ height: 14, maxWidth: 96, objectFit: "contain" }} /> : <Box component="span" sx={{ fontSize: "0.72rem", fontWeight: 800, color: UI.ink }}>{s.brand.name}</Box>}
                    </Box>
                  )}
                </Box>
                <Box sx={{ px: 1, pt: 1.75, pb: 1, display: "flex", flexDirection: "column", flex: 1 }}>
                  <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 0.75, mb: 0.75 }}>
                    <Box component="span" sx={{ px: 1.1, py: 0.35, borderRadius: 999, bgcolor: UI.tintStrong, color: UI.action, fontSize: "0.74rem", fontWeight: 800 }}><KeepUnits text={s.badge} /></Box>
                    {s.count && <Box component="span" sx={{ fontSize: "0.75rem", fontWeight: 700, color: UI.muted }}>{s.count}</Box>}
                  </Box>
                  <Box component="h3" sx={{ m: 0, mb: 0.5, fontSize: "1.1rem", fontWeight: 800, color: UI.ink, letterSpacing: "-0.01em" }}>{s.title}</Box>
                  <Box component="p" sx={{ m: 0, mb: 1.25, flex: 1, fontSize: "0.88rem", lineHeight: 1.55, color: UI.body }}><KeepUnits text={s.note} /></Box>
                  {s.chips && (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {s.chips.map((ch) => <Box key={ch} component="span" sx={{ px: 1, py: 0.3, borderRadius: 999, bgcolor: UI.surface, border: `1px solid ${UI.border}`, fontSize: "0.72rem", fontWeight: 600, color: UI.body }}><KeepUnits text={ch} /></Box>)}
                    </Box>
                  )}
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Faq({ c }: { c: TypeConfig }) {
  return <FaqSection title={c.faq.h2} items={c.faq.items.map((f) => ({ q: f.q, a: <KeepUnits text={f.a} />, text: f.a, icon: f.icon }))} />;
}

function Guides({ c }: { c: TypeConfig }) {
  if (!c.guides.length) return null;
  return (
    <Box component="section" aria-labelledby="h2-guides" sx={{ pt: { xs: 7, md: 9 } }}>
      <Box sx={wrap}>
        <Box component="h2" id="h2-guides" sx={{ m: 0, mb: 2, fontSize: { xs: "1.3rem", md: "1.55rem" }, fontWeight: 800, letterSpacing: "-0.02em", color: UI.ink }}>Guides and further reading</Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: `repeat(${Math.min(3, c.guides.length)}, 1fr)` }, gap: 1.5 }}>
          {c.guides.map((g) => (
            <Box key={g.href} component={Link} href={g.href} sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 2, borderRadius: "18px", bgcolor: UI.white, border: `1px solid ${UI.border}`, textDecoration: "none", color: UI.ink, fontWeight: 700, fontSize: "0.95rem", transition: "all .2s", "&:hover": { borderColor: UI.tintBorder, boxShadow: T.shadowHover } }}>
              <Box sx={{ flexShrink: 0, width: 40, height: 40, borderRadius: "12px", bgcolor: UI.tintStrong, color: UI.action, display: "grid", placeItems: "center" }}><MenuBookOutlinedIcon sx={{ fontSize: 21 }} /></Box>
              <Box component="span" sx={{ flex: 1 }}>{g.label}</Box>
              <ArrowForwardRoundedIcon sx={{ fontSize: 18, color: UI.action }} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Cta({ c }: { c: TypeConfig }) {
  return (
    <Box component="section" aria-labelledby="h2-cta" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        <Box sx={{ p: { xs: 3.5, md: 6 }, borderRadius: "28px", background: `linear-gradient(120deg, ${L.mint} 0%, ${PASTELS[1].tint} 55%, ${PASTELS[2].tint} 100%)`, border: `1px solid ${UI.border}`, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, justifyContent: "space-between", gap: 3 }}>
          <Box>
            <Box component="h2" id="h2-cta" sx={{ m: 0, mb: 1, fontSize: { xs: "1.6rem", md: "2.2rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: UI.ink }}>{c.cta.title}</Box>
            <Box component="p" sx={{ m: 0, maxWidth: 620, lineHeight: 1.7, color: UI.body }}><KeepUnits text={c.cta.text} /></Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", flexShrink: 0 }}>
            <Box component={Link} href="/contact" sx={pillBtn(true)}>Request a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
            <Box component={Link} href={c.primary.href} sx={pillBtn(false)}>{c.primary.label}</Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

/** `list` is an optional model list rendered between the cards and the FAQ */
export default function RangeType({ config: c, list }: { config: TypeConfig; list?: React.ReactNode }) {
  return (
    <MotionRoot sx={{ ...textReset, bgcolor: UI.white }}>
      <Hero c={c} />
      <Intro c={c} />
      <Which c={c} />
      <Cards c={c} />
      {list}
      <Faq c={c} />
      <Guides c={c} />
      <Cta c={c} />
    </MotionRoot>
  );
}
