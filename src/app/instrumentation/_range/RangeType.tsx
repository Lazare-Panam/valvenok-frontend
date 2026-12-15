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
import { MotionRoot, Words, Reveal, gradientText, L } from "@/src/app/Common/LightMotion";
import { KeepUnits } from "@/src/app/Common/KeepUnits";
import { wrap, Kicker, H2, Lead, pillBtn } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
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

const TINTS = [L.mint, "#EAF4FF", "#FFF7DD", "#F3EEFF", "#E6F6FA"];

function Hero({ c }: { c: TypeConfig }) {
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", background: `linear-gradient(120deg, ${L.mint} 0%, #FFFFFF 45%, #FFF7E6 100%)`, py: { xs: 5, md: 8 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1.05fr 0.95fr" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
        <Box>
          <Kicker>{c.kicker}</Kicker>
          <Box component="h1" sx={{ m: 0, mb: 2.5, fontSize: { xs: "2.3rem", sm: "2.9rem", md: "3.5rem" }, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05, color: T.ink }}>
            <Words text={c.h1[0]} />
            <Words text={c.h1[1]} start={200} sx={gradientText} />
          </Box>
          <Lead><KeepUnits text={c.lead} /></Lead>
          <Box component="dl" sx={{ m: 0, mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)" }, gap: 1, "& > div": { p: 1.5, borderRadius: "14px", bgcolor: "rgba(255,255,255,0.85)", border: `1px solid ${T.border}` }, "& dt": { fontSize: "0.72rem", fontWeight: 700, color: T.muted, textTransform: "uppercase !important", letterSpacing: "0.06em" }, "& dd": { m: 0, mt: 0.25, fontSize: "0.9rem", fontWeight: 700, color: T.ink } }}>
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
          <Box sx={{ aspectRatio: "5 / 4", borderRadius: "28px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, display: "grid", placeItems: "center", overflow: "hidden" }}>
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
      <Box sx={{ ...wrap, maxWidth: 900 }}>
        <Kicker>{c.intro.kicker}</Kicker>
        <H2 id="h2-intro">{c.intro.h2}</H2>
        {c.intro.paras.map((p, i) => (
          <Box key={i} component="p" sx={{ m: 0, mt: i ? 2 : 0, fontSize: { xs: "1rem", md: "1.06rem" }, lineHeight: 1.75, color: T.body, "& a": { color: T.greenDark, fontWeight: 700 } }}>{typeof p === "string" ? <KeepUnits text={p} /> : p}</Box>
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
        <Box sx={{ borderRadius: "22px", border: `1px solid ${T.border}`, overflow: "hidden", bgcolor: "#fff" }}>
          {c.which.rows.map((r, i) => (
            <Box key={r.job} component={Link} href={r.href} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 32px", md: "1fr 1.1fr 40px" }, gap: { xs: 1, md: 3 }, alignItems: "center", px: { xs: 2, md: 3 }, py: 2, borderTop: i ? `1px solid ${T.border}` : 0, textDecoration: "none", transition: "background .15s", "&:hover": { bgcolor: "#FAFCFA" }, "&:hover .arr": { bgcolor: T.green, borderColor: T.green, color: T.greenDeep } }}>
              <Box sx={{ fontSize: "0.95rem", fontWeight: 700, color: T.ink }}><KeepUnits text={r.job} /></Box>
              <Box sx={{ gridColumn: { xs: "1 / 2", md: "auto" }, gridRow: { xs: 2, md: "auto" }, fontSize: "0.92rem", color: T.body }}><KeepUnits text={r.pick} /></Box>
              <Box className="arr" sx={{ gridRow: { xs: "1 / 3", md: "auto" }, gridColumn: { xs: 2, md: "auto" }, width: { xs: 32, md: 40 }, height: { xs: 32, md: 40 }, borderRadius: "50%", border: `1px solid ${T.border}`, display: "grid", placeItems: "center", color: T.ink, transition: "all .2s" }}>
                <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Cards({ c }: { c: TypeConfig }) {
  return (
    <Box component="section" id="range" aria-labelledby="h2-cards" sx={{ py: { xs: 7, md: 10 }, bgcolor: T.surface, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 4 }}>
          <Kicker>{c.cards.kicker}</Kicker>
          <H2 id="h2-cards">{c.cards.h2}</H2>
          <Lead>{c.cards.lead}</Lead>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: `repeat(${c.cards.items.length % 4 === 0 ? 4 : c.cards.items.length <= 2 ? 2 : 3}, 1fr)` }, gap: 2 }}>
          {c.cards.items.map((s, i) => (
            <Reveal key={s.href} delay={i * 50}>
              <Box component={Link} href={s.href} sx={{ height: "100%", display: "flex", flexDirection: "column", p: 1.5, borderRadius: "22px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadowHover, transform: "translateY(-3px)" } }}>
                <Box sx={{ position: "relative", aspectRatio: "4 / 3", borderRadius: "16px", bgcolor: TINTS[i % TINTS.length], display: "grid", placeItems: "center", overflow: "hidden" }}>
                  <Photo src={s.img} alt={s.title} size="74%" />
                  {s.brand && (
                    <Box sx={{ position: "absolute", top: 10, left: 10, display: "inline-flex", alignItems: "center", px: 1, py: 0.5, borderRadius: 999, bgcolor: "rgba(255,255,255,0.92)", border: `1px solid ${T.border}` }}>
                      {s.brand.logo ? <Box component="img" src={s.brand.logo} alt={s.brand.name} sx={{ height: 14, maxWidth: 96, objectFit: "contain" }} /> : <Box component="span" sx={{ fontSize: "0.72rem", fontWeight: 800, color: T.ink }}>{s.brand.name}</Box>}
                    </Box>
                  )}
                </Box>
                <Box sx={{ px: 1, pt: 1.75, pb: 1, display: "flex", flexDirection: "column", flex: 1 }}>
                  <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 0.75, mb: 0.75 }}>
                    <Box component="span" sx={{ px: 1.1, py: 0.35, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: "0.74rem", fontWeight: 800 }}><KeepUnits text={s.badge} /></Box>
                    {s.count && <Box component="span" sx={{ fontSize: "0.75rem", fontWeight: 700, color: T.muted }}>{s.count}</Box>}
                  </Box>
                  <Box component="h3" sx={{ m: 0, mb: 0.5, fontSize: "1.1rem", fontWeight: 800, color: T.ink, letterSpacing: "-0.01em" }}>{s.title}</Box>
                  <Box component="p" sx={{ m: 0, mb: 1.25, flex: 1, fontSize: "0.88rem", lineHeight: 1.55, color: T.body }}><KeepUnits text={s.note} /></Box>
                  {s.chips && (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {s.chips.map((ch) => <Box key={ch} component="span" sx={{ px: 1, py: 0.3, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: "0.72rem", fontWeight: 600, color: T.body }}><KeepUnits text={ch} /></Box>)}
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
  return (
    <Box component="section" id="faq" aria-labelledby="h2-faq" sx={{ py: { xs: 7, md: 10 }, bgcolor: T.surface, scrollMarginTop: 140 }}>
      <Box sx={{ ...wrap, maxWidth: 900 }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Kicker>FAQ</Kicker>
          <H2 id="h2-faq">{c.faq.h2}</H2>
        </Box>
        <Box sx={{ display: "grid", gap: 1.25 }}>
          {c.faq.items.map((f, i) => (
            <Box component="details" key={f.q} open={i === 0} sx={{
              borderRadius: "16px", bgcolor: "#fff", border: `1px solid ${T.border}`,
              "& summary": { listStyle: "none", cursor: "pointer", px: 2.5, py: 2, fontWeight: 700, color: T.ink, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 },
              "& summary::-webkit-details-marker": { display: "none" },
              "& summary::after": { content: '"+"', flexShrink: 0, width: 28, height: 28, borderRadius: "50%", bgcolor: T.greenSoft, color: T.greenDark, fontWeight: 800, display: "grid", placeItems: "center", lineHeight: "28px", textAlign: "center" },
              "&[open] summary::after": { content: '"–"' },
            }}>
              <Box component="summary">
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.75 }}>
                  <Box sx={{ flexShrink: 0, width: 40, height: 40, borderRadius: "12px", bgcolor: T.greenSoft, color: T.greenDark, display: "grid", placeItems: "center" }}>
                    {React.createElement(f.icon, { sx: { fontSize: 21 } })}
                  </Box>
                  <Box component="h3" sx={{ m: 0, font: "inherit" }}>{f.q}</Box>
                </Box>
              </Box>
              <Box component="p" sx={{ m: 0, pl: { xs: 2.5, sm: "78px" }, pr: 2.5, pb: 2.25, color: T.body, lineHeight: 1.7 }}><KeepUnits text={f.a} /></Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Guides({ c }: { c: TypeConfig }) {
  if (!c.guides.length) return null;
  return (
    <Box component="section" aria-labelledby="h2-guides" sx={{ pt: { xs: 7, md: 9 } }}>
      <Box sx={wrap}>
        <Box component="h2" id="h2-guides" sx={{ m: 0, mb: 2, fontSize: { xs: "1.3rem", md: "1.55rem" }, fontWeight: 800, letterSpacing: "-0.02em", color: T.ink }}>Guides and further reading</Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: `repeat(${Math.min(3, c.guides.length)}, 1fr)` }, gap: 1.5 }}>
          {c.guides.map((g) => (
            <Box key={g.href} component={Link} href={g.href} sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 2, borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", color: T.ink, fontWeight: 700, fontSize: "0.95rem", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadowHover } }}>
              <Box sx={{ flexShrink: 0, width: 40, height: 40, borderRadius: "12px", bgcolor: T.greenSoft, color: T.greenDark, display: "grid", placeItems: "center" }}><MenuBookOutlinedIcon sx={{ fontSize: 21 }} /></Box>
              <Box component="span" sx={{ flex: 1 }}>{g.label}</Box>
              <ArrowForwardRoundedIcon sx={{ fontSize: 18, color: T.greenDark }} />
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
        <Box sx={{ p: { xs: 3.5, md: 6 }, borderRadius: "28px", background: `linear-gradient(120deg, ${L.mint} 0%, #EAF4FF 55%, #FFF7DD 100%)`, border: `1px solid ${T.border}`, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, justifyContent: "space-between", gap: 3 }}>
          <Box>
            <Box component="h2" id="h2-cta" sx={{ m: 0, mb: 1, fontSize: { xs: "1.6rem", md: "2.2rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink }}>{c.cta.title}</Box>
            <Box component="p" sx={{ m: 0, maxWidth: 620, lineHeight: 1.7, color: T.body }}><KeepUnits text={c.cta.text} /></Box>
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
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <MotionRoot sx={{ ...textReset, bgcolor: "#fff" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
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
