"use client";

// One model list for every Tubings & Fittings family, in the style of the
// needle valve and tri-clamp model lists: header with H1, intro and brand,
// sub-type tabs (each sub-type URL is a filtered view of the same list),
// filters + search + table, then every part number as a plain link. The data
// arrives as props from the server page, so the first rows and every model
// link are in the HTML.

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import PartNumberIndex from "@/src/app/Common/PartNumberIndex";
import RFQModal from "@/src/app/Common/RFQCard/RFQModal";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { useCartStore } from "@/src/app/cart/hooks/useCartStore";
import type { FamilyConf, FitModel } from "./types";
import { BrandPill } from "./Blocks";
import { toRFQ, toCart } from "./rfq";
import { bySize } from "./format";

const PAGE = 60;
const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";

const byValue = bySize;

type Filters = Record<string, string>;

export type ModelsPageProps = {
  conf: FamilyConf;
  models: FitModel[];
  /** Sub-type slug shown on this URL, or "" for every model (models are already filtered to it) */
  group?: string;
  /** Model count per sub-type slug, plus "" for the whole family */
  counts: Record<string, number>;
  title: string;
  intro: string;
  /** Rendered under the list: about text, FAQ, CTA */
  children?: React.ReactNode;
};

export default function ModelsPage({ conf, models, group = "", counts, title, intro, children }: ModelsPageProps) {
  // type, then size (inch before metric), then part number
  const sizeKey = conf.facets.find((f) => f !== "Type" && f !== "Series") ?? "";
  const list = [...models].sort((a, b) => (a.kind === b.kind ? byValue(a.facets[sizeKey] ?? "", b.facets[sizeKey] ?? "") || a.pn.localeCompare(b.pn) : a.kind.localeCompare(b.kind)));
  const [filters, setFilters] = useState<Filters>({});
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [rfq, setRfq] = useState<FitModel | null>(null);
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState<string | null>(null);
  const priced = list.some((m) => m.price);

  const facetKeys = conf.facets.filter((f) => new Set(list.map((m) => m.facets[f])).size > 1);
  const matches = (m: FitModel, skip?: string) =>
    Object.entries(filters).every(([k, v]) => k === skip || !v || m.facets[k] === v) &&
    (!q || `${m.pn} ${m.summary}`.toLowerCase().includes(q.toLowerCase().trim()));
  const rows = list.filter((m) => matches(m));
  const options = (f: string) => {
    const tally = new Map<string, number>();
    for (const m of list) if (matches(m, f)) tally.set(m.facets[f], (tally.get(m.facets[f]) ?? 0) + 1);
    return [...tally.entries()].filter(([v]) => v && v !== "–").sort((a, b) => (f === "Type" ? a[0].localeCompare(b[0]) : byValue(a[0], b[0])));
  };
  const active = Object.values(filters).filter(Boolean).length + (q ? 1 : 0);
  const href = (m: FitModel) => `${conf.productBase}/${m.id}`;
  const groupLabel = conf.groups.find((g) => g.slug === group)?.label;

  return (
    <Box sx={{ ...textReset, bgcolor: "#F7FAF7", minHeight: "100vh", pb: { xs: 6, md: 10 } }}>
      {/* header */}
      <Box sx={{ background: "linear-gradient(120deg, #EEF9EA 0%, #FFFFFF 55%, #EEF5FF 100%)", borderBottom: `1px solid ${T.border}` }}>
        <Box sx={{ maxWidth: 1400, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 4, md: 5.5 } }}>
          <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, justifyContent: "space-between", alignItems: { md: "flex-end" }, gap: 3 }}>
            <Box>
              <Box component={Link} href={conf.typeHref} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 1.5, fontSize: "0.88rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                <ArrowBackIcon sx={{ fontSize: 17 }} /> {conf.typeLabel} overview
              </Box>
              <Box component="h1" sx={{ m: 0, fontSize: { xs: "2rem", md: "2.7rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: T.ink }}>{title}</Box>
              <Box component="p" sx={{ m: 0, mt: 1, maxWidth: 720, fontSize: "1rem", lineHeight: 1.6, color: T.body }}>{intro}</Box>
            </Box>
            <Box sx={{ alignSelf: { xs: "flex-start", md: "auto" } }}><BrandPill brands={[conf.brand]} /></Box>
          </Box>

          {conf.groups.length > 0 && (
            <Box component="nav" aria-label={`${conf.name} types`} sx={{ mt: 3, display: "flex", gap: 0.75, flexWrap: "wrap" }}>
              {[{ slug: "", label: `All ${conf.name.toLowerCase()}`, href: conf.listHref }, ...conf.groups].map((g) => {
                const on = g.slug === group;
                const n = counts[g.slug] ?? 0;
                return (
                  <Box key={g.href} component={Link} href={g.href} aria-current={on ? "page" : undefined}
                    sx={{ px: 1.6, py: 0.75, borderRadius: 999, fontSize: "0.85rem", fontWeight: on ? 800 : 600, textDecoration: "none", border: `1.5px solid ${on ? T.greenDark : T.border}`, bgcolor: on ? T.greenDark : "#fff", color: on ? "#fff" : T.ink, "&:hover": { borderColor: T.greenDark } }}>
                    {g.label}{n ? <Box component="span" sx={{ ml: 0.75, opacity: 0.75, fontWeight: 600 }}>{n}</Box> : null}
                  </Box>
                );
              })}
            </Box>
          )}
        </Box>
      </Box>

      <Box sx={{ maxWidth: 1400, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 3, md: 4 } }}>
        {/* filters */}
        <Box sx={{ p: { xs: 1.75, md: 2.25 }, borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${T.border}`, display: "flex", flexWrap: "wrap", gap: 1.25, alignItems: "center" }}>
          <Box sx={{ position: "relative", flex: { xs: "1 1 100%", md: "0 1 280px" } }}>
            <SearchRoundedIcon sx={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 19, color: T.muted }} />
            <Box component="input" type="search" value={q} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setQ(e.target.value); setShown(PAGE); }} placeholder="Search part number" aria-label="Search part number"
              sx={{ width: "100%", boxSizing: "border-box", pl: 4.5, pr: 1.5, py: 1.1, borderRadius: 999, border: `1px solid ${T.border}`, fontFamily: "inherit", fontSize: "0.9rem", color: T.ink, outline: "none", "&:focus": { borderColor: T.greenDark } }} />
          </Box>
          {facetKeys.map((f) => {
            const opts = options(f);
            const val = filters[f] ?? "";
            return (
              <Box key={f} component="label" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, flex: { xs: "1 1 45%", md: "0 0 auto" } }}>
                <Box component="span" sx={{ fontSize: "0.78rem", fontWeight: 700, color: T.muted, whiteSpace: "nowrap" }}>{f}</Box>
                <Box component="select" value={val} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => { setFilters((p) => ({ ...p, [f]: e.target.value })); setShown(PAGE); }}
                  sx={{ flex: 1, minWidth: 0, maxWidth: { md: 240 }, px: 1.25, py: 0.95, borderRadius: "12px", border: `1.5px solid ${val ? T.greenDark : T.border}`, bgcolor: val ? T.greenSoft : "#fff", fontFamily: "inherit", fontSize: "0.86rem", fontWeight: 600, color: T.ink, cursor: "pointer" }}>
                  <option value="">All</option>
                  {opts.map(([v, n]) => <option key={v} value={v} className="nocap">{v} ({n})</option>)}
                </Box>
              </Box>
            );
          })}
          {active > 0 && (
            <Box component="button" type="button" onClick={() => { setFilters({}); setQ(""); setShown(PAGE); }}
              sx={{ ml: { md: "auto" }, display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.5, py: 0.8, borderRadius: 999, border: `1px solid ${T.border}`, bgcolor: "#fff", fontFamily: "inherit", fontSize: "0.82rem", fontWeight: 700, color: T.body, cursor: "pointer" }}>
              <CloseRoundedIcon sx={{ fontSize: 16 }} /> Clear filters
            </Box>
          )}
        </Box>

        <Box sx={{ mt: 2, mb: 1.25, fontSize: "0.9rem", color: T.body }}>
          <b>{rows.length.toLocaleString("en-GB")}</b> of {list.length.toLocaleString("en-GB")} {groupLabel ? groupLabel.toLowerCase() : conf.name.toLowerCase()}
        </Box>

        {/* table */}
        <Box sx={{ borderRadius: "18px", border: `1px solid ${T.border}`, bgcolor: "#fff", overflowX: "auto" }}>
          <Box component="table" sx={{ width: "100%", minWidth: 720, borderCollapse: "collapse", "& th, & td": { textAlign: "left", px: 1.75, py: 1.1, borderTop: `1px solid ${T.border}`, fontSize: "0.88rem", verticalAlign: "middle" }, "& thead th": { borderTop: 0, bgcolor: T.surface, fontSize: "0.72rem", letterSpacing: "0.06em", textTransform: "uppercase !important", color: T.muted, fontWeight: 700, whiteSpace: "nowrap" }, "& tbody tr:hover": { bgcolor: "#FAFCFA" } }}>
            <thead>
              <tr>
                <th aria-label="Photo" />
                <th>Part number</th>
                {conf.facets.filter((f) => f !== "Units").map((f) => <th key={f}>{f}</th>)}
                {priced && <th>Price</th>}
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, shown).map((m) => (
                <tr key={m.id}>
                  <Box component="td" sx={{ width: 64 }}>
                    <Box sx={{ width: 48, height: 48, borderRadius: "10px", bgcolor: "#F2F5F8", display: "grid", placeItems: "center", overflow: "hidden" }}>
                      {m.img && <Box component="img" src={m.img} alt="" loading="lazy" sx={{ width: "85%", height: "85%", objectFit: "contain", mixBlendMode: "multiply" }} />}
                    </Box>
                  </Box>
                  <td>
                    <Box component={Link} href={href(m)} prefetch={false} sx={{ fontFamily: mono, fontWeight: 700, color: T.ink, textDecoration: "none", whiteSpace: "nowrap", "&:hover": { color: T.greenDark, textDecoration: "underline" } }}>{m.pn}</Box>
                  </td>
                  {conf.facets.filter((f) => f !== "Units").map((f) => <Box component="td" key={f} className={f === "Type" ? undefined : "nocap"} sx={{ color: f === "Type" ? T.ink : T.body, fontWeight: f === "Type" ? 600 : 400 }}>{m.facets[f] ?? "–"}</Box>)}
                  {priced && <Box component="td" sx={{ fontWeight: 700, color: T.ink, whiteSpace: "nowrap" }}>{m.price ? `£${m.price.toFixed(2)}` : "–"}</Box>}
                  <Box component="td" sx={{ textAlign: "right", whiteSpace: "nowrap" }}>
                    {m.price ? (
                      <Box component="button" type="button" onClick={() => { addItem(toCart(conf, m)); setAdded(m.id); setTimeout(() => setAdded(null), 1500); }}
                        sx={{ mr: 0.75, px: 1.5, py: 0.6, borderRadius: 999, border: 0, bgcolor: T.green, color: T.greenDeep, fontFamily: "inherit", fontSize: "0.8rem", fontWeight: 700, cursor: "pointer", "&:hover": { bgcolor: "#55C93E" } }}>
                        {added === m.id ? "Added" : "Add to cart"}
                      </Box>
                    ) : null}
                    <Box component="button" type="button" onClick={() => setRfq(m)}
                      sx={{ px: 1.5, py: 0.6, borderRadius: 999, border: `1px solid ${T.border}`, bgcolor: "#fff", color: T.ink, fontFamily: "inherit", fontSize: "0.8rem", fontWeight: 700, cursor: "pointer", "&:hover": { borderColor: T.greenDark, color: T.greenDark } }}>
                      Quote
                    </Box>
                  </Box>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><Box component="td" colSpan={conf.facets.length + 4} sx={{ textAlign: "center", py: "32px !important", color: T.body }}>No models match these filters.</Box></tr>
              )}
            </tbody>
          </Box>
        </Box>
        {rows.length > shown && (
          <Box sx={{ mt: 2, textAlign: "center" }}>
            <Box component="button" type="button" onClick={() => setShown((s) => s + 120)}
              sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 3, py: 1.2, borderRadius: 999, border: `1px solid ${T.border}`, bgcolor: "#fff", fontFamily: "inherit", fontSize: "0.9rem", fontWeight: 700, color: T.ink, cursor: "pointer", "&:hover": { borderColor: T.greenDark, color: T.greenDark } }}>
              Show more ({(rows.length - shown).toLocaleString("en-GB")} left) <ArrowForwardRoundedIcon sx={{ fontSize: 17, transform: "rotate(90deg)" }} />
            </Box>
          </Box>
        )}

        {/* every model of this view as a link, in the first HTML */}
        <PartNumberIndex links={list.map((m) => ({ href: href(m), label: m.pn }))} />
      </Box>

      {children}
      {rfq && <RFQModal open onClose={() => setRfq(null)} product={toRFQ(conf, rfq)} />}
    </Box>
  );
}
