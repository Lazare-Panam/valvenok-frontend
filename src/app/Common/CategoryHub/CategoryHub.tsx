"use client";

// Shared layout for the category hub pages (level 1 in docs/SITE-RULES.md), in the
// style of the Actuators and Hydrogen & High Pressure hubs:
// hero → stats → section bar → intro → families → categories → why us (+ chart)
// → quick selector → specifying → standards → brands → FAQ → quote.
// Each page passes its own content as a HubConfig; nothing here is page-specific.

import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import { titleCase } from "@/src/app/Common/titleCase";
import { brandsFor, type ProductType } from "@/src/app/Common/brandRegistry";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { MotionRoot, LightBackdrop, Words, Reveal, gradientText, useInView, L } from "@/src/app/Common/LightMotion";
import { wrap, Kicker, H2, Lead, pillBtn } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";

/* ───────────────────────── config ───────────────────────── */

export type HubCat = {
  key: string;
  /** Card / tile title, e.g. "Ball valves" */
  title: string;
  /** One or two sentences */
  text: string;
  /** Short highlight shown as a pill, e.g. "NPS 2–48" */
  tag: string;
  /** Small line under the hero tile, e.g. "11 series" */
  sub: string;
  img: string;
  href: string;
  /** Pastel background behind the photo */
  tint: string;
};

export type HubConfig = {
  /** Shown in the sticky section bar, e.g. "Valves & Manifolds" */
  name: string;
  icon: SvgIconComponent;
  /** H1 in two parts; the second part gets the gradient */
  h1: [string, string];
  lead: string;
  tags: string[];
  /** brandRegistry product type, for the brand chips and the brands section */
  brandType: ProductType;
  cats: HubCat[];
  stats: { value: string; unit?: string; label: string }[];
  intro: { kicker: string; h2: [string, string]; text: React.ReactNode; img: string; imgAlt: string; guide?: { label: string; href: string } };
  categories: { title: string; lead: string };
  why: { title: string; circles: [string, string][]; benefits: { icon: React.ReactNode; title: string; text: string }[] };
  /** Optional range chart beside the benefits (log scale) */
  chart?: { title: string; note: string; unit: string; min: number; max: number; ticks: string[]; rows: { name: string; note: string; from: number; to: number; color: string }[] };
  which: { app: string; pick: string; key: string }[];
  checks: { lead: string; items: [string, string][]; guide?: { label: string; href: string } };
  standards: { lead: string; items: [string, string, string][] };
  brands: { title: string };
  faq: { title: string; items: { q: string; a: string; icon: SvgIconComponent }[] };
  cta: { title: string; text: string };
};

// Brand logos shown in the hero; the rest are in the Brands section
const HERO_BRANDS = 6;
const photo = { objectFit: "contain", mixBlendMode: "multiply" } as const;
const STAT_TOPS = [L.lime, L.sky, L.sun, "rgba(183,166,240,0.6)"];

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "families", label: "Families" },
  { id: "categories", label: "All categories" },
  { id: "why", label: "Why Valvenok" },
  { id: "selector", label: "Find your product" },
  { id: "specifying", label: "Specifying" },
  { id: "standards", label: "Standards" },
  { id: "brands", label: "Brands" },
  { id: "faq", label: "FAQ" },
];

/* ───────────────────────── sections ───────────────────────── */

