"use client";

// Model list for an Instrumentation-tab range: every model is in the server HTML
// (no button-only paging), with search and one-click filters. Each row links to the
// model's own product page. Used on its own page (h1) or inside a type page (h2).
import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { textReset } from "@/src/app/Landing/modern/tokens";
import { UI } from "@/src/theme/brand";
import { DataTable, type Column } from "@/src/components/ui";
import { W, btn } from "@/src/app/fittings-tubing/_kit/look";
import { KeepUnits } from "@/src/app/Common/KeepUnits";
import Photo from "./Photo";
import { productHref, type RangeDef, type RangeItem } from "./types";

const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";
const gbp = (n: number) => `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const chip = (on: boolean) => ({
  cursor: "pointer", fontFamily: "inherit", px: 1.5, py: 0.6, borderRadius: 999, fontSize: "0.82rem", fontWeight: 700, transition: "all .15s",
  border: `1.5px solid ${on ? UI.action : UI.border}`, bgcolor: on ? UI.tintStrong : UI.white, color: on ? UI.action : UI.ink, "&:hover": { borderColor: UI.action },
});

export type ListHeading = {
  level: "h1" | "h2";
  title: string;
  intro: string;
  back?: { href: string; label: string };
};

export default function RangeModels({ def, items, heading, id = "models" }: { def: RangeDef; items: RangeItem[]; heading: ListHeading; id?: string }) {
  const [q, setQ] = React.useState("");
  const [sel, setSel] = React.useState<Record<string, string>>({});

  // Read ?group=… style links from the type page once on the client
  React.useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const next: Record<string, string> = {};
    for (const f of def.facets) {
      const v = sp.get(f.key);
      if (v) next[f.key] = v;
    }
    if (Object.keys(next).length) setSel(next);
  }, [def.facets]);

  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const shown = items.filter((i) => def.facets.every((f) => !sel[f.key] || i.facets[f.key] === sel[f.key]) && words.every((w) => i.search.toLowerCase().includes(w)));
  const H = heading.level;

  return (
    <Box component="section" id={id} aria-labelledby={`${id}-title`} sx={{ ...textReset, py: { xs: 5, md: 7 }, scrollMarginTop: 140 }}>
      <Box sx={W}>
        {heading.back && (
          <Box component={Link} href={heading.back.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2, fontSize: "0.88rem", fontWeight: 700, color: UI.action, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            <ArrowBackRoundedIcon sx={{ fontSize: 17 }} /> {heading.back.label}
          </Box>
        )}
        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 2, mb: 3 }}>
          <Box sx={{ maxWidth: 760 }}>
            <Box component={H} id={`${id}-title`} sx={{ m: 0, mb: 1, fontSize: H === "h1" ? { xs: "2rem", md: "2.6rem" } : { xs: "1.6rem", md: "2.1rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: UI.ink }}>
              {heading.title}
            </Box>
            <Box component="p" sx={{ m: 0, fontSize: "1rem", lineHeight: 1.7, color: UI.body }}><KeepUnits text={heading.intro} /></Box>
          </Box>
          {def.brand?.logo && (
            <Box component={def.brand.href ? Link : "span"} href={def.brand.href} sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 1.75, py: 1, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${UI.border}`, textDecoration: "none" }}>
              <Box component="img" src={def.brand.logo} alt={def.brand.name} sx={{ height: 20, width: "auto" }} />
            </Box>
          )}
        </Box>

        {/* search + filters */}
        <Box sx={{ display: "grid", gap: 1.5, mb: 2.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, px: 2, py: 1.1, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${UI.border}`, maxWidth: 520 }}>
            <SearchRoundedIcon sx={{ fontSize: 20, color: UI.muted }} />
            <Box component="input" value={q} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} placeholder={`Search ${items.length} models, e.g. ${items[0]?.code ?? ""}`} aria-label="Search models" sx={{ flex: 1, border: 0, outline: 0, fontFamily: "inherit", fontSize: "0.95rem", color: UI.ink, bgcolor: "transparent" }} />
          </Box>
          {def.facets.map((f) => {
            const opts = Array.from(new Set(items.map((i) => i.facets[f.key]).filter(Boolean)));
            if (opts.length < 2) return null;
            return (
              <Box key={f.key} role="group" aria-label={f.title} sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 0.75 }}>
                <Box component="span" sx={{ mr: 0.5, fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase !important", color: UI.muted }}>{f.title}</Box>
                <Box component="button" type="button" aria-pressed={!sel[f.key]} onClick={() => setSel((s) => ({ ...s, [f.key]: "" }))} sx={chip(!sel[f.key])}>All</Box>
                {opts.map((o) => (
                  <Box key={o} component="button" type="button" aria-pressed={sel[f.key] === o} onClick={() => setSel((s) => ({ ...s, [f.key]: s[f.key] === o ? "" : o }))} sx={chip(sel[f.key] === o)}>
                    <KeepUnits text={o} />
                  </Box>
                ))}
              </Box>
            );
          })}
          <Box component="p" aria-live="polite" sx={{ m: 0, fontSize: "0.85rem", color: UI.muted }}>
            Showing {shown.length} of {items.length} models
          </Box>
        </Box>

        {/* table: the site-wide DataTable; the server HTML has every model (filters run on the client) */}
        {shown.length > 0 && (
          <DataTable caption={heading.title} minWidth={760}
            columns={[
              { key: "model", label: "Model", nowrap: true },
              ...def.columns.map((c): Column => ({ key: `c:${c}`, label: c })),
              ...(def.shop ? [{ key: "price", label: "From (ex. VAT)", nowrap: true, align: "right" } as Column] : []),
              { key: "go", label: <Box component="span" sx={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Product page</Box>, align: "right", nowrap: true },
            ]}
            rows={shown.map((i) => {
              const href = productHref(def, i.slug);
              return {
                id: i.slug,
                model: (
                  <Box component={Link} href={href} sx={{ display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none !important" }}>
                    <Box sx={{ flexShrink: 0, width: 56, height: 56, borderRadius: `${UI.radiusSm}px`, border: `1px solid ${UI.border}`, bgcolor: UI.surface, display: "grid", placeItems: "center", overflow: "hidden" }}>
                      <Photo src={i.image} alt={i.name} size="82%" small />
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Box sx={{ fontFamily: `${mono} !important`, fontWeight: 800, fontSize: "0.92rem", color: UI.ink }}>{i.code}</Box>
                      <Box sx={{ fontSize: "0.8rem", fontWeight: 400, color: UI.muted }}>{i.group}</Box>
                    </Box>
                  </Box>
                ),
                ...Object.fromEntries(def.columns.map((c, k) => [`c:${c}`, <KeepUnits key={c} text={i.cells[k]} />])),
                price: i.priceFrom != null ? gbp(i.priceFrom) : "On request",
                go: <Box component={Link} href={href} aria-label={`${i.code} product page`} sx={btn(true, true)}>View <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} /></Box>,
              };
            })} />
        )}
        {shown.length === 0 && (
          <Box component="p" sx={{ mt: 2, color: UI.body }}>
            No models match. <Box component="button" type="button" onClick={() => { setQ(""); setSel({}); }} sx={{ cursor: "pointer", border: 0, bgcolor: "transparent", p: 0, fontFamily: "inherit", fontSize: "inherit", fontWeight: 700, color: UI.action }}>Clear the search and filters</Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}
