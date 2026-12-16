"use client";

// The one category page layout (level 2 of the menu) for Tubings & Fittings, Valves & Manifolds and
// Instrumentation, taken from Sanitary Fittings: centred hero with round category links, stat cards, finder,
// category cards, how it works, quality panels, links, FAQ and CTA. An overview only: models, tables
// and part codes live on the category pages it links to. Each page passes its own content.
import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { UI } from "@/src/theme/brand";
import { W as wrap, btn as pillBtn, accentWord as gradientText } from "@/src/app/fittings-tubing/_kit/look";
import { MotionRoot, Words, Reveal, L, PASTELS } from "@/src/app/Common/LightMotion";
import { KeepUnits } from "@/src/app/Common/KeepUnits";
import { Kicker, H2, Lead } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { FaqSection, type FaqItem } from "@/src/components/ui";

export type Brand = { name: string; logo: string; /** Stacked logos need more height than wide wordmarks */ scale?: number };
export type Category = {
  key: string; title: string;
  /** One line for the finder */
  does: string;
  text: string;
  /** What is inside, as chips on the card */
  products: string[];
  /** Two short facts under the round picture */
  sub: [string, string];
  /** Green chip at the foot of the card */
  tag: string;
  img: string; cover?: boolean; href?: string;
  /** Defaults to the page's brands */
  brands?: Brand[];
};
type Figure = { value: string; unit?: string; label: string };
export type CategoryPageConfig = {
  /** Small label above the H1: the menu tab */
  kicker?: string;
  h1: [string, string]; lead: string; brands: Brand[]; brandsLabel?: string;
  /** Second hero button (defaults to "Get a quote") */
  second?: { label: string; href: string };
  cats: Category[]; stats: Figure[];
  finder: { kicker: string; title: string; lead: string; ask: string; need: string; jobs: { label: string; parts: string; picks: string[] }[] };
  types: { title: string; lead: string };
  how?: { kicker?: string; title: string; steps: [string, string][]; drawing: React.ReactNode };
  quality?: {
    kicker: string; title: string; lead: string;
    list: { title: string; items: { icon: React.ElementType; title: string; text: string; href?: string }[] };
    panel: { title: string; figures: Figure[]; chipsTitle: string; chips: (string | { label: string; href: string; count?: number })[] };
  };
  uses?: { title: string; links: [string, string][] };
  faq: { title: string; items: FaqItem[] };
  cta: { title: string; text: string; second?: { label: string; href: string } };
};

/* A link when the category page exists; a plain box until then */
function MaybeLink({ href, sx, children }: { href?: string; sx: object; children: React.ReactNode }) {
  return href ? (
    <Box component={Link} href={href} sx={sx}>{children}</Box>
  ) : (
    <Box sx={sx}>{children}</Box>
  );
}

