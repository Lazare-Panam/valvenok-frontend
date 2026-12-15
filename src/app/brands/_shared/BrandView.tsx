"use client";

// Shared brand page in the Susin brand-page format (brands/susin/SusinBrandView.tsx):
// logo hero with category chips, stats, an intro with "which series for which job",
// a filterable grid of the brand's series already on Valvenok, catalogue downloads,
// guide links, an FAQ with icons (+ FAQPage JSON-LD) and a quote CTA.
// Each brand passes its own data from a small "use client" view file, so icons can be
// passed as components. The grid is rendered on the server too (all tab by default).

import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { MotionRoot, Words, Reveal, gradientText, L, PASTELS } from "@/src/app/Common/LightMotion";
import { wrap, Kicker, H2, Lead, pillBtn } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";

export type BrandCategory = { id: string; title: string; lead: string; href?: string; icon: SvgIconComponent };
export type BrandCard = { key: string; code: string; name: string; kind: string; cat: string; text: string; tag: string; img?: string; href: string };
export type BrandDoc = { label: string; href: string; kind?: string; cover?: string };
export type BrandConfig = {
  name: string;
  logo: string;
  logoHeight?: number;
  /** h1 line 1 (brand) and line 2 (gradient) */
  h1: [string, string];
  heroText: string;
  /** Soft hero tint (top of the gradient) */
  heroTint?: string;
  website?: { label: string; url: string };
  categories: BrandCategory[];
  cards: BrandCard[];
  stats: { value: string; unit: string; label: string }[];
  intro: { title: string; paragraphs: string[] };
  which: { job: string; pick: string; href: string }[];
  docs?: BrandDoc[];
  docsNote?: string;
  guides?: { label: string; href: string }[];
  faq: { q: string; a: string; icon: SvgIconComponent }[];
  cta: { title: string; text: string; allHref: string; allLabel: string };
  rangeTitle: string;
};

const photo = { objectFit: "contain", mixBlendMode: "multiply" } as const;

function Hero({ c }: { c: BrandConfig }) {
  const count = (id: string) => c.cards.filter((x) => x.cat === id).length;
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", background: `linear-gradient(180deg, ${c.heroTint ?? L.mint} 0%, #FBFDF8 55%, #FFFFFF 100%)`, pt: { xs: 5, md: 8 }, pb: { xs: 5, md: 7 } }}>
      <Box aria-hidden sx={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(46,139,30,0.10) 1px, transparent 1px)", backgroundSize: "22px 22px", maskImage: "linear-gradient(180deg, black, transparent 80%)", pointerEvents: "none" }} />
      <Box sx={{ ...wrap, position: "relative", textAlign: "center" }}>
        <Box sx={{ mx: "auto", mb: 2.5, minWidth: 92, width: "fit-content", px: 2, height: 92, borderRadius: "24px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, display: "grid", placeItems: "center" }}>
          <Box component="img" src={c.logo} alt={c.name} sx={{ height: c.logoHeight ?? 56, maxWidth: 180, objectFit: "contain" }} />
        </Box>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Kicker>Brand</Kicker>
        </Box>
        <Box component="h1" sx={{ m: 0, mb: 2, fontSize: { xs: "2.3rem", sm: "3.1rem", md: "4rem" }, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.04, color: T.ink }}>
          <Words text={c.h1[0]} />
          <Words text={c.h1[1]} start={200} sx={gradientText} />
        </Box>
        <Box component="p" sx={{ m: 0, mx: "auto", maxWidth: 720, fontSize: { xs: "1rem", md: "1.12rem" }, lineHeight: 1.7, color: T.body }}>{c.heroText}</Box>
        <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 1.25, mt: 3.5 }}>
          <Box component="a" href="#range" sx={pillBtn(true)}>
            Browse the range <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
          </Box>
          {c.docs?.length ? <Box component="a" href="#catalogues" sx={pillBtn(false)}>Catalogues</Box> : null}
          <Box component={Link} href="/contact" sx={pillBtn(false)}>Get a quote</Box>
          {c.website && (
            <Box component="a" href={c.website.url} target="_blank" rel="noopener" sx={pillBtn(false)}>
              {c.website.label} <ArrowOutwardRoundedIcon sx={{ fontSize: 17 }} />
            </Box>
          )}
        </Box>
        {c.categories.length > 1 && (
          <Box sx={{ mt: { xs: 4, md: 5 }, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 1 }}>
            {c.categories.map((cat, i) => (
              <Box key={cat.id} component="a" href={`#${cat.id}`}
                sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 1.75, py: 1, borderRadius: 999, bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, textDecoration: "none", color: T.ink, fontSize: "0.9rem", fontWeight: 700, animation: `wordIn .6s cubic-bezier(.2,.8,.2,1) ${300 + i * 60}ms both`, transition: "all .15s", "&:hover": { borderColor: "#BFE5B3", color: T.greenDark, transform: "translateY(-2px)" }, "& svg": { fontSize: 18, color: T.greenDark } }}>
                <cat.icon />
                {cat.title}
                <Box component="span" sx={{ px: 0.9, py: 0.1, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: "0.74rem" }}>{count(cat.id)}</Box>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}

function Stats({ c }: { c: BrandConfig }) {
  return (
    <Box sx={{ ...wrap, mt: { xs: 1, md: 2 }, position: "relative", zIndex: 1 }}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: `repeat(${c.stats.length}, 1fr)` }, gap: { xs: 1.5, md: 2 } }}>
        {c.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90}>
            <Box sx={{ height: "100%", boxSizing: "border-box", p: { xs: 2, md: 3 }, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, borderTop: `4px solid ${[L.lime, L.sky, L.sun, "rgba(183,166,240,0.6)"][i % 4]}` }}>
              <Box sx={{ fontSize: { xs: "1.4rem", md: "2rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink, lineHeight: 1.1 }}>
                {s.value}
                {s.unit && <Box component="span" sx={{ fontSize: "0.5em", ml: 0.75, color: T.greenDark }}>{s.unit}</Box>}
              </Box>
              <Box component="p" sx={{ m: 0, mt: 0.75, fontSize: "0.85rem", color: T.body, lineHeight: 1.4 }}>{s.label}</Box>
            </Box>
          </Reveal>
        ))}
      </Box>
    </Box>
  );
}

