"use client";

// THE type page of the site (16 Dec 2026): every product type uses this one design, taken from the
// hydrogen Needle Valves page. Path: tab > category > type page (this) > all models (table) > product page.
// Hero with key facts and a drawing or photo, "pick a type" rows that open the models list filtered,
// which one for which job, choosing points, FAQ with icons, guides and a closing call to action.
// `children` adds range-specific sections (e.g. reference tables) between the choosing points and the FAQ.
import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import CableOutlinedIcon from "@mui/icons-material/CableOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import SwapHorizOutlinedIcon from "@mui/icons-material/SwapHorizOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import PropaneTankOutlinedIcon from "@mui/icons-material/PropaneTankOutlined";
import ThermostatOutlinedIcon from "@mui/icons-material/ThermostatOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import AirOutlinedIcon from "@mui/icons-material/AirOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { UI } from "@/src/theme/brand";
import { MotionRoot, Words, Reveal, L } from "@/src/app/Common/LightMotion";
import { FaqSection, DataTable, SpecTable } from "@/src/components/ui";
import { actionText } from "@/src/app/hydrogen-cryogenic/components/look";
import { wrap, Kicker, H2, Lead, pillBtn, BRAND_LOGO } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { groupSitesIn } from "@/src/app/Common/GroupVisitLinks";
import { NeedleCutaway } from "@/src/app/hydrogen-cryogenic/components/NeedleValves";
import { BallCutaway } from "@/src/app/hydrogen-cryogenic/components/BallValves";
import { CheckDrawing, AovDrawing, DbbDrawing, ReliefDrawing } from "./drawings";
import type { IconKey, IconLike, TypeCfg, TypeItem } from "./types";

export const TYPE_ICONS: Record<IconKey, SvgIconComponent> = {
  speed: SpeedOutlinedIcon, compare: CompareArrowsOutlinedIcon, cable: CableOutlinedIcon, verified: VerifiedOutlinedIcon, tune: TuneOutlinedIcon,
  shield: ShieldOutlinedIcon, help: HelpOutlineRoundedIcon, ruler: StraightenOutlinedIcon, build: BuildOutlinedIcon, swap: SwapHorizOutlinedIcon,
  hub: HubOutlinedIcon, gas: PropaneTankOutlinedIcon, thermo: ThermostatOutlinedIcon, science: ScienceOutlinedIcon, lock: LockOutlinedIcon,
  air: AirOutlinedIcon, water: WaterDropOutlinedIcon, settings: SettingsOutlinedIcon,
};
const DRAW = { needle: NeedleCutaway, ball: BallCutaway, check: CheckDrawing, aov: AovDrawing, dbb: DbbDrawing, relief: ReliefDrawing };
const LOGOS: Record<string, string> = { ...BRAND_LOGO, SPAC: "https://pblol2.blob.core.windows.net/spac-images/spac-logo.webp" };
const TINT: Record<string, string> = { Panam: "#EAF4FF", Hiflux: "#FFF7DD", Youngdo: "#FDEFEA", SPAC: "#EAF4FF" };

/** Units keep their own case although the site capitalises text */
const nocap = (s: React.ReactNode) => (typeof s !== "string" ? s : s.split(/\b(bar|psi|mm|kg|MPa|m)\b/).map((p, i) => (i % 2 ? <span key={i} className="nocap">{p}</span> : <React.Fragment key={i}>{p}</React.Fragment>)));
const iconOf = (i: IconLike) => (typeof i === "string" ? TYPE_ICONS[i] : i);
const fmt = (n: number) => n.toLocaleString("en-GB");

