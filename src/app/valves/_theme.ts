// Valves group styles on the site theme (15 Dec 2026): one content width (the header's), one button
// pair and one table look (the same as src/components/ui/DataTable). Interactive tables that keep their
// own JSX (filters, expandable rows) use tableWrapSx + tableSx so they look exactly like DataTable.
import { UI } from "@/src/theme/brand";

/** Section content width: the same as the header and every other section */
export const wrap = { width: "100%", maxWidth: 1536, mx: "auto", px: UI.containerPx, boxSizing: "border-box" } as const;

/** Buttons: primary = action green with white text; secondary = white with a grey border and ink text */
export const pillBtn = (primary: boolean) =>
  ({
    display: "inline-flex", alignItems: "center", gap: 1, px: 3, py: 1.4, borderRadius: 999, fontWeight: 700, fontSize: "0.95rem",
    textDecoration: "none", transition: "all .2s", "& svg": { transition: "transform .2s" }, "&:hover svg": { transform: "translateX(3px)" },
    ...(primary
      ? { bgcolor: UI.action, color: UI.white, "&:hover": { bgcolor: UI.actionHover } }
      : { bgcolor: UI.white, color: UI.ink, border: `1px solid ${UI.border}`, "&:hover": { borderColor: UI.action, color: UI.action } }),
  }) as const;

/** Small solid button inside table rows (Quote, View) */
export const rowBtn = {
  display: "inline-flex", alignItems: "center", gap: 0.5, cursor: "pointer", px: 1.6, py: 0.6, borderRadius: 999, border: 0,
  bgcolor: UI.action, color: UI.white, fontFamily: "inherit", fontSize: "0.8rem", fontWeight: 700, whiteSpace: "nowrap", textDecoration: "none",
  "&:hover": { bgcolor: UI.actionHover },
} as const;

/** Table box: same border, radius and scroll as DataTable */
export const tableWrapSx = {
  border: `1px solid ${UI.border}`, borderRadius: `${UI.radius}px`, bgcolor: UI.white, overflowX: "auto", WebkitOverflowScrolling: "touch",
} as const;

/** Table cells: same header row, padding, dividers and hover as DataTable */
export const tableSx = {
  width: "100%", borderCollapse: "separate", borderSpacing: 0, fontSize: "0.875rem",
  "& th": {
    bgcolor: UI.tableHead, color: UI.ink, fontWeight: 700, fontSize: "0.8125rem", textAlign: "left", whiteSpace: "nowrap",
    px: 2, py: 1.5, borderBottom: `1px solid ${UI.border}`, verticalAlign: "bottom",
  },
  "& td": { px: 2, py: 1.4, color: UI.body, borderTop: `1px solid ${UI.divider}`, borderBottom: 0, verticalAlign: "top", lineHeight: 1.5 },
  "& tbody tr:first-of-type td": { borderTop: 0 },
  "& tbody tr:hover td": { bgcolor: UI.tint },
  "& td:first-of-type": { color: UI.ink, fontWeight: 600 },
  "& td a": { color: UI.action, fontWeight: 700, textDecoration: "none" },
  "& .nocap": { textTransform: "none" },
} as const;
