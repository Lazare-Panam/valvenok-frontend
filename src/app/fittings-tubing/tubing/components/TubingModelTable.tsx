"use client";

// Tubing model table, in the same style as the sanitary fittings tables:
// filter chips, search, sort, expandable rows, Quote, and a link to each part's own page.

import { useState, useMemo, Fragment } from "react";
import Link from "next/link";
import { Box, Drawer, IconButton } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import RFQModal from "@/src/app/Common/RFQCard/RFQModal";
import { type ProductForRFQ } from "@/src/app/Common/RFQCard/RequestForQuoteCard";
import { T } from "@/src/app/Landing/modern/tokens";
import { UI } from "@/src/theme/brand";
import { tableFrame, tableLook } from "@/src/app/fittings-tubing/_kit/look";
import type { TubingDTO } from "./types";

export const TUBING_DETAIL_BASE = "/high-pressure/tubing/products";
export const tubeHref = (t: TubingDTO) => `${TUBING_DETAIL_BASE}/${t.id}`;

export type TubeFilters = { types: string[]; materials: string[]; units: string[]; ods: string[]; walls: string[]; pressures: string[]; brands: string[] };
export const EMPTY_TUBE_FILTERS: TubeFilters = { types: [], materials: [], units: [], ods: [], walls: [], pressures: [], brands: [] };
type Key = keyof TubeFilters;
const KEYS: Key[] = ["types", "materials", "units", "ods", "walls", "pressures", "brands"];

const typeShort = (t: TubingDTO) => (t.productType === "High Pressure Tubing" ? "High pressure" : t.productType === "Standard Tubing" ? "Standard" : "Tube support");
/** Filter value for a rating, e.g. "1,379 bar (20,000 psi)" */
export const pressureLabel = (t: TubingDTO) => `${t.workingPressureBar.toLocaleString("en-GB")} bar (${t.workingPressurePsi.toLocaleString("en-GB")} psi)`;
const unitLabel = (u: string) => (u === "metric" ? "Metric" : "Imperial");
const val = (t: TubingDTO, k: Key) =>
  k === "types" ? typeShort(t) : k === "materials" ? t.material : k === "units" ? unitLabel(t.unit) : k === "ods" ? t.outerDiameter : k === "walls" ? t.wallThickness : k === "pressures" ? pressureLabel(t) : t.brand;
const matches = (t: TubingDTO, f: TubeFilters, skip?: Key) => KEYS.every((k) => k === skip || !f[k].length || f[k].includes(val(t, k)));
const countBy = (list: TubingDTO[], k: Key) => list.reduce<Record<string, number>>((acc, t) => ((acc[val(t, k)] = (acc[val(t, k)] ?? 0) + 1), acc), {});
const num = (s: string) => {
  const m = s.match(/(\d+)\/(\d+)/);
  if (m) return +m[1] / +m[2];
  return parseFloat(s) || 0;
};
// Imperial first (by fraction), then metric
const sizeKey = (t: TubingDTO) => (t.unit === "metric" ? 1000 : 0) + num(t.outerDiameter);
const psi = (n: number) => `${n.toLocaleString("en-GB")} psi`;
const bar = (n: number) => `${n.toLocaleString("en-GB")} bar`;
const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";

type SortKey = "size" | "pressure" | "material" | "partNumber";
const SORTS: { key: SortKey; label: string }[] = [
  { key: "size", label: "Size" },
  { key: "pressure", label: "Pressure (high to low)" },
  { key: "material", label: "Material" },
  { key: "partNumber", label: "Part number" },
];

export function tubeRFQ(t: TubingDTO): ProductForRFQ {
  return {
    id: t.partNumber,
    name: `${t.material} Seamless Tubing ${t.partNumber}`,
    brand: t.brand,
    category: "Tubing",
    categoryId: "tubing",
    subCategory: t.productType,
    thumbnail: t.imageUrl,
    description: t.description,
    keySpecs: [
      { label: "Part number", value: t.partNumber },
      { label: "Product", value: t.productType },
      { label: "Material", value: t.material },
      { label: "Outer diameter", value: t.outerDiameter },
      { label: "Wall thickness", value: t.wallThickness },
      { label: "Working pressure", value: `${psi(t.workingPressurePsi)} (${bar(t.workingPressureBar)})` },
    ],
    variantInfo: { count: 1, sizeRange: t.outerDiameter },
  };
}