function Hero({ c }: { c: CategoryPageConfig }) {
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", bgcolor: UI.white, pt: { xs: 5, md: 8 }, pb: { xs: 5, md: 7 } }}>
      <Box aria-hidden sx={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(60,110,180,0.10) 1px, transparent 1px)", backgroundSize: "22px 22px", maskImage: "linear-gradient(180deg, black, transparent 80%)", pointerEvents: "none" }} />
      <Box sx={{ ...wrap, position: "relative", textAlign: "center" }}>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Kicker>{c.kicker ?? "Tubings & Fittings"}</Kicker>
        </Box>
        <Box component="h1" sx={{ m: 0, mb: 2, fontSize: { xs: "2.4rem", sm: "3.2rem", md: "4.2rem" }, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.02, color: UI.ink }}>
          <Words text={c.h1[0]} />
          <Words text={c.h1[1]} start={200} sx={gradientText} />
        </Box>
        <Box component="p" sx={{ m: 0, mx: "auto", maxWidth: 700, fontSize: { xs: "1rem", md: "1.12rem" }, lineHeight: 1.7, color: UI.body }}>
          <KeepUnits text={c.lead} />
        </Box>
        <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 1.25, mt: 3.5 }}>
          <Box component="a" href="#finder" sx={pillBtn(true)}>
            Help me choose <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
          </Box>
          <Box component={Link} href={c.second?.href ?? "/contact"} sx={pillBtn(false)}>
            {c.second?.label ?? "Get a quote"}
          </Box>
        </Box>
        {c.brands.length > 0 && <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", flexWrap: "wrap", columnGap: c.brands.length > 3 ? 2 : 1, rowGap: 1, px: 2, mt: 2.25, fontSize: "0.85rem", color: UI.muted }}>
          {c.brandsLabel ?? "Made by"}
          {c.brands.map((b) => <Box key={b.name} component="img" src={b.logo} alt={b.name} sx={{ height: 18 * (b.scale ?? 1), width: "auto", mixBlendMode: "multiply" }} />)}
        </Box>}
      </Box>

      {/* Round links to the categories */}
      <Box sx={{ position: "relative", mt: { xs: 4.5, md: 6 }, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: { xs: 3, md: c.cats.length > 4 ? 3.5 : 6 }, px: 2 }}>
        {c.cats.map((k, i) => (
          <MaybeLink
            key={k.key}
            href={k.href}
            sx={{
              width: { xs: 140, md: 170 },
              textAlign: "center",
              textDecoration: "none",
              animation: `wordIn .6s cubic-bezier(.2,.8,.2,1) ${300 + i * 80}ms both`,
              ...(k.href && { "&:hover .ph": { transform: "translateY(-6px)", boxShadow: T.shadowHover, borderColor: "#BFD6F2" }, "&:hover .nm": { color: UI.action } }),
            }}
          >
            <Box className="ph" sx={{ mx: "auto", width: { xs: 120, md: 150 }, height: { xs: 120, md: 150 }, borderRadius: "50%", bgcolor: UI.white, border: "1px solid #DCE6F2", boxShadow: UI.shadow, display: "grid", placeItems: "center", overflow: "hidden", transition: "all .25s" }}>
              <Box component="img" src={k.img} alt={k.title} loading="eager" sx={k.cover ? { width: "100%", height: "100%", objectFit: "cover" } : { width: "74%", height: "74%", objectFit: "contain", mixBlendMode: "multiply" }} />
            </Box>
            <Box className="nm" sx={{ mt: 1.5, fontSize: "0.95rem", fontWeight: 700, color: UI.ink, lineHeight: 1.25, transition: "color .2s" }}>{k.title}</Box>
            <Box sx={{ mt: 0.25, fontSize: "0.78rem", color: UI.muted, lineHeight: 1.4 }}>
              <KeepUnits text={k.sub[0]} />
              <Box component="span" sx={{ display: { xs: "block", md: "inline" } }}>
                <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}> · </Box>
                <KeepUnits text={k.sub[1]} />
              </Box>
            </Box>
          </MaybeLink>
        ))}
      </Box>
    </Box>
  );
}

function Stats({ stats }: { stats: CategoryPageConfig["stats"] }) {
  return (
    <Box sx={{ ...wrap, mt: { xs: 1, md: 2 }, position: "relative", zIndex: 1 }}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: { xs: 1.5, md: 2 } }}>
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90}>
            <Box sx={{ height: "100%", boxSizing: "border-box", p: { xs: 2, md: 3 }, borderRadius: "20px", bgcolor: UI.white, border: `1px solid ${UI.border}`, boxShadow: UI.shadow, borderTop: `4px solid ${[L.lime, L.sky, L.sun, "rgba(183,166,240,0.6)"][i]}` }}>
              <Box sx={{ fontSize: { xs: "1.2rem", sm: "1.5rem", md: "2.1rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: UI.ink, lineHeight: 1.1, whiteSpace: "nowrap" }}>
                <KeepUnits text={s.value} />
                {s.unit && <Box component="span" className="nocap" sx={{ fontSize: "0.5em", ml: 0.75, color: UI.action }}>{s.unit}</Box>}
              </Box>
              <Box component="p" sx={{ m: 0, mt: 0.75, fontSize: "0.85rem", color: UI.body, lineHeight: 1.4 }}><KeepUnits text={s.label} /></Box>
            </Box>
          </Reveal>
        ))}
      </Box>
    </Box>
  );
}

