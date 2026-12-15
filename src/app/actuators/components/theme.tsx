// Actuator pages' layout helpers on the site theme (15 Dec 2026): sections at the header width (same as
// PageContainer in src/components/ui), green used as the action colour, bright green only as a dot.
// Replaces the imports from hydrogen-cryogenic/components/HydrogenHub (1240px width) for the actuator pages.
import * as React from "react";
import Box from "@mui/material/Box";
import { UI } from "@/src/theme/brand";

/** Section content width = header width (MUI Container "xl" 1536px incl. 16/32px side padding). */
export const wrap = { maxWidth: 1536, mx: "auto", px: { xs: 2, md: 4 } } as const;

export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <Box component="p" sx={{ m: 0, mb: 1.25, display: "inline-flex", alignItems: "center", gap: 1, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase !important", color: UI.action }}>
      <Box component="span" sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: UI.accent }} />
      {children}
    </Box>
  );
}

export function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <Box component="h2" id={id} sx={{ m: 0, mb: 1.5, fontSize: { xs: "1.75rem", md: "2.4rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, color: UI.ink }}>
      {children}
    </Box>
  );
}

export function Lead({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return (
    <Box component="p" sx={{ m: 0, maxWidth: 760, mx: center ? "auto" : 0, fontSize: { xs: "1rem", md: "1.08rem" }, lineHeight: 1.7, color: UI.body }}>
      {children}
    </Box>
  );
}

/** Primary: deep action green, white text. Secondary: white, grey border, ink text. */
export const pillBtn = (primary: boolean) =>
  ({
    display: "inline-flex",
    alignItems: "center",
    gap: 1,
    px: 3,
    py: 1.4,
    borderRadius: 999,
    fontWeight: 700,
    fontSize: "0.95rem",
    textDecoration: "none",
    transition: "all .2s",
    "& svg": { transition: "transform .2s" },
    "&:hover svg": { transform: "translateX(3px)" },
    ...(primary
      ? { bgcolor: UI.action, color: UI.white, "&:hover": { bgcolor: UI.actionHover } }
      : { bgcolor: UI.white, color: UI.ink, border: `1px solid ${UI.border}`, "&:hover": { borderColor: UI.action, color: UI.action } }),
  }) as const;

/** Headline words that used to be a bright gradient: solid action green. */
export const accentWords = { color: UI.action } as const;

/** The site table look (same values as src/components/ui/DataTable) for interactive tables that can't
 *  use DataTable itself (expandable rows, client filters). Spread on the <table>; wrap it in tableWrap. */
export const tableWrap = {
  border: `1px solid ${UI.border}`,
  borderRadius: `${UI.radius}px`,
  bgcolor: UI.white,
  overflowX: "auto",
} as const;

export const tableLook = {
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: 0,
  fontSize: "0.875rem",
  "& th": {
    bgcolor: UI.tableHead, color: UI.ink, fontWeight: 700, fontSize: "0.8125rem", textTransform: "capitalize",
    textAlign: "left", whiteSpace: "nowrap", px: 2, py: 1.5, borderBottom: `1px solid ${UI.border}`,
  },
  "& td": { px: 2, py: 1.4, color: UI.body, borderTop: `1px solid ${UI.divider}`, lineHeight: 1.5 },
  "& tbody tr:first-of-type td": { borderTop: 0 },
  "& tbody tr:hover td": { bgcolor: UI.tint },
  "& td:first-of-type": { color: UI.ink, fontWeight: 600 },
} as const;
