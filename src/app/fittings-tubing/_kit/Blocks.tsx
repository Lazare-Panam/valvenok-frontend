"use client";

// Building blocks for the Tubings & Fittings type and series pages, in the
// style of the redesigned needle valve, tubing and tri-clamp pages: pastel hero
// with key facts, about section, family cards with brand badges, "which one
// for which job", FAQ with icons (+ FAQPage JSON-LD), guides and a quote CTA.

import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import { T } from "@/src/app/Landing/modern/tokens";
import { L, gradientText } from "@/src/app/Common/LightMotion";
import { wrap, Kicker, H2, Lead, pillBtn } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { FAQ } from "@/src/app/news/components/Article";

export type Brand = { name: string; logo: string };
export const BRANDS: Record<string, Brand> = {
  Panam: { name: "Panam", logo: "https://pblol2.blob.core.windows.net/valvenok-images/brands/panam-logo.png" },
  SPAC: { name: "SPAC", logo: "https://pblol2.blob.core.windows.net/spac-images/spac-logo.webp" },
  Hiflux: { name: "Hiflux", logo: "https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png" },
  Adaptix: { name: "Adaptix", logo: "https://pblol2.blob.core.windows.net/valvenok-images/brands/Adaptix/adaptix-logo.png" },
};
const LOGO_H: Record<string, number> = { Panam: 24, SPAC: 18, Hiflux: 15, Adaptix: 16 };

/** Brand logos in a white pill */
export function BrandPill({ brands, floating }: { brands: string[]; floating?: boolean }) {
  const list = brands.map((b) => BRANDS[b]).filter(Boolean);
  if (!list.length) return null;
  return (
    <Box sx={{ ...(floating ? { position: "absolute", top: 12, left: 12 } : {}), display: "inline-flex", alignItems: "center", gap: 1, px: 1.25, py: 0.6, borderRadius: 999, bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: floating ? "0 1px 4px rgba(14,27,18,0.08)" : "none" }}>
      {list.map((b, i) => (
        <React.Fragment key={b.name}>
          {i > 0 && <Box component="span" sx={{ width: "1px", height: 14, bgcolor: T.border }} />}
          <Box component="img" src={b.logo} alt={b.name} title={b.name} sx={{ height: LOGO_H[b.name] ?? 18, maxWidth: 90, objectFit: "contain", display: "block", mixBlendMode: "multiply" }} />
        </React.Fragment>
      ))}
    </Box>
  );
}

export type Fact = [string, string];

