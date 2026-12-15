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
import type { SvgIconComponent } from "@mui/icons-material";
import { T } from "@/src/app/Landing/modern/tokens";
import { L, PASTELS } from "@/src/app/Common/LightMotion";
import { Kicker, H2, Lead } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { DataTable, SpecTable, FaqSection } from "@/src/components/ui";
import { UI, withAlpha } from "@/src/theme/brand";
import { W as wrap, btn as pillBtn, accentWord } from "./look";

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
    <Box sx={{ ...(floating ? { position: "absolute", top: 12, left: 12 } : {}), display: "inline-flex", alignItems: "center", gap: 1, px: 1.25, py: 0.6, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${UI.border}`, boxShadow: floating ? UI.shadow : "none" }}>
      {list.map((b, i) => (
        <React.Fragment key={b.name}>
          {i > 0 && <Box component="span" sx={{ width: "1px", height: 14, bgcolor: UI.border }} />}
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
    <Box component="section" sx={{ position: "relative", overflow: "hidden", background: `linear-gradient(120deg, ${L.mint} 0%, ${UI.white} 45%, ${PASTELS[1].tint} 100%)`, py: { xs: 5, md: 8 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1.05fr 0.95fr" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap" }}>
            <Kicker>{kicker}</Kicker>
            <Box sx={{ mb: 1.5 }}><BrandPill brands={brands} /></Box>
          </Box>
          <Box component="h1" sx={{ m: 0, mb: 2.5, fontSize: { xs: "2.3rem", sm: "2.9rem", md: "3.5rem" }, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05, color: UI.ink }}>
            {h1[0]} <Box component="span" sx={accentWord}>{h1[1]}</Box>
          </Box>
          <Lead>{lead}</Lead>
          <Box component="dl" sx={{ m: 0, mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)" }, gap: 1, "& > div": { p: 1.5, borderRadius: `${UI.radiusSm}px`, bgcolor: withAlpha(UI.white, 0.85), border: `1px solid ${UI.border}` }, "& dt": { fontSize: "0.72rem", fontWeight: 700, color: UI.muted, textTransform: "uppercase", letterSpacing: "0.06em" }, "& dd": { m: 0, mt: 0.25, fontSize: "0.88rem", fontWeight: 700, color: UI.ink, lineHeight: 1.35 } }}>
            {facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </Box>
          <Box sx={{ mt: 3.5, display: "flex", gap: 1.5, flexWrap: "wrap" }}>
            <Box component={Link} href={primary.href} sx={pillBtn(true)}>{primary.label} <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
            {secondary && <Box component={Link} href={secondary.href} sx={pillBtn(false)}>{secondary.label}</Box>}
          </Box>
        </Box>
        <Box sx={{ position: "relative", aspectRatio: "1 / 0.85", borderRadius: "32px", bgcolor: UI.white, border: `1px solid ${UI.border}`, boxShadow: UI.shadow, display: "grid", placeItems: "center", overflow: "hidden" }}>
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
    <Box component="section" id="overview" sx={{ py: UI.sectionPy }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: aside ? "1.35fr 0.9fr" : "1fr" }, gap: { xs: 4, md: 7 }, alignItems: "start" }}>
        <Box>
          <Kicker>{kicker}</Kicker>
          <H2>{title}</H2>
          {paragraphs.map((p, i) => (
            <Box key={i} component="p" sx={{ m: 0, mb: 2, maxWidth: 760, fontSize: { xs: "1rem", md: "1.05rem" }, lineHeight: 1.75, color: UI.body }}>{p}</Box>
          ))}
        </Box>
        {aside && (
          <Box>
            <Box sx={{ fontSize: "0.95rem", fontWeight: 800, color: UI.ink, mb: 1.5 }}>{aside.title}</Box>
            <SpecTable caption={aside.title} rows={aside.rows} />
          </Box>
        )}
      </Box>
    </Box>
  );
}

export type Card = { title: string; text: string; tag: string; count?: number; img: string; href: string; brands: string[]; tint?: string };

/** Family / sub-type cards with brand badges */
export function Cards({ id = "families", kicker, title, lead, cards }: { id?: string; kicker: string; title: string; lead?: string; cards: Card[] }) {
  const tints = [...PASTELS.map((p) => p.tint), UI.tintStrong];
  return (
    <Box component="section" id={id} sx={{ py: UI.sectionPy, bgcolor: UI.surface }}>
      <Box sx={wrap}>
        <Kicker>{kicker}</Kicker>
        <H2>{title}</H2>
        {lead && <Lead>{lead}</Lead>}
        <Box sx={{ mt: 4, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(3, 1fr)" }, gap: { xs: 2, md: 2.5 } }}>
          {cards.map((c, i) => (
            <Box key={c.href} component={Link} href={c.href} sx={{ display: "flex", flexDirection: "column", borderRadius: "24px", bgcolor: UI.white, border: `1px solid ${UI.border}`, overflow: "hidden", textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: UI.tintBorder, transform: "translateY(-3px)", boxShadow: T.shadowHover }, "&:hover .go": { color: UI.action } }}>
              <Box sx={{ position: "relative", aspectRatio: "16 / 10", background: `linear-gradient(160deg, ${c.tint ?? tints[i % tints.length]} 0%, ${UI.white} 80%)`, display: "grid", placeItems: "center" }}>
                <Box component="img" src={c.img} alt={c.title} loading="lazy" sx={{ width: "58%", height: "72%", objectFit: "contain", mixBlendMode: "multiply" }} />
                <BrandPill brands={c.brands} floating />
                {c.count != null && c.count > 0 && (
                  <Box sx={{ position: "absolute", top: 12, right: 12, px: 1.25, py: 0.45, borderRadius: 999, bgcolor: UI.tintStrong, color: UI.action, fontSize: "0.76rem", fontWeight: 800 }}>{c.count.toLocaleString("en-GB")} models</Box>
                )}
              </Box>
              <Box sx={{ p: 2.5, display: "flex", flexDirection: "column", flex: 1 }}>
                <Box component="h3" sx={{ m: 0, mb: 0.75, fontSize: "1.12rem", fontWeight: 800, color: UI.ink }}>{c.title}</Box>
                <Box component="p" sx={{ m: 0, mb: 1.75, flex: 1, fontSize: "0.92rem", lineHeight: 1.6, color: UI.body }}>{c.text}</Box>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                  <Box component="span" sx={{ px: 1.25, py: 0.45, borderRadius: 999, bgcolor: UI.surface, border: `1px solid ${UI.border}`, fontSize: "0.76rem", fontWeight: 700, color: UI.ink }}>{c.tag}</Box>
                  <Box className="go" component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: "0.86rem", fontWeight: 700, color: UI.ink, transition: "color .2s" }}>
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
    <Box component="section" id="selector" sx={{ py: UI.sectionPy }}>
      <Box sx={wrap}>
        <Kicker>Which one for which job</Kicker>
        <H2>{title}</H2>
        {lead && <Lead>{lead}</Lead>}
        <Box sx={{ mt: 3.5 }}>
          <DataTable caption={title}
            columns={[{ key: "job", label: "Your job", width: "32%" }, { key: "pick", label: "Pick", width: "26%" }, { key: "why", label: "Why" }]}
            rows={rows.map((r) => ({ id: r.job, job: r.job, pick: <Link href={r.href}>{r.pick}</Link>, why: r.why }))} />
        </Box>
      </Box>
    </Box>
  );
}

export type FaqItem = { q: string; a: string; icon: React.ElementType };

/** FAQ with icons and FAQPage JSON-LD: the site-wide FaqSection (header width, two columns on wide screens) */
export function FaqBlock({ items }: { items: FaqItem[] }) {
  return <FaqSection items={items.map((f) => ({ ...f, icon: f.icon as SvgIconComponent }))} />;
}

/** Guides and related pages, then the quote CTA */
export function GuidesAndCta({ guides, cta, whatsapp }: { guides: { label: string; href: string }[]; cta: { title: string; text: string }; whatsapp?: string }) {
  return (
    <Box component="section" sx={{ py: UI.sectionPy }}>
      <Box sx={wrap}>
        {guides.length > 0 && (
          <Box sx={{ mb: { xs: 5, md: 6 } }}>
            <Kicker>Guides & related pages</Kicker>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.25, mt: 1 }}>
              {guides.map((g) => {
                const ext = g.href.startsWith("http");
                return (
                  <Box key={g.href} component={ext ? "a" : Link} href={g.href} {...(ext ? { target: "_blank", rel: "noopener" } : {})}
                    sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 2, py: 1.1, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${UI.border}`, color: UI.ink, fontWeight: 700, fontSize: "0.9rem", textDecoration: "none", "&:hover": { borderColor: UI.action, color: UI.action } }}>
                    {g.label} {ext ? <ArrowOutwardRoundedIcon sx={{ fontSize: 15 }} /> : <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}
        <Box sx={{ p: { xs: 3.5, md: 5 }, borderRadius: `${UI.radius}px`, color: UI.white, background: `linear-gradient(135deg, ${UI.dark} 0%, ${UI.actionHover} 100%)` }}>
          <Box component="p" sx={{ m: 0, mb: 1, fontSize: { xs: "1.45rem", md: "1.75rem" }, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2, color: UI.white }}>{cta.title}</Box>
          <Box component="p" sx={{ m: 0, mb: 3, color: withAlpha(UI.white, 0.85), fontSize: "1.02rem", lineHeight: 1.7, maxWidth: 620 }}>{cta.text}</Box>
          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
            <Box component={Link} href="/contact" sx={{ px: 3, py: 1.35, borderRadius: 999, bgcolor: UI.white, color: UI.action, fontWeight: 700, textDecoration: "none", fontSize: "0.95rem", "&:hover": { bgcolor: UI.tint } }}>Request a quote</Box>
            <Box component="a" href={`https://wa.me/447368137917?text=${encodeURIComponent(whatsapp ?? "Hello Valvenok, I have a question about fittings.")}`} target="_blank" rel="noopener" sx={{ px: 3, py: 1.35, borderRadius: 999, border: `1px solid ${withAlpha(UI.white, 0.5)}`, color: UI.white, fontWeight: 600, textDecoration: "none", fontSize: "0.95rem", "&:hover": { bgcolor: withAlpha(UI.white, 0.08) } }}>Ask on WhatsApp</Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
