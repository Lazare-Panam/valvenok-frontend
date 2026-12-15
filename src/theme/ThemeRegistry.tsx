"use client";

import * as React from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { BRAND, UI } from "./brand";

// Readable text (15 Dec 2026): customers found the green-grey body text hard to read.
// Body copy uses Geist (already loaded in layout.tsx, as on the homepage) in neutral
// charcoal/slate; headings keep Barlow. Green stays for buttons, links, icons and badges.
const BODY_FONT = 'var(--font-geist-sans), "Segoe UI", Arial, sans-serif';
const HEADING_FONT = "var(--font-body), sans-serif";

const theme = createTheme({
  palette: {
    primary: {
      // Site theme (15 Dec 2026): buttons and links use the deep action green, so white button text
      // reads clearly; the bright logo green (UI.accent) is only for small highlights. Was main #61D649.
      main: UI.action,
      dark: UI.actionHover,
      light: UI.tintBorder,
      contrastText: "#fff",
    },
    background: {
      default: "#f7faf6",
    },
    text: {
      primary: BRAND.ink, // was #000000
      secondary: BRAND.muted, // was #4A5562 (green-grey)
    },
  },
  typography: {
    fontFamily: BODY_FONT,
    body1: { fontSize: "1rem", lineHeight: 1.65 },
    body2: { fontSize: "0.9375rem", lineHeight: 1.6 },
    h2: { fontFamily: HEADING_FONT },
    h3: { fontFamily: HEADING_FONT },
    h4: { fontFamily: HEADING_FONT },
    h5: { fontFamily: HEADING_FONT },
    h6: { fontFamily: HEADING_FONT },
    // MUI's default h1 is 6rem (96px) — far too large. Render <h1> at an
    // h3/h4-sized scale so page titles stay semantic <h1> without the bulk.
    h1: {
      fontSize: "1.9rem",
      "@media (min-width:600px)": { fontSize: "2.5rem" },
      fontWeight: 700,
      lineHeight: 1.2,
      fontFamily: HEADING_FONT,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: "smooth" },
      },
    },
    // Site convention (16 Nov 2026): every word of every text is capitalised,
    // headings and descriptions alike. Units/codes can opt out with className="nocap".
    MuiTypography: {
      styleOverrides: {
        root: {
          textTransform: "capitalize",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        label: {
          textTransform: "capitalize",
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          textTransform: "capitalize",
          borderRadius: 999,
          fontWeight: 700,
        },
        containedPrimary: {
          backgroundColor: UI.action,
          color: UI.white,
          "&:hover": { backgroundColor: UI.actionHover },
        },
        outlinedPrimary: {
          borderColor: UI.action,
          color: UI.action,
          "&:hover": { borderColor: UI.actionHover, backgroundColor: UI.tint },
        },
      },
    },
    // One table design site-wide (same look as src/components/ui/DataTable)
    MuiTableContainer: {
      styleOverrides: {
        root: { border: `1px solid ${UI.border}`, borderRadius: UI.radius, backgroundColor: UI.white, boxShadow: "none" },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          "& .MuiTableCell-head": {
            backgroundColor: UI.tableHead,
            color: UI.ink,
            fontWeight: 700,
            fontSize: "0.8125rem",
            whiteSpace: "nowrap",
            borderBottom: `1px solid ${UI.border}`,
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderBottom: `1px solid ${UI.divider}`, color: UI.body, fontSize: "0.875rem", padding: "12px 16px" },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: { "&.MuiTableRow-hover:hover": { backgroundColor: UI.tint } },
      },
    },
  },
});

export default function ThemeRegistry({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: false }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
