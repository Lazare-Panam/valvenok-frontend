"use client";

// Model list for one Panam range (needle series, ball, check, relief, DBB, manifolds).
// Level 4 of the site path: the type page (KitTypePage) is one level up, product pages are at <base>/<part>.
// Every row is in the server HTML: filters start empty and only narrow the list in
// the browser. A ?series=… style link is applied after load (config.params).

import { useEffect, useState } from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import RFQModal from "@/src/app/Common/RFQCard/RFQModal";
import type { ProductForRFQ } from "@/src/app/Common/RFQCard/RequestForQuoteCard";
import { GroupSiteLinks, groupSitesIn } from "@/src/app/Common/GroupVisitLinks";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { wrap, CtaBand } from "./ui";
import { KeepUnits } from "@/src/app/Common/KeepUnits";
import { UI } from "@/src/theme/brand";
import { DataTable } from "@/src/components/ui";
import { rowHref, type ListConfig, type Row } from "./types";

type Filters = Record<string, string>;

const selectSx = {
  appearance: "none", WebkitAppearance: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "0.86rem", fontWeight: 700, color: T.ink,
  px: 1.5, pr: 4, py: 1, borderRadius: 999, border: `1px solid ${UI.border}`, bgcolor: UI.white, outline: 0, maxWidth: 230,
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2318212B' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", backgroundSize: "12px",
  "&:focus-visible": { borderColor: UI.action },
} as const;

const toRFQ = (r: Row, c: ListConfig, category: string): ProductForRFQ => ({
  id: r.partNumber, name: `Panam ${r.partNumber}`, brand: "Panam", category, categoryId: category.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  subCategory: c.title, thumbnail: r.img ?? c.image, description: `${c.title}: ${r.cols.filter((v) => v && v !== "—").join(", ")}`,
  keySpecs: c.columns.map((label, i) => ({ label, value: r.cols[i] ?? "" })).filter((s) => s.value && s.value !== "—"),
  variantInfo: { count: 1, sizeRange: r.cols[0] ?? "" },
});

/** "Instrumentation ball valves" -> "Instrumentation ball valve models" */
export const listTitle = (c: ListConfig) => `${c.title.replace(/(valve|manifold)s\b/i, "$1")} models`;
const listWords = (a: string[]) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0]);

