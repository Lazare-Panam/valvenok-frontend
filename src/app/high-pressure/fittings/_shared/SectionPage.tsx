"use client";

// Type / section page for the hydrogen & high pressure group (HP fittings, pipe fittings,
// tubing, hydrogen cylinder valves …), in the style of the Hydrogen Valves page
// (hydrogen-cryogenic/components/HydrogenValves.tsx): hero with every type, intro,
// "which one for which job", type cards, optional extra section, FAQ with icons
// (+ FAQPage JSON-LD), related guides and a quote CTA. Built from the HydrogenHub parts.

import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { MotionRoot, Words, Reveal, L } from "@/src/app/Common/LightMotion";
import { FaqSection, DataTable } from "@/src/components/ui";
import { UI } from "@/src/theme/brand";
import { actionText as gradientText } from "@/src/app/hydrogen-cryogenic/components/look";
import { wrap, Kicker, H2, Lead, pillBtn, RangeCard } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";

export type SectionType = { title: string; brands: string; text: string; pressure: string; href: string; img?: string };

export type SectionConfig = {
  kicker: string;
  h1: [string, string];
  lead: string;
  sites?: { name: string; url: string }[];
  types: SectionType[];
  stats?: { value: string; unit?: string; label: string }[];
  intro: { kicker: string; h2: string; paras: string[]; img: string; imgAlt: string };
  which: { title: string; lead: string; rows: { job: string; pick: string; href: string }[] };
  typesTitle: { kicker: string; h2: string; lead: string };
  /** Extra section between the type cards and the FAQ (e.g. a reference table) */
  extra?: React.ReactNode;
  faq: { title: string; items: { q: string; a: string; icon: SvgIconComponent }[] };
  guides: { label: string; href: string }[];
  cta: { title: string; text: string };
};

const nocap = (s: string) => s.split(/\b(bar|psi|mm|MPa)\b/).map((p, i) => (i % 2 ? <span key={i} className="nocap">{p}</span> : <React.Fragment key={i}>{p}</React.Fragment>));