export function FitHero({ kicker, h1, lead, brands, img, imgAlt, facts, primary, secondary }: {
  kicker: string;
  h1: [string, string];
  lead: React.ReactNode;
  brands: string[];
  img: string;
  imgAlt: string;
  facts: Fact[];
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", background: `linear-gradient(120deg, ${L.mint} 0%, #FFFFFF 45%, #EAF4FF 100%)`, py: { xs: 5, md: 8 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1.05fr 0.95fr" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap" }}>
            <Kicker>{kicker}</Kicker>
            <Box sx={{ mb: 1.5 }}><BrandPill brands={brands} /></Box>
          </Box>
          <Box component="h1" sx={{ m: 0, mb: 2.5, fontSize: { xs: "2.3rem", sm: "2.9rem", md: "3.5rem" }, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05, color: T.ink }}>
            {h1[0]} <Box component="span" sx={gradientText}>{h1[1]}</Box>
          </Box>
          <Lead>{lead}</Lead>
          <Box component="dl" sx={{ m: 0, mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)" }, gap: 1, "& > div": { p: 1.5, borderRadius: "14px", bgcolor: "rgba(255,255,255,0.85)", border: `1px solid ${T.border}` }, "& dt": { fontSize: "0.72rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.06em" }, "& dd": { m: 0, mt: 0.25, fontSize: "0.88rem", fontWeight: 700, color: T.ink, lineHeight: 1.35 } }}>
            {facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </Box>
          <Box sx={{ mt: 3.5, display: "flex", gap: 1.5, flexWrap: "wrap" }}>
            <Box component={Link} href={primary.href} sx={pillBtn(true)}>{primary.label} <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
            {secondary && <Box component={Link} href={secondary.href} sx={pillBtn(false)}>{secondary.label}</Box>}
          </Box>
        </Box>
        <Box sx={{ position: "relative", aspectRatio: "1 / 0.85", borderRadius: "32px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, display: "grid", placeItems: "center", overflow: "hidden" }}>
          <Box component="img" src={img} alt={imgAlt} sx={{ width: "70%", height: "75%", objectFit: "contain", mixBlendMode: "multiply" }} />
          <BrandPill brands={brands} floating />
        </Box>
      </Box>
    </Box>
  );
}

/** Intro / about section: kicker, H2, ~150 words, and a short spec panel */
export function About({ kicker, title, paragraphs, aside }: { kicker: string; title: string; paragraphs: React.ReactNode[]; aside?: { title: string; rows: Fact[] } }) {
  return (
    <Box component="section" id="overview" sx={{ py: { xs: 6, md: 9 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: aside ? "1.35fr 0.9fr" : "1fr" }, gap: { xs: 4, md: 7 }, alignItems: "start" }}>
        <Box>
          <Kicker>{kicker}</Kicker>
          <H2>{title}</H2>
          {paragraphs.map((p, i) => (
            <Box key={i} component="p" sx={{ m: 0, mb: 2, maxWidth: 760, fontSize: { xs: "1rem", md: "1.05rem" }, lineHeight: 1.75, color: T.body }}>{p}</Box>
          ))}
        </Box>
        {aside && (
          <Box sx={{ p: { xs: 2.5, md: 3 }, borderRadius: "22px", bgcolor: T.surface, border: `1px solid ${T.border}` }}>
            <Box sx={{ fontSize: "0.95rem", fontWeight: 800, color: T.ink, mb: 1.5 }}>{aside.title}</Box>
            <Box component="dl" sx={{ m: 0, "& > div": { display: "flex", justifyContent: "space-between", gap: 2, py: 1.1, borderTop: `1px solid ${T.border}` }, "& > div:first-of-type": { borderTop: 0 }, "& dt": { fontSize: "0.86rem", color: T.body, fontWeight: 600 }, "& dd": { m: 0, fontSize: "0.88rem", fontWeight: 700, color: T.ink, textAlign: "right" } }}>
              {aside.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}

export type Card = { title: string; text: string; tag: string; count?: number; img: string; href: string; brands: string[]; tint?: string };

/** Family / sub-type cards with brand badges */
export function Cards({ id = "families", kicker, title, lead, cards }: { id?: string; kicker: string; title: string; lead?: string; cards: Card[] }) {
  const tints = [L.mint, "#EAF4FF", "#FFF7E6", "#F3EEFF", "#EEF9EA", "#FDEFF3"];
  return (
    <Box component="section" id={id} sx={{ py: { xs: 6, md: 9 }, bgcolor: T.surface }}>
      <Box sx={wrap}>
        <Kicker>{kicker}</Kicker>
        <H2>{title}</H2>
        {lead && <Lead>{lead}</Lead>}
        <Box sx={{ mt: 4, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(3, 1fr)" }, gap: { xs: 2, md: 2.5 } }}>
          {cards.map((c, i) => (
            <Box key={c.href} component={Link} href={c.href} sx={{ display: "flex", flexDirection: "column", borderRadius: "24px", bgcolor: "#fff", border: `1px solid ${T.border}`, overflow: "hidden", textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", transform: "translateY(-3px)", boxShadow: T.shadowHover }, "&:hover .go": { color: T.greenDark } }}>
              <Box sx={{ position: "relative", aspectRatio: "16 / 10", background: `linear-gradient(160deg, ${c.tint ?? tints[i % tints.length]} 0%, #fff 80%)`, display: "grid", placeItems: "center" }}>
                <Box component="img" src={c.img} alt={c.title} loading="lazy" sx={{ width: "58%", height: "72%", objectFit: "contain", mixBlendMode: "multiply" }} />
                <BrandPill brands={c.brands} floating />
                {c.count != null && c.count > 0 && (
                  <Box sx={{ position: "absolute", top: 12, right: 12, px: 1.25, py: 0.45, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: "0.76rem", fontWeight: 800 }}>{c.count.toLocaleString("en-GB")} models</Box>
                )}
              </Box>
              <Box sx={{ p: 2.5, display: "flex", flexDirection: "column", flex: 1 }}>
                <Box component="h3" sx={{ m: 0, mb: 0.75, fontSize: "1.12rem", fontWeight: 800, color: T.ink }}>{c.title}</Box>
                <Box component="p" sx={{ m: 0, mb: 1.75, flex: 1, fontSize: "0.92rem", lineHeight: 1.6, color: T.body }}>{c.text}</Box>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                  <Box component="span" sx={{ px: 1.25, py: 0.45, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: "0.76rem", fontWeight: 700, color: T.ink }}>{c.tag}</Box>
                  <Box className="go" component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: "0.86rem", fontWeight: 700, color: T.ink, transition: "color .2s" }}>
                    View models <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export type Which = { job: string; pick: string; href: string; why: string };

/** "Which one for which job" table */
export function WhichFor({ title, lead, rows }: { title: string; lead?: string; rows: Which[] }) {
  return (
    <Box component="section" id="selector" sx={{ py: { xs: 6, md: 9 } }}>
      <Box sx={wrap}>
        <Kicker>Which one for which job</Kicker>
        <H2>{title}</H2>
        {lead && <Lead>{lead}</Lead>}
        <Box sx={{ mt: 3.5, borderRadius: "20px", border: `1px solid ${T.border}`, overflow: "hidden", bgcolor: "#fff" }}>
          <Box component="table" sx={{ width: "100%", borderCollapse: "collapse", "& th, & td": { textAlign: "left", px: { xs: 1.5, md: 2.25 }, py: 1.5, borderTop: `1px solid ${T.border}`, verticalAlign: "top", fontSize: "0.92rem" }, "& thead th": { borderTop: 0, bgcolor: T.surface, fontSize: "0.76rem", letterSpacing: "0.06em", textTransform: "uppercase !important", color: T.muted, fontWeight: 700 } }}>
            <thead>
              <tr><th>Your job</th><th>Pick</th><th>Why</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.job}>
                  <Box component="td" sx={{ fontWeight: 700, color: T.ink, width: { md: "32%" } }}>{r.job}</Box>
                  <Box component="td" sx={{ width: { md: "26%" } }}>
                    <Box component={Link} href={r.href} sx={{ fontWeight: 700, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>{r.pick}</Box>
                  </Box>
                  <Box component="td" sx={{ color: T.body, lineHeight: 1.6 }}>{r.why}</Box>
                </tr>
              ))}
            </tbody>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export type FaqItem = { q: string; a: string; icon: React.ElementType };

/** FAQ with icons and FAQPage JSON-LD */
export function FaqBlock({ items }: { items: FaqItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <Box component="section" sx={{ py: { xs: 6, md: 8 }, bgcolor: T.surface }}>
      <Box sx={{ ...wrap, maxWidth: 980 }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <FAQ items={items} />
      </Box>
    </Box>
  );
}

/** Guides and related pages, then the quote CTA */
export function GuidesAndCta({ guides, cta, whatsapp }: { guides: { label: string; href: string }[]; cta: { title: string; text: string }; whatsapp?: string }) {
  return (
    <Box component="section" sx={{ py: { xs: 6, md: 8 } }}>
      <Box sx={wrap}>
        {guides.length > 0 && (
          <Box sx={{ mb: { xs: 5, md: 6 } }}>
            <Kicker>Guides & related pages</Kicker>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.25, mt: 1 }}>
              {guides.map((g) => {
                const ext = g.href.startsWith("http");
                return (
                  <Box key={g.href} component={ext ? "a" : Link} href={g.href} {...(ext ? { target: "_blank", rel: "noopener" } : {})}
                    sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 2, py: 1.1, borderRadius: 999, bgcolor: "#fff", border: `1px solid ${T.border}`, color: T.ink, fontWeight: 700, fontSize: "0.9rem", textDecoration: "none", "&:hover": { borderColor: T.greenDark, color: T.greenDark } }}>
                    {g.label} {ext ? <ArrowOutwardRoundedIcon sx={{ fontSize: 15 }} /> : <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}
        <Box sx={{ p: { xs: 3.5, md: 5 }, borderRadius: T.radius, color: "#fff", background: `linear-gradient(135deg, ${T.greenDeep} 0%, #1E5A22 60%, ${T.greenDark} 100%)` }}>
          <Box component="p" sx={{ m: 0, mb: 1, fontSize: { xs: "1.45rem", md: "1.75rem" }, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2, color: "#fff" }}>{cta.title}</Box>
          <Box component="p" sx={{ m: 0, mb: 3, color: "rgba(255,255,255,0.85)", fontSize: "1.02rem", lineHeight: 1.7, maxWidth: 620 }}>{cta.text}</Box>
          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
            <Box component={Link} href="/contact" sx={{ px: 3, py: 1.35, borderRadius: 999, bgcolor: T.green, color: T.greenDeep, fontWeight: 700, textDecoration: "none", fontSize: "0.95rem", "&:hover": { bgcolor: "#55C93E" } }}>Request a quote</Box>
            <Box component="a" href={`https://wa.me/447368137917?text=${encodeURIComponent(whatsapp ?? "Hello Valvenok, I have a question about fittings.")}`} target="_blank" rel="noopener" sx={{ px: 3, py: 1.35, borderRadius: 999, border: "1px solid rgba(255,255,255,0.5)", color: "#fff", fontWeight: 600, textDecoration: "none", fontSize: "0.95rem", "&:hover": { bgcolor: "rgba(255,255,255,0.08)" } }}>Ask on WhatsApp</Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