function Finder({ c: cfg }: { c: CategoryPageConfig }) {
  const [job, setJob] = React.useState(0);
  const f = cfg.finder, j = f.jobs[job];
  const chip = (on: boolean) => ({
    cursor: "pointer",
    fontFamily: "inherit",
    px: 1.5,
    py: 0.8,
    borderRadius: 999,
    fontSize: "0.84rem",
    fontWeight: on ? 700 : 600,
    border: `1px solid ${on ? UI.action : UI.border}`,
    bgcolor: on ? UI.action : "#fff",
    color: on ? "#fff" : UI.ink,
    transition: "all .15s",
    "&:hover": { borderColor: UI.action },
  });
  return (
    <Box component="section" id="finder" aria-labelledby="h2-finder" sx={{ py: { xs: 7, md: 10 }, scrollMarginTop: 140 }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "0.8fr 1.2fr" }, gap: { xs: 3, md: 7 }, alignItems: "center" }}>
        <Box>
          <Kicker>{f.kicker}</Kicker>
          <H2 id="h2-finder">{f.title}</H2>
          <Lead>{f.lead}</Lead>
        </Box>
        <Reveal from="right">
          <Box sx={{ p: "2px", borderRadius: "26px", background: "linear-gradient(120deg, #9BE38A, #A9DCF7, #FFE08A, #C9B9F2, #9BE38A)", backgroundSize: "300% 300%", animation: "bgShift 8s ease infinite", boxShadow: "0 30px 70px -20px rgba(46,139,30,0.25)" }}>
            <Box sx={{ bgcolor: "rgba(255,255,255,0.98)", borderRadius: "24px", p: { xs: 2.5, md: 3.5 } }}>
              <Box sx={{ fontSize: "0.85rem", fontWeight: 700, color: UI.ink, mb: 1 }}>{f.ask}</Box>
              <Box role="group" aria-label="Job" sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mb: 2.5 }}>
                {f.jobs.map((d, i) => (
                  <Box key={d.label} component="button" type="button" aria-pressed={i === job} onClick={() => setJob(i)} sx={chip(i === job)}>
                    <KeepUnits text={d.label} />
                  </Box>
                ))}
              </Box>
              <Box aria-live="polite" sx={{ borderTop: `1px solid ${UI.border}`, pt: 2 }}>
                <Box sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: UI.muted, mb: 1.25 }}>{f.need}</Box>
                <Box sx={{ fontSize: "0.95rem", fontWeight: 700, color: UI.ink, lineHeight: 1.5, mb: 1.5 }}><KeepUnits text={j.parts} /></Box>
                <Box sx={{ display: "grid", gap: 1 }}>
                  {j.picks.map((k) => {
                    const c = cfg.cats.find((x) => x.key === k)!;
                    return (
                      <MaybeLink
                        key={k}
                        href={c.href}
                        sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 1, pr: 1.5, borderRadius: "14px", border: `1px solid ${UI.border}`, textDecoration: "none", bgcolor: UI.white, ...(c.href && { transition: "all .15s", "&:hover": { borderColor: UI.tintBorder, bgcolor: UI.tintStrong } }) }}
                      >
                        <Box sx={{ flexShrink: 0, width: 56, height: 56, borderRadius: "12px", bgcolor: UI.surface, display: "grid", placeItems: "center", overflow: "hidden" }}>
                          <Box component="img" src={c.img} alt={c.title} sx={c.cover ? { width: "100%", height: "100%", objectFit: "cover" } : { width: "80%", height: "80%", objectFit: "contain", mixBlendMode: "multiply" }} />
                        </Box>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Box sx={{ fontWeight: 800, color: UI.ink, fontSize: "0.95rem" }}>{c.title}</Box>
                          <Box sx={{ fontSize: "0.8rem", color: UI.body }}><KeepUnits text={c.does} /></Box>
                        </Box>
                      </MaybeLink>
                    );
                  })}
                </Box>
              </Box>
            </Box>
          </Box>
        </Reveal>
      </Box>
    </Box>
  );
}