export default function ModelsView({ config: c, rows, base, category }: { config: ListConfig; rows: Row[]; base: string; category: string }) {
  const [filters, setFilters] = useState<Filters>({});
  const [q, setQ] = useState("");
  const [rfq, setRfq] = useState<ProductForRFQ | null>(null);

  // Links such as ?series=HB or ?mounting=Direct mount pre-select a facet; every facet key works
  // (after load, so the HTML keeps every row)
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const next: Filters = {};
    for (const [param, key] of Object.entries({ ...Object.fromEntries(c.facets.map((f) => [f.key, f.key])), ...c.params })) {
      const v = sp.get(param);
      if (v && rows.some((r) => r.filters[key] === v)) next[key] = v;
    }
    if (!Object.keys(next).length) return;
    const id = requestAnimationFrame(() => setFilters(next));
    return () => cancelAnimationFrame(id);
  }, [c, rows]);

  const match = (r: Row, skip?: string) =>
    Object.entries(filters).every(([k, v]) => k === skip || !v || r.filters[k] === v) &&
    (!q.trim() || `${r.partNumber} ${r.cols.join(" ")}`.toLowerCase().includes(q.trim().toLowerCase()));

  // Plain computations: the React Compiler memoises them
  const shown = rows.filter((r) => match(r));
  const options = Object.fromEntries(
        c.facets.map((f) => {
          const counts = new Map<string, number>();
          rows.filter((r) => match(r, f.key)).forEach((r) => { const v = r.filters[f.key]; if (v) counts.set(v, (counts.get(v) ?? 0) + 1); });
          const all = Array.from(new Set(rows.map((r) => r.filters[f.key]).filter(Boolean)));
          return [f.key, all.map((v) => ({ v, n: counts.get(v) ?? 0 }))];
        }),
      ) as Record<string, { v: string; n: number }[]>;
  const active = Object.values(filters).filter(Boolean).length + (q.trim() ? 1 : 0);

  return (
    <Box sx={{ ...textReset, bgcolor: UI.white }}>
      {/* Header */}
      <Box component="section" sx={{ background: `linear-gradient(120deg, ${UI.tintStrong} 0%, ${UI.white} 60%)`, borderBottom: `1px solid ${UI.border}` }}>
        <Box sx={{ ...wrap, py: { xs: 4, md: 5.5 }, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "minmax(0,1fr) 300px" }, gap: { xs: 3, md: 5 }, alignItems: "center" }}>
          <Box>
            <Box component={Link} href={base} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 1.5, fontSize: "0.88rem", fontWeight: 700, color: UI.action, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
              <ArrowBackIcon sx={{ fontSize: 17 }} /> {c.title} overview
            </Box>
            <Box component="h1" sx={{ m: 0, fontSize: { xs: "2rem", md: "2.7rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: T.ink }}>{listTitle(c)}</Box>
            <Box component="p" sx={{ m: 0, mt: 1.25, maxWidth: 760, fontSize: "1.02rem", lineHeight: 1.65, color: T.body }}>
              {`${rows.length ? `${rows.length.toLocaleString("en-GB")} Panam` : "All Panam"} part numbers in one table. Filter by ${listWords(c.facets.map((f) => f.title.toLowerCase()))}, then open a part number for its full specification or ask for a quote.`}
            </Box>
            <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 0.75 }}>
              {c.chips.map((t) => (
                <Box key={t} component="span" sx={{ px: 1.4, py: 0.5, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${UI.border}`, fontSize: "0.82rem", fontWeight: 700, color: UI.ink }}><KeepUnits text={t} /></Box>
              ))}
            </Box>
            <GroupSiteLinks variant="inline" sites={groupSitesIn("Panam")} />
          </Box>
          <Box sx={{ display: { xs: "none", md: "grid" }, placeItems: "center", aspectRatio: "1 / 1", borderRadius: `${UI.radius + 8}px`, bgcolor: UI.white, border: `1px solid ${UI.border}`, boxShadow: UI.shadow, overflow: "hidden" }}>
            <Box component="img" src={c.image} alt={c.imageAlt} sx={{ width: "78%", height: "78%", objectFit: "contain" }} />
          </Box>
        </Box>
      </Box>

      {/* Filters + table */}
      <Box component="section" id="models" aria-labelledby="h2-models" sx={{ scrollMarginTop: 160, py: { xs: 4, md: 5 }, bgcolor: UI.surface }}>
        <Box sx={wrap}>
          <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: 1, mb: 2 }}>
            <Box component="h2" id="h2-models" sx={{ m: 0, fontSize: { xs: "1.4rem", md: "1.7rem" }, fontWeight: 800, letterSpacing: "-0.02em", color: T.ink }}>
              {shown.length === rows.length ? `${rows.length} models` : `${shown.length} of ${rows.length} models`}
            </Box>
            <Box sx={{ fontSize: "0.88rem", color: T.body }}>Open a part number for its full specification, or request a quote from the list.</Box>
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, alignItems: "center", mb: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, px: 1.5, py: 0.75, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${UI.border}`, minWidth: { xs: "100%", sm: 260 } }}>
              <SearchRoundedIcon sx={{ fontSize: 18, color: T.muted }} />
              <Box component="input" value={q} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} placeholder={c.placeholder} aria-label="Search models"
                sx={{ border: 0, outline: 0, flex: 1, fontFamily: "inherit", fontSize: "0.9rem", color: T.ink, bgcolor: "transparent" }} />
            </Box>
            {c.facets.map((f) => (
              <Box key={f.key} component="select" aria-label={f.title} value={filters[f.key] ?? ""} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFilters((p) => ({ ...p, [f.key]: e.target.value }))}
                sx={{ ...selectSx, ...(filters[f.key] ? { borderColor: UI.action, bgcolor: UI.tint } : {}) }}>
                <option value="">{f.title}: all</option>
                {options[f.key].map((o) => <option key={o.v} value={o.v} disabled={!o.n}>{o.v} ({o.n})</option>)}
              </Box>
            ))}
            {active > 0 && (
              <Box component="button" type="button" onClick={() => { setFilters({}); setQ(""); }}
                sx={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.5, py: 0.9, borderRadius: 999, border: 0, bgcolor: "transparent", color: UI.action, fontFamily: "inherit", fontSize: "0.86rem", fontWeight: 700 }}>
                <CloseRoundedIcon sx={{ fontSize: 16 }} /> Clear filters
              </Box>
            )}
          </Box>

          {/* Site-wide table design (DataTable); every row is rendered, filters only hide rows */}
          {shown.length > 0 ? (
            <DataTable
              caption={`${c.title}: models`}
              columns={[
                { key: "pn", label: "Part number", nowrap: true, nocap: true },
                ...c.columns.map((h, i) => ({ key: `c${i}`, label: h, nowrap: true })),
                { key: "quote", label: <Box component="span" sx={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Quote</Box>, align: "right" as const },
              ]}
              rows={shown.map((r) => ({
                id: r.partNumber,
                href: r.href ?? rowHref(base, r.partNumber),
                pn: r.partNumber,
                ...Object.fromEntries(r.cols.map((v, i) => [`c${i}`, <KeepUnits key={i} text={v} />])),
                quote: (
                  <Box component="button" type="button" onClick={() => setRfq(toRFQ(r, c, category))}
                    sx={{ cursor: "pointer", px: 1.6, py: 0.6, borderRadius: 999, border: 0, bgcolor: UI.action, color: UI.white, fontFamily: "inherit", fontSize: "0.8rem", fontWeight: 700, "&:hover": { bgcolor: UI.actionHover } }}>
                    Quote
                  </Box>
                ),
              }))}
            />
          ) : (
            <Box sx={{ p: 4, textAlign: "center", color: UI.body, borderRadius: `${UI.radius}px`, border: `1px solid ${UI.border}`, bgcolor: UI.white }}>
              {rows.length ? "No model matches these filters. Clear a filter or send us your requirement." : "The model list could not be loaded just now. Please refresh, or send us the part number you need."}
            </Box>
          )}
        </Box>
      </Box>

      <CtaBand title="Not sure which model?" text="Send the pressure, media, connection and size you need and our UK team will confirm the right Panam part number." wa={`Hello Valvenok, I have a question about ${c.title.toLowerCase()}.`} />
      {rfq && <RFQModal open onClose={() => setRfq(null)} product={rfq} />}
    </Box>
  );
}
