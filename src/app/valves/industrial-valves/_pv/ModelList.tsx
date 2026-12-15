"use client";

// Model list for a valve range: every model is in the server HTML (no paging),
// chip filters per facet, and each row links to its own product page.

import { useMemo, useState } from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { KeepUnits } from "@/src/app/Common/KeepUnits";
import type { VProduct } from "./types";

export type ModelListProps = {
  title: string;
  intro: string;
  back: { href: string; label: string };
  items: VProduct[];
  /** Spec labels shown as columns after the model name */
  columns: string[];
  /** Facet keys (from item.facets) offered as filters */
  facets: string[];
  links?: { label: string; href: string; external?: boolean }[];
};

const chip = (on: boolean) => ({
  cursor: "pointer", fontFamily: "inherit", px: 1.4, py: 0.6, borderRadius: 999, fontSize: "0.84rem", fontWeight: on ? 800 : 600,
  border: `1.5px solid ${on ? T.greenDark : T.border}`, bgcolor: on ? T.greenSoft : "#fff", color: on ? T.greenDeep : T.ink, transition: "all .15s", "&:hover": { borderColor: T.greenDark },
});

export default function ModelList({ title, intro, back, items, columns, facets, links = [] }: ModelListProps) {
  const visible = items.filter((x) => !x.hidden);
  const [sel, setSel] = useState<Record<string, string | null>>({});
  const options = useMemo(
    () => facets.map((f) => ({ key: f, values: Array.from(new Set(visible.map((x) => x.facets?.[f]).filter(Boolean))) as string[] })).filter((f) => f.values.length > 1),
    [facets, visible],
  );
  const rows = visible.filter((x) => Object.entries(sel).every(([k, v]) => !v || x.facets?.[k] === v));
  const spec = (x: VProduct, label: string) => x.specs.find(([k]) => k === label)?.[1] ?? "–";

  return (
    <Box sx={{ ...textReset, bgcolor: "#fff", color: T.ink }}>
      <Box component="section" sx={{ background: "linear-gradient(180deg, #F6FAF5 0%, #FFFFFF 100%)", pt: { xs: 3, md: 5 }, pb: 3 }}>
        <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
          <Box component={Link} href={back.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2, fontSize: "0.88rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            <ArrowBackRoundedIcon sx={{ fontSize: 17 }} /> {back.label}
          </Box>
          <Box component="h1" sx={{ m: 0, fontSize: { xs: "2rem", md: "2.7rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: T.ink }}>{title}</Box>
          <Box component="p" sx={{ m: 0, mt: 1, maxWidth: 760, fontSize: "1rem", lineHeight: 1.6, color: T.body }}>{intro}</Box>
          {links.length > 0 && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mt: 1.5 }}>
              {links.map((l) => (
                <Box key={l.href} component={l.external ? "a" : Link} href={l.href} {...(l.external ? { target: "_blank", rel: "noopener" } : {})} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: "0.88rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                  {l.label} {l.external ? <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} /> : <ArrowForwardRoundedIcon sx={{ fontSize: 15 }} />}
                </Box>
              ))}
            </Box>
          )}
          {options.length > 0 && (
            <Box sx={{ mt: 3, display: "grid", gap: 1.5 }}>
              {options.map((f) => (
                <Box key={f.key} sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 0.75 }}>
                  <Box component="span" sx={{ minWidth: 90, fontSize: "0.8rem", fontWeight: 700, color: T.muted }}>{f.key}</Box>
                  <Box component="button" type="button" aria-pressed={!sel[f.key]} onClick={() => setSel((s) => ({ ...s, [f.key]: null }))} sx={chip(!sel[f.key])}>All</Box>
                  {f.values.map((v) => (
                    <Box key={v} component="button" type="button" aria-pressed={sel[f.key] === v} onClick={() => setSel((s) => ({ ...s, [f.key]: s[f.key] === v ? null : v }))} sx={chip(sel[f.key] === v)}>{v}</Box>
                  ))}
                </Box>
              ))}
            </Box>
          )}
        </Box>
      </Box>

      <Box component="section" sx={{ pb: { xs: 6, md: 9 } }}>
        <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
          <Box sx={{ fontSize: "0.85rem", fontWeight: 700, color: T.muted, mb: 1.25 }}>{rows.length} of {visible.length} models</Box>
          <Box sx={{ overflowX: "auto", borderRadius: "18px", border: `1px solid ${T.border}` }}>
            <Box component="table" sx={{ width: "100%", minWidth: 760, borderCollapse: "collapse", fontSize: "0.9rem", "& th": { textAlign: "left", px: 2, py: 1.4, bgcolor: T.surface, fontWeight: 800, color: T.ink, borderBottom: `1px solid ${T.border}`, whiteSpace: "nowrap" }, "& td": { px: 2, py: 1.25, color: T.body, borderBottom: `1px solid ${T.border}`, verticalAlign: "middle" }, "& tbody tr:last-of-type td": { borderBottom: 0 }, "& tbody tr:hover": { bgcolor: "#FAFCFA" } }}>
              <thead>
                <tr><th>Model</th>{columns.map((c) => <th key={c}>{c}</th>)}<th aria-label="Open" /></tr>
              </thead>
              <tbody>
                {rows.map((x) => (
                  <tr key={x.id}>
                    <td>
                      <Box component={Link} href={x.href} sx={{ display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", color: T.ink }}>
                        <Box sx={{ width: 56, height: 56, flexShrink: 0, borderRadius: "12px", bgcolor: "#F2F5F8", display: "grid", placeItems: "center", overflow: "hidden" }}>
                          <Box component="img" src={x.image} alt={x.name} loading="lazy" sx={{ width: "82%", height: "82%", objectFit: "contain", mixBlendMode: "multiply" }} />
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Box sx={{ fontWeight: 800, lineHeight: 1.3 }}>{x.name}</Box>
                          <Box sx={{ fontSize: "0.78rem", color: T.muted }}>{x.code ?? x.brand}</Box>
                        </Box>
                      </Box>
                    </td>
                    {columns.map((c) => <td key={c}><KeepUnits text={spec(x, c)} /></td>)}
                    <td>
                      <Box component={Link} href={x.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.6, py: 0.75, borderRadius: 999, bgcolor: T.green, color: T.greenDeep, fontSize: "0.8rem", fontWeight: 700, whiteSpace: "nowrap", textDecoration: "none", "&:hover": { bgcolor: "#55C93E" } }}>
                        Specs & quote <ArrowForwardRoundedIcon sx={{ fontSize: 15 }} />
                      </Box>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
