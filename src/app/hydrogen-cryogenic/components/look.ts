// Site theme (15 Dec 2026) for the Hydrogen & High Pressure pages: the same width, table look and buttons as
// the shared blocks in src/components/ui (Section, DataTable, FaqSection). Use these in interactive (client)
// tables and page parts that can't be a plain DataTable.
import { UI } from "@/src/theme/brand";

/** Content width = the header's (MUI Container "xl": 1536px, side padding 16/32px). */
export const wrap = { maxWidth: 1536, mx: "auto", px: { xs: 2, md: 4 } } as const;

/** Green words in headings: the deep action green (was a bright gradient). */
export const actionText = { color: UI.action } as const;

/** Outer box of a table: same as DataTable. */
export const tableWrap = {
  border: `1px solid ${UI.border}`,
  borderRadius: `${UI.radius}px`,
  bgcolor: UI.white,
  overflowX: "auto",
} as const;

/** <table> look: same as DataTable (light header row, ink header text, divider lines, tint on hover). */
export const tableLook = {
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: 0,
  fontSize: "0.875rem",
  "& th": {
    bgcolor: UI.tableHead, color: UI.ink, fontWeight: 700, fontSize: "0.8125rem", letterSpacing: 0,
    textAlign: "left", whiteSpace: "nowrap", px: 2, py: 1.5, borderBottom: `1px solid ${UI.border}`,
  },
  "& td": { px: 2, py: 1.4, color: UI.body, borderTop: `1px solid ${UI.divider}`, verticalAlign: "middle", lineHeight: 1.5 },
  "& tbody tr:first-of-type td": { borderTop: 0 },
  "& tbody tr:hover td": { bgcolor: UI.tint },
  "& td a": { color: UI.action, fontWeight: 700, textDecoration: "none", "&:hover": { textDecoration: "underline" } },
} as const;

/** Small solid button (Quote, Add): deep green, white text. */
export const smallBtn = {
  cursor: "pointer", fontFamily: "inherit", display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.6, py: 0.75, borderRadius: 999,
  border: 0, bgcolor: UI.action, color: UI.white, fontSize: "0.8rem", fontWeight: 700, whiteSpace: "nowrap", textDecoration: "none",
  transition: "background-color .15s", "&:hover": { bgcolor: UI.actionHover },
} as const;

/** Small outline button: white, border, ink text. */
export const smallGhostBtn = {
  ...smallBtn, bgcolor: UI.white, color: UI.ink, border: `1px solid ${UI.border}`,
  "&:hover": { borderColor: UI.action, color: UI.action, bgcolor: UI.white },
} as const;
