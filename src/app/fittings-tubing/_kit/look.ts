// Site theme (15 Dec 2026) for the Tubings & Fittings and Instrumentation kits: header-width wrapper,
// buttons and the green heading word, all from UI in src/theme/brand.ts.
import { UI } from "@/src/theme/brand";

/** Same content width as the header and every Section (Container "xl" = 1536px, side padding 16/32px). */
export const W = { maxWidth: 1536, mx: "auto", px: UI.containerPx, boxSizing: "border-box" } as const;

/** Pill buttons: primary = deep action green with white text; secondary = white with ink text. */
export const btn = (primary: boolean, small = false) =>
  ({
    display: "inline-flex",
    alignItems: "center",
    gap: 1,
    px: small ? 1.5 : 3,
    py: small ? 0.6 : 1.4,
    borderRadius: 999,
    fontFamily: "inherit",
    fontWeight: 700,
    fontSize: small ? "0.8rem" : "0.95rem",
    textDecoration: "none",
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all .2s",
    "& svg": { transition: "transform .2s" },
    "&:hover svg": { transform: "translateX(3px)" },
    ...(primary
      ? { border: 0, bgcolor: UI.action, color: UI.white, "&:hover": { bgcolor: UI.actionHover } }
      : { border: `1px solid ${UI.border}`, bgcolor: UI.white, color: UI.ink, "&:hover": { borderColor: UI.action, color: UI.action } }),
  }) as const;

/** The highlighted word in a heading: action green on white (never the bright green). */
export const accentWord = { color: UI.action } as const;

/** For tables DataTable can't draw (expandable rows): the same frame and cell look as
 *  src/components/ui/DataTable.tsx. Spread `tableFrame` on the scroll wrapper and `tableLook` on <table>. */
export const tableFrame = { border: `1px solid ${UI.border}`, borderRadius: `${UI.radius}px`, bgcolor: UI.white, overflowX: "auto" } as const;
export const tableLook = {
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: 0,
  fontSize: "0.875rem",
  "& th": { bgcolor: UI.tableHead, color: UI.ink, fontWeight: 700, fontSize: "0.8125rem", textAlign: "left", whiteSpace: "nowrap", px: 2, py: 1.5, borderBottom: `1px solid ${UI.border}`, letterSpacing: 0, textTransform: "capitalize" },
  "& td": { px: 2, py: 1.4, color: UI.body, borderTop: `1px solid ${UI.divider}`, borderBottom: 0, verticalAlign: "middle", lineHeight: 1.5 },
  "& tbody tr:first-of-type td": { borderTop: 0 },
} as const;
