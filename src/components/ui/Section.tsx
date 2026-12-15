// One section band for every page (15 Dec 2026 site theme). Every section uses the same content width
// as the header (MUI Container "xl", 1536px, side padding 16/32px), so blocks line up down the page.
// Server-safe: no hooks, no "use client".
import * as React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { UI } from "@/src/theme/brand";

export type SectionBg = "white" | "surface" | "tint" | "dark";

const BG: Record<SectionBg, string> = { white: UI.white, surface: UI.surface, tint: UI.tint, dark: UI.dark };

/** The page content width, for blocks that aren't a full Section (hero inner, breadcrumbs, strips). */
export function PageContainer({ children, sx }: { children: React.ReactNode; sx?: object }) {
  return (
    <Container maxWidth={UI.containerMax} sx={{ px: UI.containerPx, ...sx }}>
      {children}
    </Container>
  );
}

/** Small label above a section title: green dot + text. */
export function Eyebrow({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 1, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: dark ? UI.accent : UI.action }}>
      <Box component="span" aria-hidden sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: UI.accent }} />
      {children}
    </Box>
  );
}

/** Section title block: eyebrow, h2, intro. Left-aligned by default; intro text keeps a readable line length. */
export function SectionHeading({ eyebrow, title, intro, align = "left", dark, id }: {
  eyebrow?: React.ReactNode; title: React.ReactNode; intro?: React.ReactNode; align?: "left" | "center"; dark?: boolean; id?: string;
}) {
  return (
    <Box sx={{ mb: { xs: 3.5, md: 5 }, textAlign: align, ...(align === "center" ? { mx: "auto" } : {}) }}>
      {eyebrow && <Box sx={{ mb: 1.25 }}><Eyebrow dark={dark}>{eyebrow}</Eyebrow></Box>}
      <Box component="h2" id={id} sx={{ m: 0, fontFamily: "var(--font-body), sans-serif", fontWeight: 800, fontSize: { xs: "1.65rem", md: "2.2rem" }, lineHeight: 1.15, letterSpacing: "-0.02em", color: dark ? UI.white : UI.ink, textTransform: "capitalize" }}>
        {title}
      </Box>
      {intro && (
        <Box component="p" sx={{ m: 0, mt: 1.5, maxWidth: 760, ...(align === "center" ? { mx: "auto" } : {}), fontSize: { xs: "1rem", md: "1.0625rem" }, lineHeight: 1.65, color: dark ? "rgba(255,255,255,0.78)" : UI.muted, textTransform: "capitalize" }}>
          {intro}
        </Box>
      )}
    </Box>
  );
}

/** A full-width band with the page content width inside. */
export function Section({ id, bg = "white", eyebrow, title, intro, align, children, py, sx, labelledBy }: {
  id?: string; bg?: SectionBg; eyebrow?: React.ReactNode; title?: React.ReactNode; intro?: React.ReactNode; align?: "left" | "center";
  children?: React.ReactNode; py?: object | number; sx?: object; labelledBy?: string;
}) {
  const headingId = id ? `h2-${id}` : undefined;
  return (
    <Box component="section" id={id} aria-labelledby={title ? headingId : labelledBy}
      sx={{ bgcolor: BG[bg], py: (py ?? UI.sectionPy) as number, scrollMarginTop: 160, color: bg === "dark" ? UI.white : undefined, ...sx }}>
      <PageContainer>
        {title && <SectionHeading eyebrow={eyebrow} title={title} intro={intro} align={align} dark={bg === "dark"} id={headingId} />}
        {children}
      </PageContainer>
    </Box>
  );
}