function Hero({ c }: { c: SectionConfig }) {
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #EEF5FF 0%, #F6FAFF 55%, #FFFFFF 100%)", pt: { xs: 5, md: 8 }, pb: { xs: 5, md: 7 } }}>
      <Box aria-hidden sx={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(60,110,180,0.10) 1px, transparent 1px)", backgroundSize: "22px 22px", maskImage: "linear-gradient(180deg, black, transparent 80%)", pointerEvents: "none" }} />
      <Box sx={{ ...wrap, position: "relative", textAlign: "center" }}>
        <Box sx={{ display: "flex", justifyContent: "center" }}><Kicker>{c.kicker}</Kicker></Box>
        <Box component="h1" sx={{ m: 0, mb: 2, fontSize: { xs: "2.3rem", sm: "3rem", md: "3.8rem" }, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.04, color: T.ink }}>
          <Words text={c.h1[0]} />
          <Words text={c.h1[1]} start={200} sx={gradientText} />
        </Box>
        <Box component="p" sx={{ m: 0, mx: "auto", maxWidth: 720, fontSize: { xs: "1rem", md: "1.12rem" }, lineHeight: 1.7, color: T.body }}>{nocap(c.lead)}</Box>
        <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 1.25, mt: 3.5 }}>
          <Box component="a" href="#types" sx={pillBtn(true)}>See every type <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
          <Box component={Link} href="/contact" sx={pillBtn(false)}>Get a quote</Box>
        </Box>
        {c.sites && c.sites.length > 0 && (
          <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap", columnGap: 2.5, rowGap: 0.75, mt: 2, fontSize: "0.85rem" }}>
            {c.sites.map((s) => (
              <Box key={s.url} component="a" href={s.url} target="_blank" rel="noopener" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, color: T.greenDark, fontWeight: 600, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                {s.name} website <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} />
              </Box>
            ))}
          </Box>
        )}
      </Box>
      <Box sx={{ position: "relative", mt: { xs: 4.5, md: 6 }, maxWidth: 1536, mx: "auto", px: { xs: 0, md: 4 } }}>
        <Box sx={{ display: "flex", gap: { xs: 1, md: 1.5 }, justifyContent: { lg: "center" }, overflowX: "auto", px: { xs: 2, md: 0 }, pb: 1, scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }}>
          {c.types.map((r, i) => (
            <Box key={r.href} component={Link} href={r.href} sx={{ flexShrink: 0, width: { xs: 112, md: 128 }, textAlign: "center", textDecoration: "none", animation: `wordIn .6s cubic-bezier(.2,.8,.2,1) ${300 + i * 60}ms both`, "&:hover .ph": { transform: "translateY(-6px)", boxShadow: T.shadowHover }, "&:hover .nm": { color: T.greenDark } }}>
              <Box className="ph" sx={{ mx: "auto", width: { xs: 96, md: 112 }, height: { xs: 96, md: 112 }, borderRadius: "50%", bgcolor: "#fff", border: "1px solid #DCE6F2", boxShadow: T.shadow, display: "grid", placeItems: "center", overflow: "hidden", transition: "all .25s" }}>
                {r.img && <Box component="img" src={r.img} alt={r.title} sx={{ width: "72%", height: "72%", objectFit: "contain", mixBlendMode: "multiply" }} />}
              </Box>
              <Box className="nm" sx={{ mt: 1.25, fontSize: "0.86rem", fontWeight: 700, color: T.ink, lineHeight: 1.25 }}>{r.title}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Stats({ c }: { c: SectionConfig }) {
  if (!c.stats) return null;
  const tops = [L.lime, L.sky, L.sun, "rgba(183,166,240,0.6)"];
  return (
    <Box component="section" aria-label="Key figures" sx={{ pb: { xs: 2, md: 3 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: `repeat(${c.stats.length}, 1fr)` }, gap: { xs: 1.25, md: 2 } }}>
        {c.stats.map((s, i) => (
          <Box key={s.label} sx={{ p: { xs: 2, md: 2.5 }, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}`, borderTop: `4px solid ${tops[i % 4]}` }}>
            <Box sx={{ fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink, lineHeight: 1.1 }}>
              {s.value}{s.unit && <Box component="span" className={/^(bar|psi|mm|MPa)$/.test(s.unit) ? "nocap" : undefined} sx={{ ml: 0.5, fontSize: "0.95rem", fontWeight: 700, color: T.muted }}>{s.unit}</Box>}
            </Box>
            <Box sx={{ mt: 0.5, fontSize: "0.85rem", color: T.body }}>{nocap(s.label)}</Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function Intro({ c }: { c: SectionConfig }) {
  return (
    <Box component="section" aria-labelledby="h2-intro" sx={{ py: { xs: 6, md: 9 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.2fr 1fr" }, gap: { xs: 3, md: 6 }, alignItems: "center" }}>
        <Box>
          <Kicker>{c.intro.kicker}</Kicker>
          <H2 id="h2-intro">{c.intro.h2}</H2>
          {c.intro.paras.map((p) => (
            <Box key={p.slice(0, 24)} component="p" sx={{ m: 0, mt: 1.5, fontSize: "1rem", lineHeight: 1.75, color: T.body }}>{nocap(p)}</Box>
          ))}
        </Box>
        <Box sx={{ borderRadius: "28px", bgcolor: T.surface, border: `1px solid ${T.border}`, aspectRatio: "4 / 3", display: "grid", placeItems: "center", overflow: "hidden" }}>
          <Box component="img" src={c.intro.img} alt={c.intro.imgAlt} sx={{ width: "70%", height: "75%", objectFit: "contain", mixBlendMode: "multiply" }} />
        </Box>
      </Box>
    </Box>
  );
}

function Which({ c }: { c: SectionConfig }) {
  return (
    <Box component="section" id="which" aria-labelledby="h2-which" sx={{ py: { xs: 6, md: 9 }, bgcolor: T.surface, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 3 }}>
          <Kicker>Which one?</Kicker>
          <H2 id="h2-which">{c.which.title}</H2>
          <Lead>{c.which.lead}</Lead>
        </Box>
        <DataTable
          caption={c.which.title}
          columns={[{ key: "job", label: "If you need to…", width: "38%" }, { key: "pick", label: "Use" }, { key: "go", label: "", align: "right" }]}
          rows={c.which.rows.map((r) => ({
            id: r.job,
            job: nocap(r.job),
            pick: nocap(r.pick),
            go: (
              <Box component={Link} href={r.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, whiteSpace: "nowrap" }}>
                View <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
              </Box>
            ),
          }))}
        />
      </Box>
    </Box>
  );
}

function Types({ c }: { c: SectionConfig }) {
  return (
    <Box component="section" id="types" aria-labelledby="h2-types" sx={{ py: { xs: 6, md: 9 }, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
          <Kicker>{c.typesTitle.kicker}</Kicker>
          <H2 id="h2-types">{c.typesTitle.h2}</H2>
          <Lead center>{c.typesTitle.lead}</Lead>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: { xs: 1.25, md: 2.5 } }}>
          {c.types.map((r, i) => (
            <Reveal key={r.href} delay={(i % 4) * 70}>
              <RangeCard r={r} tint="#EAF4FF" />
            </Reveal>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Faq({ c }: { c: SectionConfig }) {
  return (
    <FaqSection id="faq" title={c.faq.title} items={c.faq.items.map((f) => ({ ...f, a: nocap(f.a), text: f.a }))} />
  );
}

function Cta({ c }: { c: SectionConfig }) {
  return (
    <Box component="section" aria-labelledby="h2-cta" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        {c.guides.length > 0 && (
          <Box sx={{ mb: 3, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
            <Box component="span" sx={{ mr: 0.5, fontSize: "0.88rem", fontWeight: 700, color: UI.muted }}>Guides:</Box>
            {c.guides.map((g) => (
              <Box key={g.href} component={Link} href={g.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 1.75, py: 1, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${UI.border}`, color: UI.ink, fontSize: "0.88rem", fontWeight: 700, textDecoration: "none", "&:hover": { borderColor: UI.action, color: UI.action } }}>
                <MenuBookOutlinedIcon sx={{ fontSize: 18, color: UI.action }} /> {g.label}
              </Box>
            ))}
          </Box>
        )}
        <Box sx={{ p: { xs: 3.5, md: 6 }, borderRadius: "28px", background: `linear-gradient(120deg, ${L.mint} 0%, #EAF4FF 55%, #FFF7DD 100%)`, border: `1px solid ${T.border}`, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, justifyContent: "space-between", gap: 3 }}>
          <Box>
            <Box component="h2" id="h2-cta" sx={{ m: 0, mb: 1, fontSize: { xs: "1.6rem", md: "2.2rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink }}>{c.cta.title}</Box>
            <Box component="p" sx={{ m: 0, maxWidth: 620, lineHeight: 1.7, color: T.body }}>{nocap(c.cta.text)}</Box>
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

export default function SectionPage({ config: c }: { config: SectionConfig }) {
  return (
    <MotionRoot sx={{ ...textReset, bgcolor: "#fff" }}>
      <Hero c={c} />
      <Stats c={c} />
      <Intro c={c} />
      <Which c={c} />
      <Types c={c} />
      {c.extra}
      <Faq c={c} />
      <Cta c={c} />
    </MotionRoot>
  );
}