function Hero({ c }: { c: TypeCfg }) {
  const sites = groupSitesIn(c.brands.join(" "));
  const Draw = "draw" in c.visual ? DRAW[c.visual.draw] : null;
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", background: `linear-gradient(120deg, ${L.mint} 0%, #FFFFFF 45%, #FFF7E6 100%)`, py: { xs: 5, md: 8 } }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "minmax(0,1fr) minmax(0,1fr)" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
        <Box>
          <Kicker>{c.kicker}</Kicker>
          <Box component="h1" sx={{ m: 0, mb: 2.5, fontSize: { xs: "2.2rem", sm: "2.8rem", md: "3.5rem" }, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.06, color: T.ink, overflowWrap: "anywhere" }}>
            <Words text={c.h1[0]} /> <Words text={c.h1[1]} start={200} sx={actionText} />
          </Box>
          <Lead>{nocap(c.lead)}</Lead>
          <Box component="dl" sx={{ m: 0, mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)" }, gap: 1, "& > div": { p: 1.5, borderRadius: "14px", bgcolor: "rgba(255,255,255,0.85)", border: `1px solid ${T.border}`, minWidth: 0 }, "& dt": { fontSize: "0.72rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.06em" }, "& dd": { m: 0, mt: 0.25, fontSize: "0.9rem", fontWeight: 700, color: T.ink, overflowWrap: "anywhere" } }}>
            {c.specs.slice(0, 6).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{nocap(v)}</dd></div>)}
          </Box>
          <Box sx={{ display: { xs: "grid", sm: "flex" }, gridTemplateColumns: "1fr", gap: 1.25, mt: 3.5 }}>
            <Box component={Link} href={c.models} sx={{ ...pillBtn(true), justifyContent: "center" }}>
              {c.modelsLabel ?? `View all ${fmt(c.total)} models`} <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box component={Link} href={c.second?.href ?? "/contact"} sx={{ ...pillBtn(false), justifyContent: "center" }}>{c.second?.label ?? "Get a quote"}</Box>
          </Box>
          {sites.length > 0 && (
            <Box sx={{ display: "flex", flexWrap: "wrap", columnGap: 2.5, rowGap: 0.75, mt: 2, fontSize: "0.85rem" }}>
              {sites.map((s) => (
                <Box key={s.url} component="a" href={s.url} target="_blank" rel="noopener" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, color: T.greenDark, fontWeight: 600, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                  {s.name} website <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} />
                </Box>
              ))}
            </Box>
          )}
        </Box>
        <Reveal from="right">
          <Box sx={{ p: { xs: 2, md: 3 }, borderRadius: "28px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
            {"draw" in c.visual && Draw ? (
              <>
                <Box sx={{ mb: 1, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.greenDark }}>{c.visual.title}</Box>
                <Draw />
              </>
            ) : "img" in c.visual ? (
              <Box sx={{ aspectRatio: "4 / 3", display: "grid", placeItems: "center" }}>
                <Box component="img" src={c.visual.img} alt={c.visual.alt} sx={{ maxWidth: "82%", maxHeight: "88%", width: "82%", height: "88%", objectFit: "contain" }} />
              </Box>
            ) : null}
          </Box>
        </Reveal>
      </Box>
    </Box>
  );
}