const CHEVRON = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%230E1B12' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`;
const selectSx = { appearance: "none", WebkitAppearance: "none", backgroundImage: CHEVRON, backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", backgroundSize: "12px", cursor: "pointer", fontFamily: "inherit", fontWeight: 700, color: UI.ink, outline: 0 } as const;
const pill = { display: "inline-block", px: 1.1, py: 0.35, borderRadius: 999, fontSize: "0.76rem", fontWeight: 700, whiteSpace: "nowrap" } as const;
const quoteBtn = {
  cursor: "pointer", fontFamily: "inherit", display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.6, py: 0.75, borderRadius: 999,
  border: 0, bgcolor: T.green, color: UI.white, fontSize: "0.8rem", fontWeight: 700, whiteSpace: "nowrap", transition: "background-color .15s", textDecoration: "none",
  "&:hover": { bgcolor: T.greenHover },
} as const;
const typePill = (t: TubingDTO) =>
  t.productType === "High Pressure Tubing" ? { ...pill, bgcolor: "#FFF1E6", color: "#B4541A" } : { ...pill, bgcolor: UI.surface, color: UI.ink, border: `1px solid ${UI.border}` };
const thumb = (t: TubingDTO, box: number) => (
  <Box sx={{ flexShrink: 0, width: box, height: box, borderRadius: "10px", bgcolor: UI.surface, display: "grid", placeItems: "center", overflow: "hidden" }}>
    <Box component="img" src={t.imageUrl} alt={`${t.material} tubing ${t.partNumber}`} loading="lazy" sx={{ width: "86%", height: "86%", objectFit: "contain", mixBlendMode: "multiply" }} />
  </Box>
);

function Sidebar({ data, filters, setFilters, counts, activeCount }: { data: TubingDTO[]; filters: TubeFilters; setFilters: (f: TubeFilters) => void; counts: Record<Key, Record<string, number>>; activeCount: number }) {
  const [openG, setOpenG] = useState<Record<string, boolean>>({ types: true, materials: true, units: true, ods: false, walls: false, pressures: false, brands: false });
  const opts = (k: Key) => {
    const list = Array.from(new Set(data.map((t) => val(t, k))));
    if (k === "ods" || k === "walls") {
      // imperial fractions/inches first, then mm
      const isMm = (s: string) => /mm/i.test(s);
      return list.sort((a, b) => Number(isMm(a)) - Number(isMm(b)) || num(a) - num(b));
    }
    if (k === "pressures") return list.sort((a, b) => parseFloat(a.replace(/,/g, "")) - parseFloat(b.replace(/,/g, "")));
    if (k === "types") return ["Standard", "High pressure", "Tube support"].filter((x) => list.includes(x));
    return list.sort();
  };
  const groups: { key: Key; title: string }[] = [
    { key: "types", title: "Product" },
    { key: "materials", title: "Material" },
    { key: "units", title: "Unit system" },
    { key: "ods", title: "Outer diameter" },
    { key: "walls", title: "Wall thickness" },
    { key: "pressures", title: "Working pressure" },
    { key: "brands", title: "Brand" },
  ];
  const toggle = (key: Key, v: string) => {
    const cur = filters[key];
    setFilters({ ...filters, [key]: cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v] });
  };
  return (
    <Box sx={{ width: { xs: "100%", lg: 280 }, boxSizing: "border-box", p: 2.5, fontFamily: T.font }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Box sx={{ fontSize: "1rem", fontWeight: 800, color: UI.ink }}>Filters</Box>
        {activeCount > 0 && (
          <Box component="button" type="button" onClick={() => setFilters(EMPTY_TUBE_FILTERS)} sx={{ border: 0, bgcolor: "transparent", cursor: "pointer", fontFamily: "inherit", fontSize: "0.82rem", fontWeight: 700, color: UI.action, p: 0 }}>
            Clear all ({activeCount})
          </Box>
        )}
      </Box>
      {groups.map((g) => {
        const options = opts(g.key);
        if (options.length < 2) return null;
        const sel = filters[g.key].length;
        const isOpen = openG[g.key] || sel > 0;
        return (
          <Box key={g.key} sx={{ borderTop: `1px solid ${UI.border}` }}>
            <Box component="button" type="button" aria-expanded={isOpen} onClick={() => setOpenG((o) => ({ ...o, [g.key]: !isOpen }))} sx={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, py: 1.5, border: 0, bgcolor: "transparent", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}>
              <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 1, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase !important", color: sel ? UI.action : UI.muted }}>
                {g.title}
                {sel > 0 && <Box component="span" sx={{ minWidth: 18, height: 18, px: 0.5, borderRadius: 999, bgcolor: UI.action, color: UI.white, fontSize: "0.68rem", letterSpacing: 0, display: "inline-grid", placeItems: "center" }}>{sel}</Box>}
              </Box>
              <KeyboardArrowDownRoundedIcon sx={{ fontSize: 20, color: UI.muted, transform: isOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
            </Box>
            {isOpen && (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, pb: 1.75 }}>
                {options.map((opt) => {
                  const n = counts[g.key][opt] ?? 0;
                  const on = filters[g.key].includes(opt);
                  const off = !on && n === 0;
                  return (
                    <Box key={opt} component="button" type="button" aria-pressed={on} disabled={off} onClick={() => toggle(g.key, opt)}
                      sx={{ cursor: off ? "default" : "pointer", fontFamily: "inherit", display: "inline-flex", alignItems: "center", gap: 0.6, px: 1.25, py: 0.55, borderRadius: 999, fontSize: "0.8rem", fontWeight: on ? 700 : 600, border: `1px solid ${on ? UI.action : UI.border}`, bgcolor: on ? UI.action : "#fff", color: on ? "#fff" : UI.ink, opacity: off ? 0.4 : 1, transition: "all .15s", "&:hover": off ? {} : { borderColor: UI.action } }}>
                      <span className="nocap">{opt}</span>
                      <Box component="span" sx={{ fontSize: "0.7rem", fontWeight: 700, color: on ? "rgba(255,255,255,0.8)" : UI.muted }}>{n}</Box>
                    </Box>
                  );
                })}
              </Box>
            )}
          </Box>
        );
      })}
    </Box>
  );
}

function Details({ t, onQuote }: { t: TubingDTO; onQuote: () => void }) {
  const specs: [string, string][] = [
    ["Part number", t.partNumber], ["Brand", t.brand], ["Product", t.productType], ["Material", t.material],
    ["Outer diameter", t.outerDiameter], ["Wall thickness", t.wallThickness], ["Working pressure", psi(t.workingPressurePsi)], ["In bar", bar(t.workingPressureBar)],
  ];
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "120px 1fr" }, gap: 2.5, p: { xs: 2, md: 2.5 }, bgcolor: UI.tint, borderRadius: "14px", border: `1px solid ${UI.border}` }}>
      <Box sx={{ width: 120, height: 120, borderRadius: "12px", bgcolor: UI.white, border: `1px solid ${UI.border}`, display: "grid", placeItems: "center", overflow: "hidden" }}>
        <Box component="img" src={t.imageUrl} alt={t.partNumber} sx={{ width: "86%", height: "86%", objectFit: "contain", mixBlendMode: "multiply" }} />
      </Box>
      <Box>
        <Box component="p" sx={{ m: 0, mb: 1.5, fontSize: "0.88rem", color: UI.body, lineHeight: 1.6 }}>{t.description}</Box>
        <Box component="dl" sx={{ m: 0, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: 1.5, mb: 2, "& dt": { fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: UI.muted }, "& dd": { m: 0, mt: 0.25, fontSize: "0.88rem", fontWeight: 700, color: UI.ink } }}>
          {specs.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </Box>
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          <Box component="button" type="button" onClick={onQuote} sx={quoteBtn}>Request quote</Box>
          <Box component={Link} href={tubeHref(t)} sx={{ ...quoteBtn, bgcolor: UI.white, color: UI.ink, border: `1px solid ${UI.border}`, "&:hover": { borderColor: UI.action, color: UI.action } }}>
            Full product page <ArrowForwardRoundedIcon sx={{ fontSize: 15 }} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function TubingModelTable({ data, filters, setFilters }: { data: TubingDTO[]; filters: TubeFilters; setFilters: (f: TubeFilters) => void }) {
  const [drawer, setDrawer] = useState(false);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(25);
  const [sortKey, setSortKey] = useState<SortKey>("size");
  const [open, setOpen] = useState<string | null>(null);
  const [quote, setQuote] = useState<ProductForRFQ | null>(null);
  const setF = (f: TubeFilters) => { setFilters(f); setPage(0); };

  const counts = useMemo(
    () => Object.fromEntries(KEYS.map((k) => [k, countBy(data.filter((t) => matches(t, filters, k)), k)])) as Record<Key, Record<string, number>>,
    [data, filters],
  );
  const activeCount = KEYS.reduce((n, k) => n + filters[k].length, 0);

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = data.filter((t) => matches(t, filters) && (!term || [t.partNumber, t.material, t.productType, t.outerDiameter, t.wallThickness, t.brand, String(t.workingPressurePsi)].join(" ").toLowerCase().includes(term)));
    return [...list].sort((a, b) =>
      sortKey === "size" ? sizeKey(a) - sizeKey(b) || num(a.wallThickness) - num(b.wallThickness) || a.material.localeCompare(b.material)
      : sortKey === "pressure" ? b.workingPressurePsi - a.workingPressurePsi || sizeKey(a) - sizeKey(b)
      : sortKey === "material" ? a.material.localeCompare(b.material) || sizeKey(a) - sizeKey(b) || num(a.wallThickness) - num(b.wallThickness)
      : a.partNumber.localeCompare(b.partNumber, "en", { numeric: true }),
    );
  }, [data, filters, q, sortKey]);

  const pages = Math.max(1, Math.ceil(rows.length / perPage));
  const cur = Math.min(page, pages - 1);
  const shown = rows.slice(cur * perPage, cur * perPage + perPage);
  const sidebar = <Sidebar data={data} filters={filters} setFilters={setF} counts={counts} activeCount={activeCount} />;
  const chips = KEYS.flatMap((k) => filters[k].map((v) => ({ k, v })));
  // Compact page list: first, last, and two either side of the current page
  const pageList = Array.from({ length: pages }, (_, i) => i).filter((i) => i === 0 || i === pages - 1 || Math.abs(i - cur) <= 2);

  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", lg: "280px minmax(0,1fr)" }, gap: 2.5, alignItems: "start", fontFamily: T.font }}>
      <Box sx={{ display: { xs: "none", lg: "block" }, position: "sticky", top: 140, maxHeight: "calc(100vh - 160px)", overflowY: "auto", borderRadius: "20px", bgcolor: UI.white, border: `1px solid ${UI.border}` }}>{sidebar}</Box>
      <Drawer anchor="bottom" open={drawer} onClose={() => setDrawer(false)} PaperProps={{ sx: { borderRadius: "20px 20px 0 0", maxHeight: "85vh" } }}>
        <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1 }}>
          <IconButton aria-label="Close filters" onClick={() => setDrawer(false)}><CloseRoundedIcon /></IconButton>
        </Box>
        {sidebar}
        <Box sx={{ p: 2, pt: 0 }}>
          <Box component="button" type="button" onClick={() => setDrawer(false)} sx={{ ...quoteBtn, width: "100%", justifyContent: "center", py: 1.25, fontSize: "0.95rem" }}>Show {rows.length} tubes</Box>
        </Box>
      </Drawer>

      <Box sx={{ minWidth: 0 }}>
        {/* toolbar */}
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.25, mb: 1.5 }}>
          <Box sx={{ flex: "1 1 260px", display: "flex", alignItems: "center", gap: 1, px: 1.75, height: 46, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${UI.border}`, "&:focus-within": { borderColor: UI.action, boxShadow: "0 0 0 4px rgba(97,214,73,0.18)" } }}>
            <SearchRoundedIcon sx={{ fontSize: 20, color: UI.muted }} />
            <Box component="input" value={q} onChange={(ev: React.ChangeEvent<HTMLInputElement>) => { setQ(ev.target.value); setPage(0); }} placeholder="Search part number, material, size or pressure…" aria-label="Search tubing" sx={{ flex: 1, minWidth: 0, border: 0, outline: 0, fontFamily: "inherit", fontSize: "0.92rem", color: UI.ink, bgcolor: "transparent" }} />
          </Box>
          <Box component="button" type="button" onClick={() => setDrawer(true)} sx={{ display: { xs: "inline-flex", lg: "none" }, cursor: "pointer", alignItems: "center", gap: 0.75, height: 46, px: 2, borderRadius: 999, border: `1px solid ${UI.border}`, bgcolor: UI.white, fontFamily: "inherit", fontSize: "0.9rem", fontWeight: 700, color: UI.ink }}>
            <TuneRoundedIcon sx={{ fontSize: 18 }} /> Filters{activeCount ? ` (${activeCount})` : ""}
          </Box>
          <Box component="label" sx={{ display: "inline-flex", alignItems: "center", gap: 1, height: 46, px: 1.75, borderRadius: 999, border: `1px solid ${UI.border}`, bgcolor: UI.white, fontSize: "0.85rem", color: UI.body }}>
            Sort
            <Box component="select" value={sortKey} onChange={(ev: React.ChangeEvent<HTMLSelectElement>) => setSortKey(ev.target.value as SortKey)} sx={{ ...selectSx, border: 0, bgcolor: "transparent", fontSize: "0.88rem", pl: 0.25, pr: 3, py: 0.5, backgroundPosition: "right 2px center" }}>
              {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
            </Box>
          </Box>
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 1, mb: 1.5 }}>
          <Box sx={{ fontSize: "0.88rem", color: UI.body }}>
            Showing <b style={{ color: UI.ink }}>{rows.length ? cur * perPage + 1 : 0}–{Math.min(rows.length, (cur + 1) * perPage)}</b> of <b style={{ color: UI.ink }}>{rows.length}</b> tubes
          </Box>
          {chips.length > 0 && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
              {chips.map((ch) => (
                <Box key={ch.k + ch.v} component="button" type="button" aria-label={`Remove ${ch.v}`} onClick={() => setF({ ...filters, [ch.k]: filters[ch.k].filter((x) => x !== ch.v) })} sx={{ cursor: "pointer", fontFamily: T.font, display: "inline-flex", alignItems: "center", gap: 0.5, pl: 1.25, pr: 0.75, py: 0.45, borderRadius: 999, border: "1px solid #CFEBC6", bgcolor: UI.tintStrong, color: UI.action, fontSize: "0.8rem", fontWeight: 700 }}>
                  <span className="nocap">{ch.v}</span> <CloseRoundedIcon sx={{ fontSize: 15 }} />
                </Box>
              ))}
            </Box>
          )}
        </Box>

        {/* desktop table */}
        <Box sx={{ display: { xs: "none", md: "block" }, ...tableFrame }}>
          <Box component="table" sx={tableLook}>
            <thead>
              <tr>
                <th>Part number</th>
                <th>Product</th>
                <th>Material</th>
                <th>Size (OD × wall)</th>
                <th>Working pressure</th>
                <th style={{ textAlign: "right" }}>&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              {shown.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: "center", padding: "48px 16px" }}>No tubes match. Try removing a filter.</td></tr>
              )}
              {shown.map((t) => {
                const isOpen = open === t.id;
                return (
                  <Fragment key={t.id}>
                    <Box component="tr" onClick={() => setOpen(isOpen ? null : t.id)} sx={{ cursor: "pointer", bgcolor: isOpen ? UI.tintStrong : "transparent", transition: "background-color .15s", "&:hover": { bgcolor: isOpen ? UI.tintStrong : UI.tint } }}>
                      <td>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                          <Box component="span" aria-label={isOpen ? "Hide details" : "Show details"} sx={{ flexShrink: 0, display: "grid", placeItems: "center", width: 28, height: 28, borderRadius: "50%", border: `1px solid ${isOpen ? UI.action : UI.border}`, bgcolor: isOpen ? UI.tintStrong : UI.white, color: isOpen ? UI.action : UI.ink, transform: isOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }}>
                            <KeyboardArrowDownRoundedIcon sx={{ fontSize: 18 }} />
                          </Box>
                          {thumb(t, 44)}
                          <Box>
                            <Box component={Link} href={tubeHref(t)} onClick={(ev: React.MouseEvent) => ev.stopPropagation()} sx={{ fontFamily: mono, fontWeight: 700, fontSize: "0.84rem", color: UI.ink, textDecoration: "none", whiteSpace: "nowrap", "&:hover": { color: UI.action, textDecoration: "underline" } }}>
                              {t.partNumber}
                            </Box>
                            <Box sx={{ fontSize: "0.72rem", color: UI.muted, whiteSpace: "nowrap", mt: 0.25 }}>{t.brand} · {unitLabel(t.unit)}</Box>
                          </Box>
                        </Box>
                      </td>
                      <td><Box component="span" sx={typePill(t)}>{typeShort(t)}</Box></td>
                      <td style={{ color: UI.ink, fontWeight: 600 }}>{t.material}</td>
                      <td>
                        <Box className="nocap" sx={{ fontWeight: 800, color: UI.ink, whiteSpace: "nowrap" }}>{t.outerDiameter}</Box>
                        <Box className="nocap" sx={{ fontSize: "0.78rem", color: UI.muted, whiteSpace: "nowrap" }}>Wall {t.wallThickness}</Box>
                      </td>
                      <td>
                        <Box component="span" sx={{ ...pill, bgcolor: UI.tintStrong, color: UI.action }}>{psi(t.workingPressurePsi)}</Box>
                        <Box sx={{ fontSize: "0.74rem", color: UI.muted, mt: 0.4, pl: 0.5 }}>{bar(t.workingPressureBar)}</Box>
                      </td>
                      <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                        <Box component="button" type="button" onClick={(ev: React.MouseEvent) => { ev.stopPropagation(); setQuote(tubeRFQ(t)); }} sx={quoteBtn}>Quote</Box>
                      </td>
                    </Box>
                    {isOpen && (
                      <tr>
                        <td colSpan={6} style={{ padding: 12, background: UI.white }}>
                          <Details t={t} onQuote={() => setQuote(tubeRFQ(t))} />
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </Box>
        </Box>

        {/* phone cards */}
        <Box sx={{ display: { xs: "grid", md: "none" }, gap: 1.25 }}>
          {shown.map((t) => (
            <Box key={t.id} sx={{ p: 1.75, borderRadius: "18px", bgcolor: UI.white, border: `1px solid ${UI.border}` }}>
              <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                {thumb(t, 56)}
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Box component={Link} href={tubeHref(t)} sx={{ fontFamily: mono, fontWeight: 700, fontSize: "0.86rem", color: UI.ink, textDecoration: "none" }}>{t.partNumber}</Box>
                  <Box sx={{ fontSize: "0.8rem", color: UI.body, mt: 0.25 }}>{t.material}</Box>
                  <Box className="nocap" sx={{ fontSize: "0.8rem", color: UI.muted }}>{t.outerDiameter} × {t.wallThickness} wall</Box>
                </Box>
              </Box>
              <Box sx={{ mt: 1.25, display: "flex", flexWrap: "wrap", gap: 0.75, alignItems: "center" }}>
                <Box component="span" sx={typePill(t)}>{typeShort(t)}</Box>
                <Box component="span" sx={{ ...pill, bgcolor: UI.tintStrong, color: UI.action }}>{psi(t.workingPressurePsi)} · {bar(t.workingPressureBar)}</Box>
              </Box>
              <Box sx={{ mt: 1.5, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
                <Box component={Link} href={tubeHref(t)} sx={{ ...quoteBtn, justifyContent: "center", bgcolor: UI.white, color: UI.ink, border: `1px solid ${UI.border}` }}>Details</Box>
                <Box component="button" type="button" onClick={() => setQuote(tubeRFQ(t))} sx={{ ...quoteBtn, justifyContent: "center" }}>Request quote</Box>
              </Box>
            </Box>
          ))}
          {shown.length === 0 && <Box sx={{ p: 4, textAlign: "center", color: UI.body }}>No tubes match. Try removing a filter.</Box>}
        </Box>

        {/* pagination */}
        {rows.length > 25 && (
          <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 1.5 }}>
            <Box component="label" sx={{ display: "inline-flex", alignItems: "center", gap: 1, fontSize: "0.85rem", color: UI.body }}>
              Per page
              <Box component="select" value={perPage} onChange={(ev: React.ChangeEvent<HTMLSelectElement>) => { setPerPage(+ev.target.value); setPage(0); }} sx={{ ...selectSx, border: `1px solid ${UI.border}`, borderRadius: 999, pl: 1.75, pr: 4, py: 0.75, bgcolor: UI.white, fontSize: "0.88rem" }}>
                {[25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
              </Box>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, flexWrap: "wrap" }}>
              {pageList.map((i, idx) => (
                <Fragment key={i}>
                  {idx > 0 && i - pageList[idx - 1] > 1 && <Box component="span" sx={{ px: 0.5, color: UI.muted }}>…</Box>}
                  <Box component="button" type="button" aria-current={i === cur ? "page" : undefined} onClick={() => { setPage(i); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    sx={{ cursor: "pointer", width: 38, height: 38, borderRadius: "50%", fontFamily: "inherit", fontWeight: 700, fontSize: "0.88rem", display: "grid", placeItems: "center", border: `1px solid ${i === cur ? UI.action : UI.border}`, bgcolor: i === cur ? UI.action : "#fff", color: i === cur ? "#fff" : UI.ink }}>
                    {i + 1}
                  </Box>
                </Fragment>
              ))}
            </Box>
          </Box>
        )}
      </Box>

      {quote && <RFQModal open={!!quote} onClose={() => setQuote(null)} product={quote} />}
    </Box>
  );
}
