// The one table design for the whole site (15 Dec 2026 site theme): model lists, spec tables, comparison
// tables, range tables. Server-safe (no hooks), so every row is in the server HTML.
// Same look as the MUI Table theme overrides in src/theme/ThemeRegistry.tsx.
import * as React from "react";
import Box from "@mui/material/Box";
import Link from "next/link";
import { UI } from "@/src/theme/brand";

export type Column = {
  key: string;
  label: React.ReactNode;
  align?: "left" | "right" | "center";
  /** CSS width, e.g. 160 or "30%" */
  width?: number | string;
  /** Keep on one line (part numbers, sizes) */
  nowrap?: boolean;
  /** Units, part numbers and codes keep their case (site capitalisation rule) */
  nocap?: boolean;
};

export type Row = Record<string, React.ReactNode> & {
  /** Optional link: the first column becomes a link to this URL */
  href?: string;
  /** Optional stable key */
  id?: string;
};

const wrapSx = {
  border: `1px solid ${UI.border}`,
  borderRadius: `${UI.radius}px`,
  bgcolor: UI.white,
  overflowX: "auto",
  WebkitOverflowScrolling: "touch",
} as const;

const tableSx = {
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: 0,
  fontSize: "0.875rem",
  "& th": {
    position: "sticky", top: 0, zIndex: 1,
    bgcolor: UI.tableHead, color: UI.ink, fontWeight: 700, fontSize: "0.8125rem",
    textAlign: "left", whiteSpace: "nowrap", px: 2, py: 1.5, borderBottom: `1px solid ${UI.border}`,
  },
  "& td": { px: 2, py: 1.4, color: UI.body, borderTop: `1px solid ${UI.divider}`, verticalAlign: "middle", lineHeight: 1.5 },
  "& tbody tr:first-of-type td": { borderTop: 0 },
  "& tbody tr:hover td": { bgcolor: UI.tint },
  "& td:first-of-type": { color: UI.ink, fontWeight: 600 },
  // :where() keeps this at zero extra specificity, so buttons placed in a cell keep their own colours.
  "& :where(td a)": { color: UI.action, fontWeight: 700, textDecoration: "none" },
  "& :where(td a):hover": { textDecoration: "underline" },
  "& .num": { fontVariantNumeric: "tabular-nums" },
  "& .nocap": { textTransform: "none" },
} as const;

/** Rows × columns table. Pass `caption` for screen readers; `maxHeight` makes the body scroll with a sticky header. */
export function DataTable({ columns, rows, caption, maxHeight, dense, minWidth, sx }: {
  columns: Column[]; rows: Row[]; caption?: string; maxHeight?: number; dense?: boolean; minWidth?: number; sx?: object;
}) {
  return (
    <Box sx={{ ...wrapSx, ...(maxHeight ? { maxHeight, overflowY: "auto" } : {}), ...sx }}>
      <Box component="table" sx={{ ...tableSx, minWidth: minWidth ?? Math.min(columns.length * 140, 960), ...(dense ? { "& td": { py: 1 }, "& th": { py: 1.1 } } : {}) }}>
        {caption && <Box component="caption" sx={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{caption}</Box>}
        <thead>
          <tr>
            {columns.map((c) => (
              <Box component="th" scope="col" key={c.key} sx={{ textAlign: c.align ?? "left", width: c.width }}>{c.label}</Box>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id ?? r.href ?? i}>
              {columns.map((c, k) => {
                const v = r[c.key];
                const cell = k === 0 && r.href ? <Link href={r.href}>{v}</Link> : v;
                return (
                  <Box component="td" key={c.key} className={[c.nocap ? "nocap" : "", c.align === "right" ? "num" : ""].join(" ").trim() || undefined}
                    sx={{ textAlign: c.align ?? "left", whiteSpace: c.nowrap ? "nowrap" : undefined }}>
                    {cell ?? "–"}
                  </Box>
                );
              })}
            </tr>
          ))}
        </tbody>
      </Box>
    </Box>
  );
}

/** Label → value table for product specs, in the same design. */
export function SpecTable({ rows, caption, columns = 1 }: { rows: [React.ReactNode, React.ReactNode][]; caption?: string; columns?: 1 | 2 }) {
  const half = Math.ceil(rows.length / 2);
  const parts = columns === 2 ? [rows.slice(0, half), rows.slice(half)] : [rows];
  return (
    <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: parts.length === 2 ? "1fr 1fr" : "1fr" }, alignItems: "start" }}>
      {parts.map((p, n) => (
        <Box key={n} sx={wrapSx}>
          <Box component="table" sx={{ ...tableSx, "& th": { ...tableSx["& th"], position: "static", width: "42%", bgcolor: UI.tableHead, borderBottom: 0, borderTop: `1px solid ${UI.divider}`, fontWeight: 600, color: UI.muted, whiteSpace: "normal" }, "& tbody tr:first-of-type th": { borderTop: 0 }, "& td": { ...tableSx["& td"], color: UI.ink, fontWeight: 600 } }}>
            {caption && n === 0 && <Box component="caption" sx={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{caption}</Box>}
            <tbody>
              {p.map(([k, v], i) => (
                <tr key={i}>
                  <th scope="row">{k}</th>
                  <td>{v ?? "–"}</td>
                </tr>
              ))}
            </tbody>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