function Row({ s }: { s: TypeItem }) {
  const bar = s.bar !== undefined;
  return (
    <Box component={Link} href={s.href}
      sx={{
        display: "grid", gridTemplateColumns: { xs: "72px minmax(0,1fr) 32px", md: "96px minmax(0,1.3fr) minmax(0,1.4fr) minmax(0,1fr) 40px" }, gap: { xs: 1.5, md: 3 }, alignItems: "center",
        p: { xs: 1.5, md: 2 }, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s",
        "&:hover": { borderColor: "#BFE5B3", boxShadow: T.shadowHover, transform: "translateY(-2px)" }, "&:hover .arr": { bgcolor: UI.action, color: "#fff", borderColor: UI.action },
        "&:focus-visible": { outline: `3px solid ${UI.accent}`, outlineOffset: 2 },
      }}>
      <Box sx={{ width: { xs: 72, md: 96 }, height: { xs: 72, md: 96 }, borderRadius: "16px", bgcolor: TINT[s.brand ?? ""] ?? "#EEF6EA", display: "grid", placeItems: "center", overflow: "hidden" }}>
        {s.img && <Box component="img" src={s.img} alt="" loading="lazy" sx={{ width: "80%", height: "80%", objectFit: "contain", mixBlendMode: "multiply" }} />}
        {!s.img && <Box component="span" sx={{ fontSize: "0.75rem", fontWeight: 600, color: T.muted, textAlign: "center" }}>No image</Box>}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.25 }}>
          {s.brand && ((s.logo ?? LOGOS[s.brand]) ? <Box component="img" src={s.logo ?? LOGOS[s.brand]} alt={s.brand} sx={{ height: s.logo ? 20 : 16, maxWidth: s.logo ? 84 : 60, objectFit: "contain" }} /> : <Box component="span" sx={{ fontSize: "0.75rem", fontWeight: 700, color: T.greenDark }}>{s.brand}</Box>)}
          {s.count !== undefined && <Box component="span" sx={{ fontSize: "0.75rem", fontWeight: 700, color: T.muted }}>{fmt(s.count)} {s.unit ?? (s.count === 1 ? "model" : "models")}</Box>}
        </Box>
        <Box component="h3" sx={{ m: 0, fontSize: { xs: "1.05rem", md: "1.2rem" }, fontWeight: 800, color: T.ink, letterSpacing: "-0.01em" }}>{s.name}</Box>
        <Box sx={{ fontSize: "0.85rem", color: T.body, lineHeight: 1.45 }}>{nocap(s.note)}</Box>
      </Box>
      <Box sx={{ gridColumn: { xs: "1 / -1", md: "auto" }, gridRow: { xs: 2, md: "auto" }, minWidth: 0, display: !s.figure && !s.side ? { xs: "none", md: "block" } : "block" }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", columnGap: 1.5, mb: bar ? 0.5 : 0, fontSize: "0.82rem" }}>
          {s.figure && <Box component="span" sx={{ fontWeight: 800, color: T.ink }}>{nocap(s.figure)}</Box>}
          {s.side && <Box component="span" sx={{ color: T.muted }}>{nocap(s.side)}</Box>}
        </Box>
        {bar && (
          <Box aria-hidden sx={{ height: 10, borderRadius: 999, bgcolor: "#EEF2EF", overflow: "hidden" }}>
            <Box sx={{ height: "100%", width: `${Math.max(4, Math.min(100, s.bar! * 100))}%`, borderRadius: 999, background: `linear-gradient(90deg, #B8EAA8, ${UI.accent})` }} />
          </Box>
        )}
      </Box>
      <Box sx={{ display: { xs: "none", md: "flex" }, flexWrap: "wrap", gap: 0.5 }}>
        {(s.tags ?? []).map((p) => <Box key={p} component="span" sx={{ px: 1, py: 0.3, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: "0.74rem", fontWeight: 600, color: T.body }}>{nocap(p)}</Box>)}
      </Box>
      <Box className="arr" aria-hidden sx={{ gridColumn: { xs: 3, md: "auto" }, gridRow: { xs: 1, md: "auto" }, width: { xs: 32, md: 40 }, height: { xs: 32, md: 40 }, borderRadius: "50%", border: `1px solid ${T.border}`, display: "grid", placeItems: "center", color: T.ink, transition: "all .2s" }}>
        <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
      </Box>
    </Box>
  );
}

function Series({ c }: { c: TypeCfg }) {
  const items = c.series.items;
  const brands = Array.from(new Set(items.map((s) => s.brand).filter((b): b is string => !!b)));
  const [brand, setBrand] = React.useState("All");
  // Models per brand, or the number of rows when the rows carry no model count
  const counted = items.every((s) => s.count !== undefined);
  const sum = (b: string) => items.filter((s) => b === "All" || s.brand === b).reduce((n, s) => n + (counted ? s.count! : 1), 0);
  return (
    <Box component="section" id="series" aria-labelledby="h2-series" sx={{ py: { xs: 7, md: 10 }, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, justifyContent: "space-between", alignItems: { md: "flex-end" }, gap: 2, mb: 4 }}>
          <Box>
            <Kicker>{c.series.kicker ?? "Types"}</Kicker>
            <H2 id="h2-series">{c.series.title}</H2>
            <Lead>{nocap(c.series.lead)}</Lead>
          </Box>
          {brands.length > 1 && items.every((s) => s.brand) && (
            <Box role="group" aria-label="Filter by brand" sx={{ display: "flex", flexShrink: 0, maxWidth: "100%", overflowX: "auto", p: 0.5, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, alignSelf: { xs: "flex-start", md: "auto" } }}>
              {["All", ...brands].map((b) => (
                <Box key={b} component="button" type="button" aria-pressed={brand === b} onClick={() => setBrand(b)}
                  sx={{ cursor: "pointer", border: 0, flexShrink: 0, whiteSpace: "nowrap", fontFamily: "inherit", px: { xs: 1.5, md: items.length > 4 && brands.length > 4 ? 1.25 : 2 }, py: 0.9, borderRadius: 999, fontSize: "0.88rem", fontWeight: 700, bgcolor: brand === b ? "#fff" : "transparent", color: brand === b ? T.ink : T.body, boxShadow: brand === b ? "0 1px 4px rgba(14,27,18,0.12)" : "none", transition: "all .15s" }}>
                  {b} ({fmt(sum(b))})
                </Box>
              ))}
            </Box>
          )}
        </Box>
        <Box sx={{ display: "grid", gap: 1.5 }}>
          {items.filter((s) => brand === "All" || s.brand === brand).map((s, i) => <Reveal key={s.key} delay={Math.min(i, 6) * 60}><Row s={s} /></Reveal>)}
        </Box>
      </Box>
    </Box>
  );
}