function SectionNav({ c }: { c: HubConfig }) {
  const [active, setActive] = React.useState(SECTIONS[0].id);
  const [progress, setProgress] = React.useState(0);
  const bar = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const f = () => {
      let cur = SECTIONS[0].id;
      for (const x of SECTIONS) {
        const el = document.getElementById(x.id);
        if (el && el.getBoundingClientRect().top <= 240) cur = x.id;
      }
      setActive(cur);
      const h = document.documentElement;
      setProgress(Math.min(1, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)));
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  React.useEffect(() => {
    const el = bar.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (el && bar.current) bar.current.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
  }, [active]);
  const Icon = c.icon;
  return (
    <Box component="nav" aria-label="On this page" sx={{ position: "sticky", top: { xs: 84, md: 135 }, zIndex: 150, mt: { xs: 4, md: 6 }, px: { xs: 1.5, md: 4 }, pointerEvents: "none" }}>
      <Box sx={{ position: "relative", maxWidth: 1180, mx: "auto", display: "flex", alignItems: "center", gap: 1, pl: { xs: 0.75, md: 1 }, pr: 0.75, py: 0.6, borderRadius: 999, bgcolor: "rgba(255,255,255,0.82)", backdropFilter: "saturate(1.6) blur(14px)", border: "1px solid rgba(207,235,198,0.9)", boxShadow: "0 10px 30px -12px rgba(14,27,18,0.22)", overflow: "hidden", pointerEvents: "auto" }}>
        <Box sx={{ display: { xs: "none", md: "inline-flex" }, alignItems: "center", gap: 1, flexShrink: 0, pl: 0.5, pr: 1.75, mr: 0.5, borderRight: `1px solid ${T.border}` }}>
          <Box sx={{ width: 30, height: 30, borderRadius: "50%", background: `linear-gradient(135deg, ${T.green}, #9BEA7E)`, color: T.greenDeep, display: "grid", placeItems: "center", "& svg": { fontSize: 17 } }}>
            <Icon />
          </Box>
          <Box component="span" sx={{ fontSize: "0.86rem", fontWeight: 800, color: T.ink, whiteSpace: "nowrap" }}>{c.name}</Box>
        </Box>
        <Box ref={bar} sx={{ flex: 1, display: "flex", gap: 0.25, overflowX: "auto", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }}>
          {SECTIONS.map((x) => {
            const on = x.id === active;
            return (
              <Box key={x.id} data-id={x.id} component="a" href={`#${x.id}`} aria-current={on ? "true" : undefined}
                sx={{ flexShrink: 0, px: 1.5, py: 0.7, borderRadius: 999, fontSize: "0.82rem", fontWeight: on ? 700 : 500, color: on ? "#fff" : T.body, bgcolor: on ? T.greenDark : "transparent", textDecoration: "none", transition: "all .2s", "&:hover": { color: on ? "#fff" : T.greenDark, bgcolor: on ? T.greenDark : T.greenSoft } }}>
                {x.label}
              </Box>
            );
          })}
        </Box>
        <Box aria-hidden sx={{ position: "absolute", left: 0, bottom: 0, height: 2, width: `${progress * 100}%`, background: `linear-gradient(90deg, ${T.green}, #9BEA7E)`, transition: "width .1s linear" }} />
      </Box>
    </Box>
  );
}