function Categories({ c: cfg }: { c: CategoryPageConfig }) {
  return (
    <Box component="section" id="types" aria-labelledby="h2-types" sx={{ py: { xs: 7, md: 10 }, bgcolor: UI.surface, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
          <Kicker>Categories</Kicker>
          <H2 id="h2-types">{cfg.types.title}</H2>
          <Lead center><KeepUnits text={cfg.types.lead} /></Lead>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: cfg.cats.length % 3 === 0 ? "repeat(3, 1fr)" : "1fr 1fr" }, gap: { xs: 1.5, md: 2.5 } }}>
          {cfg.cats.map((c, i) => (
            <Reveal key={c.key} delay={i * 80}>
              <MaybeLink
                href={c.href}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                  boxSizing: "border-box",
                  borderRadius: "22px",
                  bgcolor: UI.white,
                  border: `1px solid ${UI.border}`,
                  overflow: "hidden",
                  textDecoration: "none",
                  color: "inherit",
                  ...(c.href && { transition: "transform .25s, box-shadow .25s", "&:hover": { transform: "translateY(-4px)", boxShadow: T.shadowHover, borderColor: "#CFEBC6" } }),
                }}
              >
                <Box sx={{ position: "relative", height: { xs: 180, md: 220 }, bgcolor: "#EEF3F8", display: "grid", placeItems: "center", overflow: "hidden" }}>
                  <Box component="img" src={c.img} alt={c.title} loading="lazy" sx={c.cover ? { width: "100%", height: "100%", objectFit: "cover" } : { position: "absolute", inset: 0, m: "auto", width: "62%", height: "80%", objectFit: "contain", mixBlendMode: "multiply" }} />
                  {(c.brands ?? cfg.brands).length > 0 && <Box sx={{ position: "absolute", top: 12, left: 12, display: "inline-flex", alignItems: "center", gap: 1, px: 1, py: 0.5, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${UI.border}` }}>
                    {(c.brands ?? cfg.brands).map((b) => <Box key={b.name} component="img" src={b.logo} alt={b.name} sx={{ height: 13 * (b.scale ?? 1), width: "auto", mixBlendMode: "multiply" }} />)}
                  </Box>}
                </Box>
                <Box sx={{ p: { xs: 2, md: 2.75 }, display: "flex", flexDirection: "column", flex: 1 }}>
                  <Box component="h3" sx={{ m: 0, mb: 0.75, fontSize: { xs: "1.1rem", md: "1.25rem" }, fontWeight: 800, color: UI.ink, letterSpacing: "-0.01em" }}>{c.title}</Box>
                  <Box component="p" sx={{ m: 0, mb: 1.75, fontSize: "0.92rem", lineHeight: 1.55, color: UI.body }}><KeepUnits text={c.text} /></Box>
                  <Box component="ul" sx={{ m: 0, mb: 2, p: 0, listStyle: "none", display: "flex", flexWrap: "wrap", gap: 0.75, flex: 1, alignContent: "flex-start" }}>
                    {c.products.map((p) => (
                      <Box component="li" key={p} sx={{ px: 1.25, py: 0.5, borderRadius: 999, bgcolor: UI.surface, border: `1px solid ${UI.border}`, fontSize: "0.8rem", fontWeight: 600, color: UI.ink }}><KeepUnits text={p} /></Box>
                    ))}
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                    <Box component="span" sx={{ px: 1.25, py: 0.5, borderRadius: 999, bgcolor: UI.tintStrong, color: UI.action, fontSize: "0.78rem", fontWeight: 700 }}><KeepUnits text={c.tag} /></Box>
                    {c.href && (
                      <Box component="span" sx={{ flexShrink: 0, whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.5, py: 0.6, borderRadius: 999, border: `1px solid ${UI.border}`, fontSize: "0.82rem", fontWeight: 700, color: UI.ink }}>
                        View range <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
                      </Box>
                    )}
                  </Box>
                </Box>
              </MaybeLink>
            </Reveal>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function HowItWorks({ h }: { h: NonNullable<CategoryPageConfig["how"]> }) {
  return (
    <Box component="section" aria-labelledby="h2-how" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "0.9fr 1.1fr" }, gap: { xs: 3, md: 6 }, alignItems: "center" }}>
        <Box>
          <Kicker>{h.kicker ?? "How it works"}</Kicker>
          <H2 id="h2-how">{h.title}</H2>
          <Box component="ol" sx={{ m: 0, mt: 2, pl: 0, listStyle: "none", display: "grid", gap: 1.5, counterReset: "s" }}>
            {h.steps.map(([b, t]) => (
              <Box component="li" key={b} sx={{ display: "flex", gap: 1.5, alignItems: "flex-start", counterIncrement: "s", "&::before": { content: "counter(s)", flexShrink: 0, width: 30, height: 30, borderRadius: "50%", bgcolor: UI.tintStrong, color: UI.action, fontWeight: 800, display: "grid", placeItems: "center", fontSize: "0.9rem" } }}>
                <Box sx={{ color: UI.body, lineHeight: 1.6, pt: 0.4 }}>
                  <b style={{ color: UI.ink }}>{b}</b>{" "}<KeepUnits text={t} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
        <Reveal from="right">
          <Box sx={{ p: { xs: 1.25, md: 3 }, pb: { xs: 2, md: 3 }, borderRadius: "28px", bgcolor: UI.white, border: `1px solid ${UI.border}`, boxShadow: UI.shadow }}>
            {h.drawing}
          </Box>
        </Reveal>
      </Box>
    </Box>
  );
}

function Quality({ q }: { q: NonNullable<CategoryPageConfig["quality"]> }) {
  return (
    <Box component="section" aria-labelledby="h2-quality" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        <Box sx={{ mb: { xs: 3.5, md: 5 }, maxWidth: 720 }}>
          <Kicker>{q.kicker}</Kicker>
          <H2 id="h2-quality">{q.title}</H2>
          <Lead><KeepUnits text={q.lead} /></Lead>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "0.9fr 1.1fr" }, gap: { xs: 2, md: 3 }, alignItems: "stretch" }}>
          {/* With every order: a short checklist */}
          <Reveal>
            <Box sx={{ height: "100%", boxSizing: "border-box", p: { xs: 2.5, md: 3.5 }, borderRadius: "24px", bgcolor: UI.tintStrong, border: "1px solid #D5EFCB" }}>
              <Box sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: UI.action, mb: 2 }}>{q.list.title}</Box>
              <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", display: "grid", gap: 2.25 }}>
                {q.list.items.map(({ icon: Icon, ...it }) => (
                  <Box component="li" key={it.title} sx={{ display: "flex", gap: 1.75, alignItems: "center" }}>
                    <Box sx={{ flexShrink: 0, width: 44, height: 44, borderRadius: "50%", bgcolor: UI.white, color: UI.action, display: "grid", placeItems: "center", boxShadow: "0 2px 8px rgba(14,27,18,0.06)", "& svg": { fontSize: 22 } }}><Icon /></Box>
                    <Box>
                      <Box sx={{ fontWeight: 800, color: UI.ink, fontSize: "1rem", lineHeight: 1.3 }}>{it.href ? <Box component={Link} href={it.href} sx={{ color: UI.action, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>{it.title}</Box> : it.title}</Box>
                      <Box sx={{ fontSize: "0.88rem", color: UI.body, lineHeight: 1.4 }}><KeepUnits text={it.text} /></Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Reveal>
          {/* Finish & hygiene: three figures and the finishes */}
          <Reveal delay={120}>
            <Box sx={{ height: "100%", boxSizing: "border-box", p: { xs: 2.5, md: 3.5 }, borderRadius: "24px", bgcolor: UI.white, border: `1px solid ${UI.border}`, boxShadow: UI.shadow, display: "flex", flexDirection: "column" }}>
              <Box sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: UI.action, mb: 2 }}>{q.panel.title}</Box>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: { xs: 2, sm: 0 }, flex: 1 }}>
                {q.panel.figures.map((f, i) => (
                  <Box key={f.label} sx={{ px: { sm: 2.5 }, pl: { sm: i === 0 ? 0 : 2.5 }, borderLeft: { sm: i === 0 ? "none" : `1px solid ${UI.border}` } }}>
                    <Box sx={{ fontSize: { xs: "1.8rem", md: "2.1rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: UI.ink, lineHeight: 1.1, whiteSpace: "nowrap" }}>
                      <KeepUnits text={f.value} />
                      {f.unit && <Box component="span" className="nocap" sx={{ fontSize: "0.5em", ml: 0.5, color: UI.action }}>{f.unit}</Box>}
                    </Box>
                    <Box sx={{ mt: 0.75, fontSize: "0.86rem", color: UI.body, lineHeight: 1.45 }}><KeepUnits text={f.label} /></Box>
                  </Box>
                ))}
              </Box>
              <Box sx={{ mt: 3, pt: 2.5, borderTop: `1px solid ${UI.border}` }}>
                <Box sx={{ fontSize: "0.85rem", fontWeight: 700, color: UI.ink, mb: 1.25 }}>{q.panel.chipsTitle}</Box>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                  {q.panel.chips.map((f) => {
                    const look = { display: "inline-flex", gap: 0.75, px: 1.5, py: 0.6, borderRadius: 999, bgcolor: PASTELS[1].tint, color: "#2F5E9E", fontSize: "0.85rem", fontWeight: 700, textDecoration: "none" };
                    return typeof f === "string" ? <Box key={f} component="span" sx={look}><KeepUnits text={f} /></Box>
                      : <Box key={f.label} component={Link} href={f.href} sx={{ ...look, "&:hover": { bgcolor: UI.tintStrong, color: UI.action } }}>{f.label}{f.count !== undefined && <span style={{ opacity: 0.7 }}>{f.count}</span>}</Box>;
                  })}
                </Box>
              </Box>
            </Box>
          </Reveal>
        </Box>
      </Box>
    </Box>
  );
}

function Uses({ u: cfg }: { u: NonNullable<CategoryPageConfig["uses"]> }) {
  return (
    <Box component="section" aria-labelledby="h2-uses" sx={{ pb: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        <Box sx={{ p: { xs: 3, md: 4 }, borderRadius: "24px", background: "linear-gradient(120deg, #EAF4FF 0%, #F1FAEE 100%)", border: "1px solid #DCE6F5" }}>
          <Box component="h2" id="h2-uses" sx={{ m: 0, mb: 2, fontSize: { xs: "1.3rem", md: "1.55rem" }, fontWeight: 800, color: UI.ink, letterSpacing: "-0.02em" }}>{cfg.title}</Box>
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", display: "flex", flexWrap: "wrap", gap: 1 }}>
            {cfg.links.map(([u, href]) => (
              <Box component="li" key={u}>
                <Box component={Link} href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.5, py: 0.75, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${UI.border}`, fontSize: "0.88rem", fontWeight: 600, color: UI.body, textDecoration: "none", transition: "all .15s", "&:hover": { borderColor: UI.action, color: UI.action, bgcolor: UI.tintStrong }, "&:hover svg": { transform: "translateX(2px)" } }}>
                  {u} <ArrowForwardRoundedIcon sx={{ fontSize: 15, opacity: 0.6, transition: "transform .15s" }} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function Cta({ c }: { c: CategoryPageConfig["cta"] }) {
  return (
    <Box component="section" aria-labelledby="h2-cta" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        <Box sx={{ p: { xs: 3.5, md: 6 }, borderRadius: "28px", background: `linear-gradient(120deg, ${L.mint} 0%, ${PASTELS[1].tint} 55%, ${PASTELS[2].tint} 100%)`, border: `1px solid ${UI.border}`, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, justifyContent: "space-between", gap: 3 }}>
          <Box>
            <Box component="h2" id="h2-cta" sx={{ m: 0, mb: 1, fontSize: { xs: "1.6rem", md: "2.2rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: UI.ink }}>{c.title}</Box>
            <Box component="p" sx={{ m: 0, maxWidth: 620, lineHeight: 1.7, color: UI.body }}>
              {c.text}
            </Box>
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, flexShrink: 0 }}>
          <Box component={Link} href="/contact" sx={{ ...pillBtn(true), flexShrink: 0 }}>
            Get a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
          </Box>
          {c.second && <Box component={Link} href={c.second.href} sx={pillBtn(false)}>{c.second.label}</Box>}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function CategoryPage({ config: c }: { config: CategoryPageConfig }) {
  return (
    <MotionRoot sx={{ ...textReset, bgcolor: UI.white }}>
      <Hero c={c} />
      <Stats stats={c.stats} />
      <Finder c={c} />
      <Categories c={c} />
      {c.how && <HowItWorks h={c.how} />}
      {c.quality && <Quality q={c.quality} />}
      {c.uses && <Uses u={c.uses} />}
      <FaqSection title={c.faq.title} items={c.faq.items} />
      <Cta c={c.cta} />
    </MotionRoot>
  );
}