function Intro({ c }: { c: BrandConfig }) {
  return (
    <Box component="section" aria-labelledby="h2-about" sx={{ pt: { xs: 7, md: 10 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1fr 1fr" }, gap: { xs: 4, md: 6 }, alignItems: "start" }}>
        <Box>
          <Kicker>About the brand</Kicker>
          <H2 id="h2-about">{c.intro.title}</H2>
          {c.intro.paragraphs.map((p) => (
            <Box key={p.slice(0, 24)} component="p" sx={{ m: 0, mb: 2, fontSize: "1rem", lineHeight: 1.75, color: T.body }}>{p}</Box>
          ))}
        </Box>
        <Box sx={{ p: { xs: 2.5, md: 3 }, borderRadius: "22px", bgcolor: T.surface, border: `1px solid ${T.border}` }}>
          <Box component="h3" sx={{ m: 0, mb: 2, fontSize: "1.15rem", fontWeight: 800, color: T.ink }}>Which Series For Which Job</Box>
          <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 1 }}>
            {c.which.map((w, i) => (
              <Box component="li" key={w.job}>
                <Box component={Link} href={w.href}
                  sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 1.5, borderRadius: "14px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .15s", "&:hover": { borderColor: T.greenDark, transform: "translateX(3px)" } }}>
                  <Box sx={{ flexShrink: 0, width: 10, height: 10, borderRadius: "50%", bgcolor: PASTELS[i % PASTELS.length].ink }} />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ fontSize: "0.82rem", color: T.muted, lineHeight: 1.35 }}>{w.job}</Box>
                    <Box sx={{ fontSize: "0.95rem", fontWeight: 700, color: T.ink, lineHeight: 1.35 }}>{w.pick}</Box>
                  </Box>
                  <ArrowForwardRoundedIcon sx={{ fontSize: 18, color: T.greenDark }} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function ProductCard({ s, cat, brand, logo }: { s: BrandCard; cat?: BrandCategory; brand: string; logo: string }) {
  return (
    <Box sx={{ position: "relative", display: "flex", flexDirection: "column", height: "100%", boxSizing: "border-box", borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${T.border}`, overflow: "hidden", transition: "transform .25s, box-shadow .25s, border-color .25s", "&:hover": { transform: "translateY(-4px)", boxShadow: T.shadowHover, borderColor: "#CFEBC6" }, "&:hover .pic": { transform: "scale(1.06)" } }}>
      <Box component={Link} href={s.href} aria-label={`${brand} ${s.name}`} sx={{ position: "relative", display: "block", aspectRatio: "1 / 1", bgcolor: "#FAFAFA", borderBottom: `1px solid ${T.border}`, overflow: "hidden" }}>
        <Box className="pic" component="img" src={s.img ?? logo} alt={`${brand} ${s.name}`} loading="lazy"
          sx={{ position: "absolute", inset: s.img ? "12%" : "30%", width: s.img ? "76%" : "40%", height: s.img ? "76%" : "40%", transition: "transform .4s", ...photo }} />
        {cat && (
          <Box component="span" sx={{ position: "absolute", top: 10, left: 10, display: { xs: "none", sm: "inline-flex" }, alignItems: "center", gap: 0.5, px: 1, py: 0.4, borderRadius: 999, bgcolor: "#fff", border: `1px solid ${T.border}`, fontSize: "0.68rem", fontWeight: 700, color: T.greenDark, "& svg": { fontSize: 13 } }}>
            <cat.icon /> {cat.title}
          </Box>
        )}
        <Box component="span" sx={{ position: "absolute", top: 10, right: 10, px: 1, py: 0.4, borderRadius: 999, bgcolor: T.ink, color: "#fff", fontSize: "0.68rem", fontWeight: 800, letterSpacing: "0.04em" }}>{s.code}</Box>
      </Box>
      <Box sx={{ p: { xs: 1.5, sm: 2 }, display: "flex", flexDirection: "column", flex: 1 }}>
        <Box sx={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: T.muted }}>{brand} · {s.kind}</Box>
        <Box component={Link} href={s.href} sx={{ mt: 0.4, mb: 0.75, fontSize: { xs: "0.92rem", sm: "1.02rem" }, lineHeight: 1.25, fontWeight: 800, color: T.ink, textDecoration: "none", "&:hover": { color: T.greenDark } }}>{s.name}</Box>
        <Box sx={{ mb: 1.5, fontSize: { xs: "0.85rem", sm: "0.92rem" }, fontWeight: 800, color: T.greenDark, lineHeight: 1.35 }}>{s.tag}</Box>
        <Box component="p" sx={{ display: { xs: "none", sm: "-webkit-box" }, m: 0, mb: 2, fontSize: "0.84rem", lineHeight: 1.5, color: T.body, flex: 1, overflow: "hidden", WebkitLineClamp: 3, WebkitBoxOrient: "vertical" }}>{s.text}</Box>
        <Box sx={{ mt: "auto", display: "flex", gap: 0.75 }}>
          <Box component={Link} href={s.href}
            sx={{ flex: 1, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 0.5, py: 0.9, borderRadius: 999, bgcolor: T.ink, color: "#fff", fontSize: { xs: "0.78rem", sm: "0.84rem" }, fontWeight: 700, textDecoration: "none", transition: "background .15s", "&:hover": { bgcolor: T.greenDark } }}>
            View range <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
          </Box>
          <Box component={Link} href="/contact" title="Request a quote"
            sx={{ display: { xs: "none", sm: "inline-flex" }, alignItems: "center", justifyContent: "center", px: 1.5, borderRadius: 999, border: `1px solid ${T.border}`, color: T.ink, fontSize: "0.84rem", fontWeight: 700, textDecoration: "none", "&:hover": { borderColor: T.greenDark, color: T.greenDark } }}>
            Quote
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function Range({ c }: { c: BrandConfig }) {
  const [tab, setTab] = React.useState("all");
  React.useEffect(() => {
    const sync = () => {
      const h = window.location.hash.slice(1);
      if (c.categories.some((x) => x.id === h)) setTab(h);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [c.categories]);
  const shown = tab === "all" ? c.cards : c.cards.filter((x) => x.cat === tab);
  const active = c.categories.find((x) => x.id === tab);
  const tabs = [{ id: "all", title: "All", n: c.cards.length, icon: null as null | SvgIconComponent }, ...c.categories.map((x) => ({ id: x.id, title: x.title, n: c.cards.filter((k) => k.cat === x.id).length, icon: x.icon }))];
  return (
    <Box component="section" id="range" aria-labelledby="h2-range" sx={{ py: { xs: 7, md: 10 }, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Box sx={{ textAlign: "center", mb: { xs: 3, md: 4 } }}>
          <Kicker>The range</Kicker>
          <H2 id="h2-range">{c.rangeTitle}</H2>
          <Lead center>Every {c.name} range we list on Valvenok. Open one for its specifications, models and a quote.</Lead>
        </Box>

        {c.categories.length > 1 && (
          <Box role="tablist" aria-label="Category" sx={{ position: { xs: "static", sm: "sticky" }, top: { sm: 132 }, zIndex: 2, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 0.75, p: { xs: 0, sm: 0.75 }, mb: 3, mx: "auto", width: { xs: "100%", sm: "fit-content" }, maxWidth: "100%", borderRadius: { xs: 0, sm: "28px" }, bgcolor: { xs: "transparent", sm: "rgba(255,255,255,0.92)" }, border: { xs: "none", sm: `1px solid ${T.border}` }, boxShadow: { xs: "none", sm: T.shadow }, backdropFilter: { sm: "blur(8px)" } }}>
            {tabs.map((t) => {
              const on = t.id === tab;
              return (
                <Box key={t.id} id={t.id === "all" ? undefined : t.id} component="button" type="button" role="tab" aria-selected={on} onClick={() => setTab(t.id)}
                  sx={{ flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 0.6, cursor: "pointer", fontFamily: "inherit", px: { xs: 1.4, sm: 1.75 }, py: { xs: 0.75, sm: 0.9 }, borderRadius: 999, border: { xs: `1px solid ${on ? T.greenDark : T.border}`, sm: "none" }, outline: "none", "&:focus-visible": { boxShadow: `0 0 0 3px ${T.green}` }, bgcolor: on ? T.greenDark : { xs: "#fff", sm: "transparent" }, color: on ? "#fff" : T.ink, fontSize: { xs: "0.82rem", sm: "0.86rem" }, fontWeight: 700, whiteSpace: "nowrap", transition: "all .15s", scrollMarginTop: 200, "& svg": { fontSize: 17 }, "&:hover": { bgcolor: on ? T.greenDark : T.greenSoft } }}>
                  {t.icon && <t.icon />} {t.title}
                  <Box component="span" sx={{ px: 0.75, borderRadius: 999, bgcolor: on ? "rgba(255,255,255,0.22)" : T.greenSoft, color: on ? "#fff" : T.greenDark, fontSize: "0.72rem" }}>{t.n}</Box>
                </Box>
              );
            })}
          </Box>
        )}

        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1, mb: 2 }}>
          <Box sx={{ fontSize: "0.9rem", color: T.body }}>
            Showing <b>{shown.length}</b> {shown.length === 1 ? "range" : "ranges"}{active ? ` · ${active.lead}` : ""}
          </Box>
          {active?.href && (
            <Box component={Link} href={active.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, color: T.greenDark, fontWeight: 700, fontSize: "0.88rem", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
              See all {active.title} <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
            </Box>
          )}
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(3, 1fr)", lg: "repeat(4, 1fr)" }, gap: { xs: 1.25, md: 2.25 } }}>
          {shown.map((s, i) => (
            <Reveal key={s.key} delay={(i % 4) * 50}>
              <ProductCard s={s} cat={c.categories.length > 1 ? c.categories.find((x) => x.id === s.cat) : undefined} brand={c.name} logo={c.logo} />
            </Reveal>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Catalogues({ c }: { c: BrandConfig }) {
  if (!c.docs?.length) return null;
  return (
    <Box component="section" id="catalogues" aria-labelledby="h2-cat" sx={{ py: { xs: 7, md: 10 }, bgcolor: T.surface, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 3.5 }}>
          <Kicker>Downloads</Kicker>
          <H2 id="h2-cat">{c.name} Catalogues</H2>
          <Lead>{c.docsNote ?? "The original catalogues as PDFs, for dimensions, options and ordering codes."}</Lead>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" }, gap: { xs: 1.5, md: 2 } }}>
          {c.docs.map((d, i) => (
            <Box key={d.href} sx={{ display: "flex", alignItems: "center", gap: 2, p: 2, borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${T.border}`, transition: "transform .2s, box-shadow .2s", "&:hover": { transform: "translateY(-3px)", boxShadow: T.shadowHover } }}>
              <Box sx={{ flexShrink: 0, width: 52, height: 52, borderRadius: "14px", bgcolor: PASTELS[i % PASTELS.length].tint, color: PASTELS[i % PASTELS.length].ink, display: "grid", placeItems: "center" }}>
                <PictureAsPdfOutlinedIcon />
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: T.greenDark }}>{d.kind ?? "Technical catalogue"}</Box>
                <Box component="h3" sx={{ m: 0, fontSize: "1rem", fontWeight: 800, color: T.ink, lineHeight: 1.3 }}>{d.label}</Box>
              </Box>
              <Box component="a" href={d.href} target="_blank" rel="noopener" aria-label={`Download ${d.label}`}
                sx={{ flexShrink: 0, display: "inline-grid", placeItems: "center", width: 42, height: 42, borderRadius: "50%", bgcolor: T.ink, color: "#fff", "&:hover": { bgcolor: T.greenDark } }}>
                <DownloadRoundedIcon sx={{ fontSize: 20 }} />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Faq({ c }: { c: BrandConfig }) {
  return (
    <Box component="section" aria-labelledby="h2-faq" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={{ ...wrap, maxWidth: 900 }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Kicker>FAQ</Kicker>
          <H2 id="h2-faq">{c.name} Questions</H2>
        </Box>
        <Box sx={{ display: "grid", gap: 1.25 }}>
          {c.faq.map((f, i) => (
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
                    <f.icon sx={{ fontSize: 21 }} />
                  </Box>
                  <Box component="h3" sx={{ m: 0, font: "inherit" }}>{f.q}</Box>
                </Box>
              </Box>
              <Box component="p" sx={{ m: 0, pl: { xs: 2.5, sm: "78px" }, pr: 2.5, pb: 2.25, color: T.body, lineHeight: 1.7 }}>{f.a}</Box>
            </Box>
          ))}
        </Box>
        {c.guides?.length ? (
          <Box sx={{ mt: 4, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1 }}>
            {c.guides.map((g) => (
              <Box key={g.href} component={Link} href={g.href}
                sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 1.75, py: 0.9, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontWeight: 700, fontSize: "0.88rem", textDecoration: "none", "&:hover": { bgcolor: "#DDF3D4" } }}>
                <MenuBookOutlinedIcon sx={{ fontSize: 17 }} /> {g.label}
              </Box>
            ))}
          </Box>
        ) : null}
      </Box>
    </Box>
  );
}

function Cta({ c }: { c: BrandConfig }) {
  return (
    <Box component="section" aria-labelledby="h2-cta" sx={{ pb: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        <Box sx={{ p: { xs: 3.5, md: 6 }, borderRadius: "28px", background: `linear-gradient(120deg, ${L.mint} 0%, #EAF4FF 55%, #FFF7DD 100%)`, border: `1px solid ${T.border}`, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, justifyContent: "space-between", gap: 3 }}>
          <Box>
            <Box component="h2" id="h2-cta" sx={{ m: 0, mb: 1, fontSize: { xs: "1.6rem", md: "2.2rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink }}>{c.cta.title}</Box>
            <Box component="p" sx={{ m: 0, maxWidth: 620, lineHeight: 1.7, color: T.body }}>{c.cta.text}</Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", flexShrink: 0 }}>
            <Box component={Link} href="/contact" sx={pillBtn(true)}>
              Get a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box component={Link} href={c.cta.allHref} sx={pillBtn(false)}>{c.cta.allLabel}</Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function BrandView({ config }: { config: BrandConfig }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <MotionRoot sx={{ ...textReset, bgcolor: "#fff" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Hero c={config} />
      <Stats c={config} />
      <Intro c={config} />
      <Range c={config} />
      <Catalogues c={config} />
      <Faq c={config} />
      <Cta c={config} />
    </MotionRoot>
  );
}
