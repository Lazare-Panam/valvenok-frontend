"use client";

// Type / range page for the process & sealed valves, in the style of the
// redesigned High Pressure Valves and actuator type pages: hero + stats, intro,
// series cards with brand badges, an optional range table, "which one for which
// job", selection notes, brands, FAQ with icons (+ FAQPage JSON-LD), guides, quote.
// Each page passes its own content; nothing here is page-specific.

import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { MotionRoot, LightBackdrop, Words, gradientText, L } from "@/src/app/Common/LightMotion";
import { wrap, Kicker, H2, Lead, pillBtn } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { KeepUnits } from "@/src/app/Common/KeepUnits";

export type TypeSeries = {
  key: string;
  title: string;
  /** Small line above the title, e.g. "Cameron WKM 370D" */
  sub: string;
  text: string;
  tags: string[];
  img: string;
  href: string;
  brand: string;
  brandLogo?: string;
  /** Headline pill on the photo */
  badge?: string;
  cta?: string;
};

export type TypeConfig = {
  kicker: string;
  h1: [string, string];
  lead: string;
  heroImg: string;
  heroAlt: string;
  tags: string[];
  stats: { value: string; label: string }[];
  intro: { h2: string; text: React.ReactNode };
  series: { title: string; lead: string; items: TypeSeries[] };
  table?: { title: string; lead?: string; head: string[]; rows: (string | { text: string; href: string })[][]; note?: string };
  which: { title: string; rows: { need: string; pick: string; href: string }[] };
  notes?: { title: string; lead?: string; items: { heading: string; text: string }[] };
  brands?: { title: string; items: { name: string; logo?: string; text: string; href: string; external?: boolean }[] };
  faq: { title: string; items: { q: string; a: string; icon: SvgIconComponent }[] };
  guides: { label: string; href: string; external?: boolean }[];
  cta: { title: string; text: string };
};

const TINTS = [L.mint, "#EAF4FF", "#FFF7DD", "#F3EEFF", "#E6F6FA"];
const section = (bg?: string) => ({ py: { xs: 7, md: 10 }, ...(bg ? { bgcolor: bg } : {}) });
const WA = `https://wa.me/447368137917?text=${encodeURIComponent("Hello Valvenok, I need help choosing a valve.")}`;