function Which({ w }: { w: NonNullable<TypeCfg["which"]> }) {
  return (
    <Box component="section" id="which" aria-labelledby="h2-which" sx={{ py: { xs: 6, md: 9 }, bgcolor: T.surface, scrollMarginTop: 140 }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 3 }}><Kicker>Which one?</Kicker><H2 id="h2-which">{w.title}</H2>{w.lead && <Lead>{nocap(w.lead)}</Lead>}</Box>
        <DataTable caption={w.title}
          columns={[{ key: "job", label: "If you need to…", width: "38%" }, { key: "pick", label: "Use" }, ...(w.rows.some((r) => r.why) ? [{ key: "why", label: "Why" }] : []), { key: "go", label: "", align: "right" }]}
          rows={w.rows.map((r) => ({
            id: r.job, job: nocap(r.job), pick: nocap(r.pick), why: nocap(r.why ?? ""),
            go: <Box component={Link} href={r.href} aria-label={`View: ${r.pick}`} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, whiteSpace: "nowrap" }}>View <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} /></Box>,
          }))} />
      </Box>
    </Box>
  );
}

function About({ a }: { a: NonNullable<TypeCfg["about"]> }) {
  return (
    <Box component="section" id="overview" aria-labelledby="h2-about" sx={{ py: { xs: 6, md: 9 }, scrollMarginTop: 140 }}>
      <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: a.facts ? "minmax(0,1.5fr) minmax(0,1fr)" : "minmax(0,1fr)" }, gap: { xs: 3, md: 7 }, alignItems: "start" }}>
        <Box>
          <Kicker>{a.kicker ?? "Overview"}</Kicker>
          <H2 id="h2-about">{a.title}</H2>
          {a.paras.map((p, i) => <Box key={i} component="p" sx={{ m: 0, mt: i ? 2 : 0, maxWidth: 860, fontSize: "1rem", lineHeight: 1.75, color: T.body, "& a": { color: UI.action, fontWeight: 700 } }}>{nocap(p)}</Box>)}
        </Box>
        {a.facts && (
          <Box>
            <Box component="h3" sx={{ m: 0, mb: 1.5, fontSize: "1.05rem", fontWeight: 800, color: T.ink }}>{a.facts.title}</Box>
            <SpecTable caption={a.facts.title} rows={a.facts.rows.map(([k, v]) => [k, nocap(v)])} />
          </Box>
        )}
      </Box>
    </Box>
  );
}

