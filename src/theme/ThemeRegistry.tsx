"use client";

import * as React from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { BRAND } from "./brand";

// Readable text (15 Dec 2026): customers found the green-grey body text hard to read.
// Body copy uses Geist (already loaded in layout.tsx, as on the homepage) in neutral
// charcoal/slate; headings keep Barlow. Green stays for buttons, links, icons and badges.
const BODY_FONT = 'var(--font-geist-sans), "Segoe UI", Arial, sans-serif';
const HEADING_FONT = "var(--font-body), sans-serif";

const theme = createTheme({
  palette: {
    primary: {
      main: "#61D649",
      // Deep green (6:1 on white) so green labels/links and button hovers read clearly. Was #4a9a3a.
      dark: "#256F18",
      light: "#c8e8c0",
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
      styleOverrides: {
        root: {
          textTransform: "capitalize",
        },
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