function Hero({ c }: { c: HubConfig }) {
  const brands = brandsFor(c.brandType);
  // The "Not sure?" tile only when it fills a gap, so the 3-wide grid never ends on a lone tile
  const n = c.cats.length;
  // "Not sure?" tile fills the last row: on phones (2 columns) when the count is odd,
  // on desktop (3 columns) when it isn't a multiple of 3
  const helpShow = { xs: n % 2 ? "flex" : "none", md: n % 3 ? "block" : "none" };
  const tiles = [...c.cats.map((x) => ({ key: x.key, img: x.img, label: x.title, sub: x.sub, href: x.href })), ...(n % 2 || n % 3 ? [{ key: "help", img: "", label: "Not sure?", sub: "Find your product", href: "#selector" }] : [])];
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", bgcolor: L.cream, pt: { xs: 4, md: 9 }, pb: { xs: 6, md: 10 } }}>
      <LightBackdrop />
      <Box sx={{ ...wrap, position: "relative", display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "1fr 1fr" }, gap: { xs: 3.5, md: 7 }, alignItems: "center" }}>
        <Box>
          <Kicker>Products</Kicker>
          <Box component="h1" sx={{ m: 0, mb: 2.5, fontSize: { xs: "2.4rem", sm: "3rem", md: "3.9rem" }, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.04, color: T.ink }}>
            <Words text={c.h1[0]} />
            <Words text={c.h1[1]} start={250} sx={gradientText} />
          </Box>
          <Lead>{c.lead}</Lead>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: { xs: 0.75, md: 1 }, mt: { xs: 2.5, md: 3 } }}>
            {c.tags.map((t) => (
              <Box key={t} component="span" sx={{ flexShrink: 0, px: { xs: 1.1, md: 1.5 }, py: 0.4, borderRadius: 999, fontSize: { xs: "0.74rem", md: "0.8rem" }, fontWeight: 600, color: T.greenDark, bgcolor: "rgba(255,255,255,0.75)", border: "1px solid #D6EDCE" }}>{t}</Box>
            ))}
          </Box>
          <Box sx={{ display: { xs: "grid", sm: "flex" }, gridTemplateColumns: "1.25fr 1fr", flexWrap: "wrap", gap: 1, mt: { xs: 3, md: 4 } }}>
            <Box component="a" href="#categories" sx={{ ...pillBtn(true), justifyContent: "center", gap: 0.5, px: { xs: 1, sm: 3 }, fontSize: { xs: "0.86rem", sm: "0.95rem" } }}>
              <Box component="span" sx={{ whiteSpace: "nowrap" }}>Browse categories</Box> <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box component={Link} href="/contact" sx={{ ...pillBtn(false), justifyContent: "center", px: { xs: 1.5, sm: 3 }, fontSize: { xs: "0.9rem", sm: "0.95rem" } }}>
              Get a quote
            </Box>
          </Box>
          {brands.length > 0 && (
            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1, mt: { xs: 2, md: 3 } }}>
              <Box component="span" sx={{ fontSize: "0.8rem", fontWeight: 600, color: T.muted, mr: 0.25 }}>Brands</Box>
              {brands.filter((b) => b.brand.logo).slice(0, HERO_BRANDS).map(({ brand, href, external }) => (
                <Box key={brand.slug} component={external ? "a" : Link} href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})} aria-label={brand.name}
                  sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, pl: 0.75, pr: external ? 1 : 0.75, py: 0.6, borderRadius: 999, bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: "0 1px 3px rgba(14,27,18,0.06)", textDecoration: "none", transition: "all .15s", "&:hover": { borderColor: "#BFE5B3", transform: "translateY(-1px)" } }}>
                  <Box sx={{ width: 64, height: 26, display: "grid", placeItems: "center", overflow: "hidden" }}>
                    <Box component="img" src={brand.logo} alt={brand.name} sx={{ display: "block", maxWidth: 56, maxHeight: 22, objectFit: "contain", transform: brand.logoScale ? `scale(${Math.min(brand.logoScale, 1.8)})` : undefined }} />
                  </Box>
                  {external && <ArrowOutwardRoundedIcon sx={{ fontSize: 14, color: T.muted }} />}
                </Box>
              ))}
              {brands.filter((b) => b.brand.logo).length > HERO_BRANDS && (
                <Box component="a" href="#brands" sx={{ display: "inline-flex", alignItems: "center", px: 1.5, py: 0.6, minHeight: 26, borderRadius: 999, bgcolor: T.greenSoft, border: "1px solid #CFEBC6", color: T.greenDark, fontSize: "0.8rem", fontWeight: 700, textDecoration: "none", "&:hover": { bgcolor: "#DDF3D6" } }}>
                  +{brands.filter((b) => b.brand.logo).length - HERO_BRANDS} more
                </Box>
              )}
            </Box>
          )}
        </Box>

        {/* category tiles + "Not sure?": 2 columns on phones, 3 per row on desktop */}
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(3, 1fr)" }, gap: { xs: 1, md: 1.5 } }}>
          {tiles.map((t) => (
            <Box key={t.key} component={t.href.startsWith("#") ? "a" : Link} href={t.href}
              sx={{
                textDecoration: "none", transition: "border-color .2s, box-shadow .2s, transform .2s",
                "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadowHover, transform: "translateY(-4px)" }, "&:hover .tile-go": { color: T.greenDark },
                bgcolor: t.key === "help" ? T.greenSoft : "#fff", borderRadius: { xs: "16px", md: "22px" }, border: `1px solid ${t.key === "help" ? "#CFEBC6" : T.border}`, boxShadow: T.shadow,
                p: { xs: 0.75, md: 1.5 }, display: t.key === "help" ? helpShow : { xs: "flex", md: "block" }, alignItems: "center", gap: 1, minWidth: 0,
              }}>
              <Box sx={{ flexShrink: 0, width: { xs: 52, md: "auto" }, height: { xs: 52, md: 104 }, borderRadius: { xs: "12px", md: "16px" }, bgcolor: t.key === "help" ? "#fff" : T.surface, display: "grid", placeItems: "center", overflow: "hidden" }}>
                {t.img ? (
                  <Box component="img" src={t.img} alt={t.label} loading="eager" sx={{ ...photo, width: "78%", height: "78%" }} />
                ) : (
                  <HelpOutlineRoundedIcon sx={{ fontSize: { xs: 26, md: 48 }, color: T.greenDark }} />
                )}
              </Box>
              <Box sx={{ mt: { xs: 0, md: 1.25 }, textAlign: { xs: "left", md: "center" }, minWidth: 0 }}>
                <Box component="p" sx={{ m: 0, fontSize: { xs: "0.8rem", md: "0.92rem" }, lineHeight: 1.25, fontWeight: 800, color: T.ink }}>{titleCase(t.label)}</Box>
                <Box component="p" className="tile-go" sx={{ m: 0, mt: 0.25, display: "inline-flex", alignItems: "center", gap: 0.25, fontSize: { xs: "0.72rem", md: "0.78rem" }, fontWeight: 600, color: T.muted, transition: "color .2s" }}>
                  {t.sub} <ArrowForwardRoundedIcon sx={{ fontSize: 13 }} />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Stats({ c }: { c: HubConfig }) {
  return (
    <Box sx={{ ...wrap, mt: { xs: -3, md: -5 }, position: "relative", zIndex: 1 }}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: `repeat(${c.stats.length}, 1fr)` }, gap: { xs: 1.5, md: 2 } }}>
        {c.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90}>
            <Box sx={{ height: "100%", boxSizing: "border-box", p: { xs: 2, md: 3 }, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, borderTop: `4px solid ${STAT_TOPS[i % 4]}` }}>
              <Box sx={{ fontSize: { xs: "1.4rem", md: "2.1rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink, lineHeight: 1.1 }}>
                {s.value}
                {s.unit && <Box component="span" sx={{ fontSize: "0.5em", ml: 0.75, color: T.greenDark }}>{s.unit}</Box>}
              </Box>
              <Box component="p" sx={{ m: 0, mt: 1, fontSize: { xs: "0.78rem", md: "0.88rem" }, color: T.body, lineHeight: 1.45 }}>{s.label}</Box>
            </Box>
          </Reveal>
        ))}
      </Box>
    </Box>
  );
}