function Points({ p }: { p: NonNullable<TypeCfg["points"]> }) {
  return (
    <Box component="section" aria-labelledby="h2-points" sx={{ py: { xs: 6, md: 9 } }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 3.5 }}><Kicker>{p.kicker}</Kicker><H2 id="h2-points">{p.title}</H2>{p.lead && <Lead>{nocap(p.lead)}</Lead>}</Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: `repeat(${p.items.length === 4 || p.items.length > 6 ? 4 : 3}, 1fr)` }, gap: { xs: 1.5, md: 2 } }}>
          {p.items.map((x) => {
            const Icon = iconOf(x.icon);
            return (
              <Box key={x.title} sx={{ p: { xs: 2.5, md: 3 }, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
                <Box sx={{ width: 44, height: 44, mb: 1.75, borderRadius: "12px", bgcolor: UI.tint, color: UI.action, display: "grid", placeItems: "center" }}><Icon sx={{ fontSize: 22 }} /></Box>
                <Box component="h3" sx={{ m: 0, mb: 0.75, fontSize: "1.05rem", fontWeight: 800, color: T.ink }}>{x.title}</Box>
                <Box component="p" sx={{ m: 0, fontSize: "0.92rem", lineHeight: 1.65, color: T.body }}>{nocap(x.text)}</Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}

function Banner({ b }: { b: NonNullable<TypeCfg["banner"]> }) {
  return (
    <Box component="section" aria-labelledby="h2-banner" sx={{ py: { xs: 6, md: 8 } }}>
      <Box sx={wrap}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "auto 1fr auto" }, gap: { xs: 2, md: 4 }, alignItems: "center", p: { xs: 3, md: 4 }, borderRadius: "24px", background: "linear-gradient(120deg, #EAF4FF 0%, #F3EEFF 100%)", border: "1px solid #DCE6F5" }}>
          <Box sx={{ width: 64, height: 64, borderRadius: "18px", bgcolor: "#fff", color: "#3C6EB4", display: "grid", placeItems: "center" }}>{React.createElement(iconOf(b.icon), { sx: { fontSize: 32 } })}</Box>
          <Box>
            <Box component="h2" id="h2-banner" sx={{ m: 0, mb: 0.5, fontSize: { xs: "1.3rem", md: "1.55rem" }, fontWeight: 800, color: T.ink, letterSpacing: "-0.02em" }}>{b.title}</Box>
            <Box component="p" sx={{ m: 0, color: T.body, lineHeight: 1.6 }}>{nocap(b.text)}</Box>
          </Box>
          <Box component={Link} href={b.href} sx={{ ...pillBtn(true), justifyContent: "center" }}>{b.cta} <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
        </Box>
      </Box>
    </Box>
  );
}

function Cta({ c, cta }: { c: TypeCfg; cta: NonNullable<TypeCfg["cta"]> }) {
  return (
    <Box component="section" aria-labelledby="h2-cta" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        {c.guides && c.guides.length > 0 && (
          <Box sx={{ mb: 3, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
            <Box component="span" sx={{ mr: 0.5, fontSize: "0.88rem", fontWeight: 700, color: UI.muted }}>See Also:</Box>
            {c.guides.map((g) => (
              <Box key={g.href} component={Link} href={g.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 1.75, py: 1, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${UI.border}`, color: UI.ink, fontSize: "0.88rem", fontWeight: 700, textDecoration: "none", "&:hover": { borderColor: UI.action, color: UI.action } }}>
                <MenuBookOutlinedIcon sx={{ fontSize: 18, color: UI.action }} /> {g.label}
              </Box>
            ))}
          </Box>
        )}
        <Box sx={{ p: { xs: 3.5, md: 6 }, borderRadius: "28px", background: `linear-gradient(120deg, ${L.mint} 0%, #EAF4FF 55%, #FFF7DD 100%)`, border: `1px solid ${T.border}`, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, justifyContent: "space-between", gap: 3 }}>
          <Box>
            <Box component="h2" id="h2-cta" sx={{ m: 0, mb: 1, fontSize: { xs: "1.6rem", md: "2.2rem" }, fontWeight: 800, letterSpacing: "-0.03em", color: T.ink }}>{cta.title}</Box>
            <Box component="p" sx={{ m: 0, maxWidth: 620, lineHeight: 1.7, color: T.body }}>{nocap(cta.text)}</Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", flexShrink: 0 }}>
            <Box component={Link} href={c.models} sx={pillBtn(true)}>View all models <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
            <Box component={Link} href="/contact" sx={pillBtn(false)}>Get a quote</Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function TypePage({ config: c, children }: { config: TypeCfg; children?: React.ReactNode }) {
  return (
    <MotionRoot sx={{ ...textReset, bgcolor: "#fff" }}>
      <Hero c={c} />
      <Series c={c} />
      {c.which && <Which w={c.which} />}
      {c.about && <About a={c.about} />}
      {c.points && <Points p={c.points} />}
      {c.banner && <Banner b={c.banner} />}
      {children}
      {c.faq && <FaqSection id="faq" title={c.faq.title} items={c.faq.items.map((f) => ({ q: f.q, a: nocap(f.a), text: f.a, icon: iconOf(f.icon) }))} />}
      {c.cta && <Cta c={c} cta={c.cta} />}
    </MotionRoot>
  );
}