export default function TypeView({ c }: { c: TypeConfig }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <MotionRoot>
      <Box sx={{ ...textReset, bgcolor: "#fff", color: T.ink }}>
        {/* Hero */}
        <Box component="section" sx={{ position: "relative", overflow: "hidden", bgcolor: L.cream, pt: { xs: 4, md: 8 }, pb: { xs: 6, md: 8 } }}>
          <LightBackdrop />
          <Box sx={{ ...wrap, position: "relative", display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "1.1fr 0.9fr" }, gap: { xs: 3.5, md: 7 }, alignItems: "center" }}>
            <Box sx={{ minWidth: 0 }}>
              <Kicker>{c.kicker}</Kicker>
              <Box component="h1" sx={{ m: 0, mb: 2.5, fontSize: { xs: "2.3rem", sm: "2.9rem", md: "3.6rem" }, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05, color: T.ink }}>
                <Words text={c.h1[0]} />
                <Words text={c.h1[1]} start={250} sx={gradientText} />
              </Box>
              <Lead>{c.lead}</Lead>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 3 }}>
                {c.tags.map((t) => (
                  <Box key={t} component="span" sx={{ px: 1.5, py: 0.5, borderRadius: 999, fontSize: "0.8rem", fontWeight: 600, color: T.greenDark, bgcolor: "rgba(255,255,255,0.75)", border: "1px solid #D6EDCE" }}>{t}</Box>
                ))}
              </Box>
              <Box sx={{ display: { xs: "grid", sm: "flex" }, gridTemplateColumns: "1fr 1fr", gap: 1.25, mt: 4 }}>
                <Box component="a" href="#ranges" sx={{ ...pillBtn(true), justifyContent: "center" }}>
                  Browse the range <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                </Box>
                <Box component={Link} href="/contact" sx={{ ...pillBtn(false), justifyContent: "center" }}>Get a quote</Box>
              </Box>
            </Box>
            <Box sx={{ borderRadius: "28px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, aspectRatio: "4 / 3", display: "grid", placeItems: "center", overflow: "hidden" }}>
              <Box component="img" src={c.heroImg} alt={c.heroAlt} loading="eager" sx={{ width: "80%", height: "80%", objectFit: "contain", mixBlendMode: "multiply" }} />
            </Box>
          </Box>
        </Box>

        {/* Stats */}
        <Box component="section" aria-label="Key figures" sx={{ borderBottom: `1px solid ${T.border}` }}>
          <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: `repeat(${c.stats.length}, 1fr)` }, gap: { xs: 1.5, md: 3 }, py: { xs: 3, md: 4 } }}>
            {c.stats.map((s, i) => (
              <Box key={s.label} sx={{ pt: 1.5, borderTop: `3px solid ${[L.lime, L.sky, L.sun, "rgba(183,166,240,0.6)"][i % 4]}` }}>
                <Box sx={{ fontSize: { xs: "1.4rem", md: "1.8rem" }, fontWeight: 800, letterSpacing: "-0.02em", color: T.ink, lineHeight: 1.15 }}><KeepUnits text={s.value} /></Box>
                <Box component="p" sx={{ m: 0, mt: 0.5, fontSize: "0.88rem", lineHeight: 1.45, color: T.body }}>{s.label}</Box>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Intro */}
        <Box component="section" id="overview" sx={section()}>
          <Box sx={{ ...wrap, maxWidth: 900 }}>
            <Kicker>Overview</Kicker>
            <H2>{c.intro.h2}</H2>
            <Box component="p" sx={{ m: 0, fontSize: { xs: "1rem", md: "1.08rem" }, lineHeight: 1.75, color: T.body }}>{c.intro.text}</Box>
          </Box>
        </Box>

        {/* Series cards */}
        <Box component="section" id="ranges" sx={{ ...section(T.surface), scrollMarginTop: 160 }}>
          <Box sx={wrap}>
            <Kicker>The range</Kicker>
            <H2>{c.series.title}</H2>
            <Lead>{c.series.lead}</Lead>
            <Box sx={{ mt: 4, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(3, 1fr)" }, gap: 2.5 }}>
              {c.series.items.map((s, i) => (
                <Box key={s.key} component={Link} href={s.href} sx={{ display: "flex", flexDirection: "column", borderRadius: "24px", bgcolor: "#fff", border: `1px solid ${T.border}`, overflow: "hidden", textDecoration: "none", color: T.ink, transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadowHover, transform: "translateY(-4px)" } }}>
                  <Box sx={{ position: "relative", aspectRatio: "16 / 10", bgcolor: TINTS[i % TINTS.length], display: "grid", placeItems: "center" }}>
                    <Box component="img" src={s.img} alt={`${s.brand} ${s.title}`} loading="lazy" sx={{ width: "62%", height: "78%", objectFit: "contain", mixBlendMode: "multiply" }} />
                    <Box sx={{ position: "absolute", top: 12, left: 12, display: "inline-flex", alignItems: "center", gap: 0.75, px: 1.25, py: 0.5, borderRadius: 999, bgcolor: "#fff", border: `1px solid ${T.border}`, fontSize: "0.74rem", fontWeight: 700, color: T.ink }}>
                      {s.brandLogo && <Box component="img" src={s.brandLogo} alt="" sx={{ height: 16, width: "auto", maxWidth: 70, objectFit: "contain" }} />}
                      {s.brand}
                    </Box>
                    {s.badge && <Box sx={{ position: "absolute", bottom: 12, right: 12, px: 1.25, py: 0.45, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: "0.76rem", fontWeight: 800 }}><KeepUnits text={s.badge} /></Box>}
                  </Box>
                  <Box sx={{ p: 2.5, display: "flex", flexDirection: "column", flex: 1 }}>
                    <Box sx={{ fontSize: "0.76rem", fontWeight: 700, color: T.muted }}>{s.sub}</Box>
                    <Box component="h3" sx={{ m: 0, mt: 0.5, mb: 1, fontSize: "1.2rem", fontWeight: 800, letterSpacing: "-0.01em", color: T.ink }}>{s.title}</Box>
                    <Box component="p" sx={{ m: 0, mb: 1.75, flex: 1, fontSize: "0.92rem", lineHeight: 1.6, color: T.body }}>{s.text}</Box>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mb: 2 }}>
                      {s.tags.map((t) => (
                        <Box key={t} component="span" sx={{ px: 1.1, py: 0.35, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: "0.75rem", fontWeight: 700, color: T.ink }}><KeepUnits text={t} /></Box>
                      ))}
                    </Box>
                    <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: "0.9rem", fontWeight: 700, color: T.greenDark }}>
                      {s.cta ?? "View product"} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
                    </Box>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Range table (server-rendered with the page) */}
        {c.table && (
          <Box component="section" id="table" sx={section()}>
            <Box sx={wrap}>
              <Kicker>At a glance</Kicker>
              <H2>{c.table.title}</H2>
              {c.table.lead && <Lead>{c.table.lead}</Lead>}
              <Box sx={{ mt: 3, overflowX: "auto", borderRadius: "18px", border: `1px solid ${T.border}` }}>
                <Box component="table" sx={{ width: "100%", minWidth: 720, borderCollapse: "collapse", fontSize: "0.9rem", "& th": { textAlign: "left", px: 2, py: 1.5, bgcolor: T.surface, fontWeight: 800, color: T.ink, borderBottom: `1px solid ${T.border}` }, "& td": { px: 2, py: 1.4, color: T.body, borderBottom: `1px solid ${T.border}`, verticalAlign: "top" }, "& tr:last-of-type td": { borderBottom: 0 }, "& td:first-of-type": { fontWeight: 700, color: T.ink } }}>
                  <thead><tr>{c.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>
                    {c.table.rows.map((r, i) => (
                      <tr key={i}>
                        {r.map((cell, j) => (
                          <td key={j}>{typeof cell === "string" ? <KeepUnits text={cell} /> : <Box component={Link} href={cell.href} sx={{ color: T.greenDark, fontWeight: 700, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>{cell.text}</Box>}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </Box>
              </Box>
              {c.table.note && <Box component="p" sx={{ m: 0, mt: 1.5, fontSize: "0.85rem", color: T.muted }}>{c.table.note}</Box>}
            </Box>
          </Box>
        )}

        {/* Which one for which job */}
        <Box component="section" id="selector" sx={section(c.table ? T.surface : undefined)}>
          <Box sx={wrap}>
            <Kicker>Find your valve</Kicker>
            <H2>{c.which.title}</H2>
            <Box sx={{ mt: 3, display: "grid", gap: 1.25 }}>
              {c.which.rows.map((w) => (
                <Box key={w.need} component={Link} href={w.href} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1.2fr auto" }, gap: { xs: 0.5, md: 3 }, alignItems: "center", p: { xs: 2, md: 2.25 }, borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadow } }}>
                  <Box sx={{ fontSize: "0.95rem", fontWeight: 700, color: T.ink }}>{w.need}</Box>
                  <Box sx={{ fontSize: "0.92rem", color: T.body }}><KeepUnits text={w.pick} /></Box>
                  <ArrowForwardRoundedIcon sx={{ display: { xs: "none", md: "block" }, fontSize: 20, color: T.greenDark }} />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Selection notes */}
        {c.notes && (
          <Box component="section" id="specifying" sx={section(c.table ? undefined : T.surface)}>
            <Box sx={wrap}>
              <Kicker>Specifying</Kicker>
              <H2>{c.notes.title}</H2>
              {c.notes.lead && <Lead>{c.notes.lead}</Lead>}
              <Box sx={{ mt: 3.5, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 2 }}>
                {c.notes.items.map((n, i) => (
                  <Box key={n.heading} sx={{ p: 3, borderRadius: "22px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 1 }}>
                      <Box sx={{ width: 30, height: 30, borderRadius: "50%", bgcolor: T.greenSoft, color: T.greenDark, display: "grid", placeItems: "center", fontWeight: 800, fontSize: "0.9rem", flexShrink: 0 }}>{i + 1}</Box>
                      <Box component="h3" sx={{ m: 0, fontSize: "1.05rem", fontWeight: 800, color: T.ink }}>{n.heading}</Box>
                    </Box>
                    <Box component="p" sx={{ m: 0, fontSize: "0.93rem", lineHeight: 1.65, color: T.body }}>{n.text}</Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        )}

        {/* Brands */}
        {c.brands && (
          <Box component="section" id="brands" sx={section()}>
            <Box sx={wrap}>
              <Kicker>Brands</Kicker>
              <H2>{c.brands.title}</H2>
              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" }, gap: 1.5 }}>
                {c.brands.items.map((b) => (
                  <Box key={b.name} component={b.external ? "a" : Link} href={b.href} {...(b.external ? { target: "_blank", rel: "noopener" } : {})} sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 2, borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadow } }}>
                    {b.logo && <Box component="img" src={b.logo} alt={b.name} loading="lazy" sx={{ height: 34, width: 90, objectFit: "contain", flexShrink: 0 }} />}
                    <Box sx={{ minWidth: 0 }}>
                      <Box sx={{ fontWeight: 800, fontSize: "0.95rem", color: T.ink, display: "flex", alignItems: "center", gap: 0.5 }}>{b.name}{b.external && <ArrowOutwardRoundedIcon sx={{ fontSize: 14, color: T.greenDark }} />}</Box>
                      <Box sx={{ fontSize: "0.85rem", color: T.body }}>{b.text}</Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        )}

        {/* FAQ */}
        <Box component="section" id="faq" aria-labelledby="h2-faq" sx={section(T.surface)}>
          <Box sx={{ ...wrap, maxWidth: 960 }}>
            <Kicker>FAQ</Kicker>
            <H2 id="h2-faq">{c.faq.title}</H2>
            <Box sx={{ mt: 3, display: "grid", gap: 1.25 }}>
              {c.faq.items.map((f) => {
                const Icon = f.icon;
                return (
                  <Box key={f.q} component="details" sx={{ borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${T.border}`, "&[open] summary .chev": { transform: "rotate(90deg)" } }}>
                    <Box component="summary" sx={{ listStyle: "none", "&::-webkit-details-marker": { display: "none" }, cursor: "pointer", display: "flex", alignItems: "center", gap: 1.5, p: { xs: 2, md: 2.25 } }}>
                      <Box sx={{ width: 38, height: 38, borderRadius: "12px", bgcolor: T.greenSoft, color: T.greenDark, display: "grid", placeItems: "center", flexShrink: 0 }}><Icon sx={{ fontSize: 20 }} /></Box>
                      <Box component="h3" sx={{ m: 0, flex: 1, fontSize: "1rem", fontWeight: 800, color: T.ink }}>{f.q}</Box>
                      <ArrowForwardRoundedIcon className="chev" sx={{ fontSize: 18, color: T.muted, transition: "transform .2s" }} />
                    </Box>
                    <Box component="p" sx={{ m: 0, px: { xs: 2, md: 2.25 }, pb: 2.25, pl: { xs: 2, md: 8.25 }, fontSize: "0.94rem", lineHeight: 1.7, color: T.body }}>{f.a}</Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Box>

        {/* Guides + quote */}
        <Box component="section" sx={section()}>
          <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1.2fr" }, gap: { xs: 4, md: 6 }, alignItems: "start" }}>
            <Box>
              <Kicker>Guides</Kicker>
              <Box component="h2" sx={{ m: 0, mb: 2, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: T.ink }}>Read more</Box>
              <Box sx={{ display: "grid", gap: 1 }}>
                {c.guides.map((g) => (
                  <Box key={g.href} component={g.external ? "a" : Link} href={g.href} {...(g.external ? { target: "_blank", rel: "noopener" } : {})} sx={{ display: "flex", alignItems: "center", gap: 1.25, p: 1.75, borderRadius: "16px", border: `1px solid ${T.border}`, textDecoration: "none", color: T.ink, fontWeight: 700, fontSize: "0.93rem", "&:hover": { borderColor: T.greenDark, color: T.greenDark } }}>
                    <MenuBookOutlinedIcon sx={{ fontSize: 20, color: T.greenDark }} />
                    <Box component="span" sx={{ flex: 1 }}>{g.label}</Box>
                    {g.external ? <ArrowOutwardRoundedIcon sx={{ fontSize: 16 }} /> : <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />}
                  </Box>
                ))}
              </Box>
            </Box>
            <Box sx={{ p: { xs: 3, md: 5 }, borderRadius: "28px", background: "linear-gradient(135deg, #EEF9EA 0%, #EAF4FF 100%)", border: `1px solid ${T.border}` }}>
              <Box component="h2" sx={{ m: 0, mb: 1.5, fontSize: { xs: "1.6rem", md: "2.1rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink }}>{c.cta.title}</Box>
              <Box component="p" sx={{ m: 0, mb: 3, fontSize: "1rem", lineHeight: 1.7, color: T.body }}>{c.cta.text}</Box>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.25 }}>
                <Box component={Link} href="/contact" sx={pillBtn(true)}>Request a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
                <Box component="a" href={WA} target="_blank" rel="noopener" sx={pillBtn(false)}>Ask on WhatsApp</Box>
              </Box>
            </Box>
          </Box>
        </Box>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      </Box>
    </MotionRoot>
  );
}