function Intro({ c }: { c: HubConfig }) {
  const x = c.intro;
  return (
    <Box component="section" id="overview" aria-labelledby="h2-intro" sx={{ scrollMarginTop: 190, py: { xs: 8, md: 12 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" }, gap: { xs: 4, md: 8 }, alignItems: "center" }}>
        <Reveal from="left">
          <Box sx={{ position: "relative", borderRadius: "28px", overflow: "hidden", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
            <Box component="img" src={x.img} alt={x.imgAlt} loading="lazy" sx={{ display: "block", width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} />
          </Box>
        </Reveal>
        <Reveal from="right">
          <Kicker>{x.kicker}</Kicker>
          <H2 id="h2-intro">
            <Box component="span" sx={gradientText}>{x.h2[0]}</Box> {x.h2[1]}
          </H2>
          <Lead>{x.text}</Lead>
          {x.guide && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mt: 3.5 }}>
              <Box component={Link} href={x.guide.href} sx={{ ...pillBtn(false), py: 1.1 }}>
                {x.guide.label} <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
              </Box>
            </Box>
          )}
        </Reveal>
      </Box>
    </Box>
  );
}

function Showcase({ c }: { c: HubConfig }) {
  const [i, setI] = React.useState(0);
  const s = c.cats[i];
  return (
    <Box component="section" id="families" aria-label={`${c.name} families`} sx={{ scrollMarginTop: 190, position: "relative", overflow: "hidden", py: { xs: 6, md: 9 }, background: `linear-gradient(135deg, ${L.mint} 0%, #F3F7FB 60%, #FFF9E8 100%)` }}>
      <Box sx={{ ...wrap, position: "relative" }}>
        <Kicker>Families · hover or tap to switch</Kicker>
        <Box role="tablist" aria-label="Families" sx={{ display: "flex", gap: { xs: 1.5, md: 2.5 }, alignItems: "stretch", mb: { xs: 3, md: 2 } }}>
          <Box sx={{ position: "relative", width: 34, flexShrink: 0, borderRadius: 999, bgcolor: "#fff", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.08)", display: { xs: "none", sm: "block" } }}>
            <Box sx={{ position: "absolute", left: 4, width: 26, height: 26, borderRadius: "50%", bgcolor: T.green, top: `calc(4px + ${i} * (100% - 8px - 26px) / ${Math.max(1, c.cats.length - 1)})`, transition: "top .25s cubic-bezier(.2,.8,.2,1)", boxShadow: "0 2px 6px rgba(46,139,30,0.35)" }} />
          </Box>
          <Box sx={{ display: "flex", flexDirection: { xs: "row", sm: "column" }, gap: { xs: 1, sm: 0.25 }, flexWrap: "wrap" }}>
            {c.cats.map((x, k) => (
              <Box key={x.key} component="button" role="tab" aria-selected={k === i} onClick={() => setI(k)} onMouseEnter={() => setI(k)} onFocus={() => setI(k)}
                sx={{ textAlign: "left", cursor: "pointer", border: 0, bgcolor: { xs: k === i ? "#fff" : "transparent", sm: "transparent" }, borderRadius: 999, px: { xs: 1.5, sm: 0 }, py: { xs: 0.75, sm: 0.6 }, fontFamily: "inherit", fontSize: { xs: "0.9rem", md: "1.1rem" }, fontWeight: k === i ? 700 : 500, color: k === i ? T.greenDark : T.body, transition: "color .2s", "&:hover": { color: T.greenDark } }}>
                {x.title}
              </Box>
            ))}
          </Box>
        </Box>
        <Box key={s.key} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.15fr 0.85fr" }, gap: { xs: 3, md: 6 }, alignItems: "center", minHeight: { md: 420 } }}>
          <Box sx={{ display: "grid", placeItems: "center", height: { xs: 260, md: 420 }, borderRadius: "32px", bgcolor: "#fff", boxShadow: "0 30px 60px -30px rgba(14,27,18,0.18)", overflow: "hidden", animation: "wordIn .3s cubic-bezier(.2,.8,.2,1) both" }}>
            <Box component="img" src={s.img} alt={s.title} sx={{ height: { xs: 190, md: 320 }, width: "auto", maxWidth: "80%", ...photo }} />
          </Box>
          <Box sx={{ animation: "wordIn .3s cubic-bezier(.2,.8,.2,1) .05s both" }}>
            <Box component="h2" sx={{ m: 0, mb: 2, fontSize: { xs: "2.2rem", md: "3.4rem" }, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1, color: T.ink }}>{titleCase(s.title)}</Box>
            <Box component="p" sx={{ m: 0, mb: 2, maxWidth: 520, fontSize: { xs: "1rem", md: "1.12rem" }, lineHeight: 1.7, color: T.body }}>{s.text}</Box>
            <Box component="span" sx={{ display: "inline-block", mb: 3.5, px: 1.5, py: 0.6, borderRadius: 999, bgcolor: "#fff", color: T.greenDark, fontSize: "0.85rem", fontWeight: 700 }}>{s.tag}</Box>
            <Box>
              <Box component={Link} href={s.href} sx={{ ...pillBtn(false), bgcolor: T.ink, color: "#fff", border: 0, "&:hover": { bgcolor: T.greenDark, color: "#fff" } }}>
                View {titleCase(s.title)} <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function CatCard({ x }: { x: HubCat }) {
  return (
    <Box component={Link} href={x.href}
      sx={{
        display: "flex", flexDirection: "column", height: "100%", boxSizing: "border-box", borderRadius: { xs: "16px", sm: "22px" }, bgcolor: "#fff", border: `1px solid ${T.border}`,
        overflow: "hidden", textDecoration: "none", color: "inherit", transition: "transform .25s, box-shadow .25s, border-color .25s",
        "&:hover": { transform: "translateY(-4px)", boxShadow: T.shadowHover, borderColor: "#CFEBC6" },
        "&:hover .go": { bgcolor: T.green, color: T.greenDeep }, "&:hover img": { transform: "scale(1.06)" },
      }}>
      <Box sx={{ height: { xs: 150, sm: 210 }, bgcolor: x.tint, display: "grid", placeItems: "center", overflow: "hidden" }}>
        <Box component="img" src={x.img} alt={x.title} loading="lazy" sx={{ height: { xs: 120, sm: 170 }, width: "auto", maxWidth: "78%", transition: "transform .4s", ...photo }} />
      </Box>
      <Box sx={{ p: { xs: 1.75, sm: 2.75 }, display: "flex", flexDirection: "column", flex: 1 }}>
        <Box component="h3" sx={{ m: 0, mb: 0.75, fontSize: { xs: "1.05rem", sm: "1.3rem" }, lineHeight: 1.25, fontWeight: 800, color: T.ink, letterSpacing: "-0.01em" }}>{titleCase(x.title)}</Box>
        <Box component="p" sx={{ m: 0, mb: 2, fontSize: { xs: "0.85rem", sm: "0.92rem" }, lineHeight: 1.55, color: T.body, flex: 1 }}>{x.text}</Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
          <Box component="span" sx={{ px: 1.25, py: 0.5, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: "0.78rem", fontWeight: 700, whiteSpace: "nowrap" }}>{x.tag}</Box>
          <Box className="go" component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, whiteSpace: "nowrap", px: 1.5, py: 0.6, borderRadius: 999, border: `1px solid ${T.border}`, fontSize: "0.82rem", fontWeight: 700, color: T.ink, transition: "all .2s" }}>
            View range <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function Categories({ c }: { c: HubConfig }) {
  return (
    <Box component="section" id="categories" aria-labelledby="h2-cats" sx={{ py: { xs: 7, md: 10 }, bgcolor: T.surface, scrollMarginTop: 190 }}>
      <Box sx={wrap}>
        <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
          <Kicker>Our categories</Kicker>
          <H2 id="h2-cats">{c.categories.title}</H2>
          <Lead center>{c.categories.lead}</Lead>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(3, 1fr)" }, gap: { xs: 1.5, md: 2.5 } }}>
          {c.cats.map((x, i) => (
            <Reveal key={x.key} delay={(i % 3) * 80}>
              <CatCard x={x} />
            </Reveal>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function RangeChart({ chart }: { chart: NonNullable<HubConfig["chart"]> }) {
  const [ref, on] = useInView<HTMLDivElement>(0.25);
  const lo = Math.log10(chart.min), hi = Math.log10(chart.max);
  const pos = (v: number) => Math.round(((Math.log10(v) - lo) / (hi - lo)) * 10000) / 100;
  return (
    <Box ref={ref} sx={{ p: { xs: 2.5, md: 4 }, borderRadius: "24px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
      <Box component="h3" sx={{ m: 0, mb: 0.5, fontSize: "1.05rem", fontWeight: 800, color: T.ink }}>{titleCase(chart.title)}</Box>
      <Box component="p" sx={{ m: 0, mb: 3, fontSize: "0.85rem", color: T.muted }}>{chart.note}</Box>
      <Box sx={{ display: "grid", gap: 2.25 }}>
        {chart.rows.map((p, i) => (
          <Box key={p.name}>
            <Box sx={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", columnGap: 2, mb: 0.75, fontSize: "0.88rem" }}>
              <Box component="span" sx={{ fontWeight: 700, color: T.ink }}>{p.name}</Box>
              <Box component="span" sx={{ color: T.body }}>{p.note}</Box>
            </Box>
            <Box sx={{ position: "relative", height: 12, borderRadius: 999, bgcolor: T.surface, overflow: "hidden" }}>
              <Box sx={{ position: "absolute", top: 0, bottom: 0, left: `${pos(p.from)}%`, width: on ? `${Math.max(2, pos(p.to) - pos(p.from))}%` : 0, borderRadius: 999, bgcolor: p.color, transition: `width 1.1s cubic-bezier(.2,.8,.2,1) ${i * 150}ms` }} />
            </Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1.5, fontSize: "0.72rem", color: T.muted }}>
        {chart.ticks.map((t, i) => <span key={t}>{t}{i === chart.ticks.length - 1 ? ` ${chart.unit}` : ""}</span>)}
      </Box>
    </Box>
  );
}

function Why({ c }: { c: HubConfig }) {
  return (
    <Box component="section" id="why" aria-labelledby="h2-why" sx={{ scrollMarginTop: 190, py: { xs: 8, md: 11 } }}>
      <Box sx={wrap}>
        <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
          <Kicker>Buying from Valvenok</Kicker>
          <H2 id="h2-why">{c.why.title}</H2>
        </Box>
        <Box sx={{ display: { xs: "grid", md: "flex" }, gridTemplateColumns: "repeat(2, auto)", justifyContent: "center", alignItems: "center", gap: { xs: 1.5, md: 2 }, mb: { xs: 7, md: 10 } }}>
          {c.why.circles.map(([big, small], k) => (
            <React.Fragment key={big}>
              {k > 0 && <Box aria-hidden sx={{ display: { xs: "none", md: "block" }, fontSize: "2.4rem", fontWeight: 300, color: T.green, lineHeight: 1 }}>+</Box>}
              <Reveal from="zoom" delay={k * 120}>
                <Box sx={{ width: { xs: 132, sm: 160, md: 200 }, aspectRatio: "1 / 1", borderRadius: "50%", border: `1.5px solid ${T.ink}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", p: 2, boxSizing: "border-box", bgcolor: "#fff", transition: "all .25s", "&:hover": { bgcolor: T.greenSoft, borderColor: T.greenDark, transform: "translateY(-4px)" } }}>
                  <Box sx={{ fontSize: { xs: "1.05rem", md: "1.45rem" }, fontWeight: 800, letterSpacing: "-0.02em", color: T.ink, lineHeight: 1.1 }}>
                    {big}<Box component="span" sx={{ color: T.green }}>.</Box>
                  </Box>
                  <Box sx={{ mt: 0.75, fontSize: { xs: "0.72rem", md: "0.85rem" }, color: T.body, lineHeight: 1.3 }}>{small}</Box>
                </Box>
              </Reveal>
            </React.Fragment>
          ))}
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: c.chart ? "1fr 1fr" : "1fr" }, gap: { xs: 5, md: 8 }, alignItems: "center" }}>
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", display: "grid", gridTemplateColumns: { xs: "1fr", md: c.chart ? "1fr" : "1fr 1fr" }, gap: { xs: 3, md: 3.5 } }}>
            {c.why.benefits.map((b, k) => (
              <Reveal key={b.title} from="left" delay={k * 100}>
                <Box component="li" sx={{ display: "flex", gap: 2.5, alignItems: "center" }}>
                  <Box sx={{ flexShrink: 0, width: 58, height: 58, borderRadius: "50%", bgcolor: T.greenSoft, border: "1px solid #CFEBC6", color: T.greenDark, display: "grid", placeItems: "center", "& svg": { fontSize: 28 } }}>{b.icon}</Box>
                  <Box>
                    <Box component="h3" sx={{ m: 0, fontSize: { xs: "1.15rem", md: "1.35rem" }, fontWeight: 700, color: T.ink, letterSpacing: "-0.01em" }}>{titleCase(b.title)}</Box>
                    <Box component="p" sx={{ m: 0, mt: 0.25, fontSize: "0.95rem", color: T.body, lineHeight: 1.55 }}>{b.text}</Box>
                  </Box>
                </Box>
              </Reveal>
            ))}
          </Box>
          {c.chart && (
            <Reveal from="right">
              <RangeChart chart={c.chart} />
            </Reveal>
          )}
        </Box>
      </Box>
    </Box>
  );
}

function Selector({ c }: { c: HubConfig }) {
  const [i, setI] = React.useState(0);
  const pick = c.which[i];
  const x = c.cats.find((k) => k.key === pick.key) ?? c.cats[0];
  return (
    <Box component="section" id="selector" aria-labelledby="h2-which" sx={{ scrollMarginTop: 190, py: { xs: 8, md: 11 }, bgcolor: T.surface }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 4 }}>
          <Kicker>Quick selector</Kicker>
          <H2 id="h2-which">Which One Do I Need?</H2>
          <Lead>Choose what matters most and we’ll point you to the right category.</Lead>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 2.5, md: 4 }, alignItems: "stretch" }}>
          <Box sx={{ display: "grid", gap: 1 }}>
            {c.which.map((w, k) => {
              const on = k === i;
              return (
                <Box key={w.app} component="button" onClick={() => setI(k)} aria-pressed={on}
                  sx={{ textAlign: "left", cursor: "pointer", fontFamily: "inherit", fontSize: "0.95rem", fontWeight: on ? 700 : 500, px: 2.25, py: 1.5, borderRadius: "14px", border: `1px solid ${on ? "#BFE5B3" : T.border}`, bgcolor: on ? T.greenSoft : "#fff", color: on ? T.greenDeep : T.ink, display: "flex", alignItems: "center", gap: 1.5, transition: "all .2s", "&:hover": { borderColor: "#BFE5B3" } }}>
                  <Box component="span" aria-hidden sx={{ flexShrink: 0, width: 18, height: 18, borderRadius: "50%", border: `2px solid ${on ? T.greenDark : "#C5D0C8"}`, display: "grid", placeItems: "center" }}>
                    <Box component="span" sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: T.greenDark, transform: on ? "scale(1)" : "scale(0)", transition: "transform .2s" }} />
                  </Box>
                  <Box component="span" sx={{ flex: 1 }}>{w.app}</Box>
                </Box>
              );
            })}
          </Box>
          <Box key={i} sx={{ borderRadius: "24px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, overflow: "hidden", display: "flex", flexDirection: "column", animation: "wordIn .45s cubic-bezier(.2,.8,.2,1) both" }}>
            <Box sx={{ height: { xs: 200, md: 260 }, bgcolor: x.tint, display: "grid", placeItems: "center", overflow: "hidden" }}>
              <Box component="img" src={x.img} alt={x.title} sx={{ height: { xs: 160, md: 210 }, width: "auto", maxWidth: "70%", ...photo }} />
            </Box>
            <Box sx={{ p: { xs: 2.5, md: 3.5 } }}>
              <Box component="p" sx={{ m: 0, mb: 0.75, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase !important", color: T.muted }}>Start with</Box>
              <Box component="p" sx={{ m: 0, mb: 2.5, fontSize: { xs: "1.2rem", md: "1.4rem" }, fontWeight: 800, color: T.ink, lineHeight: 1.3 }}>{pick.pick}</Box>
              <Box component={Link} href={x.href} sx={pillBtn(true)}>
                Go to {titleCase(x.title)} <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function Specifying({ c }: { c: HubConfig }) {
  return (
    <Box component="section" id="specifying" aria-labelledby="h2-spec" sx={{ py: { xs: 8, md: 11 }, scrollMarginTop: 190 }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 4 }}>
          <Kicker>Before you order</Kicker>
          <H2 id="h2-spec">What to Include in Your Enquiry</H2>
          <Lead>{c.checks.lead}</Lead>
        </Box>
        <Box component="ol" sx={{ m: 0, p: 0, listStyle: "none", display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 2 }}>
          {c.checks.items.map(([k, v], i) => (
            <Box component="li" key={k} sx={{ display: "flex", gap: 2, p: 2.5, borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
              <Box sx={{ flexShrink: 0, width: 36, height: 36, borderRadius: "50%", bgcolor: T.greenSoft, color: T.greenDark, fontWeight: 800, display: "grid", placeItems: "center" }}>{i + 1}</Box>
              <Box>
                <Box component="h3" sx={{ m: 0, mb: 0.5, fontSize: "1rem", fontWeight: 800, color: T.ink }}>{titleCase(k)}</Box>
                <Box component="p" sx={{ m: 0, color: T.body, lineHeight: 1.65, fontSize: "0.93rem" }}>{v}</Box>
              </Box>
            </Box>
          ))}
        </Box>
        {c.checks.guide && (
          <Box sx={{ mt: 3 }}>
            <Box component={Link} href={c.checks.guide.href} sx={{ ...pillBtn(false), py: 1.1 }}>
              {c.checks.guide.label} <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}

function Standards({ c }: { c: HubConfig }) {
  return (
    <Box component="section" id="standards" aria-labelledby="h2-std" sx={{ scrollMarginTop: 190, py: { xs: 7, md: 10 }, bgcolor: T.surface }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 4 }}>
          <Kicker>Standards</Kicker>
          <H2 id="h2-std">Standards Explained</H2>
          <Lead>{c.standards.lead}</Lead>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(3, 1fr)" }, gap: 2 }}>
          {c.standards.items.map(([code, what, where], i) => (
            <Reveal key={code} delay={(i % 3) * 70}>
              <Box sx={{ height: "100%", boxSizing: "border-box", p: 2.5, borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
                <Box component="h3" sx={{ m: 0, mb: 1, fontSize: "1.3rem", fontWeight: 800, letterSpacing: "-0.02em", ...gradientText }}>{code}</Box>
                <Box component="p" sx={{ m: 0, mb: 1.5, fontSize: "0.9rem", lineHeight: 1.55, color: T.body }}>{what}</Box>
                <Box component="p" sx={{ m: 0, fontSize: "0.78rem", fontWeight: 700, color: T.muted }}>Where: {where}</Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Brands({ c }: { c: HubConfig }) {
  const list = brandsFor(c.brandType);
  if (!list.length) return null;
  return (
    <Box component="section" id="brands" aria-labelledby="h2-brands" sx={{ scrollMarginTop: 190, py: { xs: 8, md: 11 } }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 4 }}>
          <Kicker>Shop by brand</Kicker>
          <H2 id="h2-brands">{c.brands.title}</H2>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: { xs: 1.25, sm: 2.5 } }}>
          {list.map(({ brand, text, href, external }, i) => (
            <Reveal key={brand.slug} delay={(i % 4) * 80}>
              <Box sx={{ height: "100%", boxSizing: "border-box", p: { xs: 2, sm: 3 }, borderRadius: { xs: "18px", sm: "22px" }, bgcolor: "#fff", border: `1px solid ${T.border}`, display: "flex", flexDirection: "column" }}>
                <Box sx={{ height: { xs: 40, sm: 52 }, display: "flex", alignItems: "center", mb: { xs: 1.25, sm: 2 } }}>
                  {brand.logo ? (
                    <Box component="img" src={brand.logo} alt={`${brand.name} logo`} sx={{ height: { xs: 32, sm: 44 }, maxWidth: { xs: "100%", sm: 150 }, objectFit: "contain", display: "block", transform: brand.logoScale ? `scale(${Math.min(brand.logoScale, 1.6)})` : undefined, transformOrigin: "left center" }} />
                  ) : (
                    <Box sx={{ fontSize: "1.2rem", fontWeight: 800, color: T.ink }}>{brand.name}</Box>
                  )}
                </Box>
                <Box component="p" sx={{ m: 0, mb: 2, fontSize: { xs: "0.85rem", sm: "0.93rem" }, lineHeight: 1.55, color: T.body, flex: 1 }}>{text}</Box>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {external ? (
                    <Box component="a" href={href} target="_blank" rel="noopener" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.5, py: 0.6, borderRadius: 999, border: `1px solid ${T.border}`, color: T.ink, fontSize: "0.82rem", fontWeight: 700, textDecoration: "none", "&:hover": { borderColor: T.greenDark, color: T.greenDark } }}>
                      Visit website <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} />
                    </Box>
                  ) : (
                    <Box component={Link} href={href} sx={{ px: 1.5, py: 0.6, borderRadius: 999, bgcolor: T.greenSoft, border: "1px solid #CFEBC6", color: T.greenDark, fontSize: "0.82rem", fontWeight: 700, textDecoration: "none", "&:hover": { bgcolor: "#DDF3D6" } }}>
                      View range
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

function Faq({ c }: { c: HubConfig }) {
  return (
    <Box component="section" id="faq" aria-labelledby="h2-faq" sx={{ scrollMarginTop: 190, py: { xs: 7, md: 10 }, bgcolor: T.surface }}>
      <Box sx={{ ...wrap, maxWidth: 900 }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Kicker>FAQ</Kicker>
          <H2 id="h2-faq">{c.faq.title}</H2>
        </Box>
        <Box sx={{ display: "grid", gap: 1.25 }}>
          {c.faq.items.map((f, i) => (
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

function Cta({ c }: { c: HubConfig }) {
  return (
    <Box component="section" aria-labelledby="h2-cta" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        <Box sx={{ p: { xs: 3.5, md: 6 }, borderRadius: "28px", background: `linear-gradient(120deg, ${L.mint} 0%, #EAF4FF 55%, #FFF7DD 100%)`, border: `1px solid ${T.border}`, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, justifyContent: "space-between", gap: 3 }}>
          <Box>
            <Box component="h2" id="h2-cta" sx={{ m: 0, mb: 1, fontSize: { xs: "1.6rem", md: "2.2rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink }}>{c.cta.title}</Box>
            <Box component="p" sx={{ m: 0, maxWidth: 620, lineHeight: 1.7, color: T.body }}>{c.cta.text}</Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", flexShrink: 0 }}>
            <Box component={Link} href="/contact" sx={pillBtn(true)}>
              Request a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box component={Link} href="/quick-order" sx={pillBtn(false)}>Quick Order</Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function CategoryHub({ config: c }: { config: HubConfig }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <MotionRoot sx={{ ...textReset, bgcolor: "#fff" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Hero c={c} />
      <Stats c={c} />
      <SectionNav c={c} />
      <Intro c={c} />
      <Showcase c={c} />
      <Categories c={c} />
      <Why c={c} />
      <Selector c={c} />
      <Specifying c={c} />
      <Standards c={c} />
      <Brands c={c} />
      <Faq c={c} />
      <Cta c={c} />
    </MotionRoot>
  );
}
