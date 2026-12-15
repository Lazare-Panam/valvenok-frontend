// Shared layout + button styles for the light pages (hubs, brands, company, policy) — site theme 15 Dec 2026.
// Use these instead of the HydrogenHub copies: `wrap` is the header's content width so every section lines up,
// and `pillBtn` is the action-green button with white text (secondary: white, border, dark text).
import { UI } from "@/src/theme/brand";

/** Section content width = header width (MUI Container "xl": 1536px incl. 16/32px side padding). */
export const wrap = { maxWidth: 1536, mx: "auto", px: UI.containerPx, boxSizing: "border-box" } as const;

export const pillBtn = (primary: boolean) =>
  ({
    display: "inline-flex", alignItems: "center", gap: 1, px: 3, py: 1.4, borderRadius: 999, fontWeight: 700, fontSize: "0.95rem",
    textDecoration: "none", transition: "all .2s", "& svg": { transition: "transform .2s" }, "&:hover svg": { transform: "translateX(3px)" },
    ...(primary
      ? { bgcolor: UI.action, color: UI.white, "&:hover": { bgcolor: UI.actionHover } }
      : { bgcolor: UI.white, color: UI.ink, border: `1px solid ${UI.border}`, "&:hover": { borderColor: UI.action, color: UI.action } }),
  }) as const;
