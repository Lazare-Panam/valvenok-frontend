import { Box } from "@mui/material";
import type { ReactNode } from "react";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { BRAND } from "@/src/theme/brand";

/** Light page shell shared by the shop pages (cart, checkout, track order, quick-order
 *  part pages): soft background, a white-to-mint hero band with an eyebrow pill, the H1,
 *  a short intro and optional content on the right, then the page body in a centred column.
 *  Same look as the Quick Order hero (15 Dec 2026 redesign). */
export default function ShopHero({
  eyebrow,
  title,
  intro,
  aside,
  maxWidth = 1536, // header width (site theme, 15 Dec 2026)
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  maxWidth?: number;
  children: ReactNode;
}) {
  return (
    <Box sx={{ ...textReset, bgcolor: T.surface, minHeight: "100vh", pb: { xs: 8, md: 10 } }}>
      <Box sx={{ borderBottom: `1px solid ${T.border}`, background: `linear-gradient(180deg, ${BRAND.white} 0%, ${T.greenSoft} 100%)` }}>
        <Box
          sx={{
            maxWidth,
            boxSizing: "border-box",
            mx: "auto",
            px: { xs: 2, md: 4 },
            py: { xs: 3, md: 5 },
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { md: "flex-end" },
            gap: 3,
          }}
        >
          <Box sx={{ maxWidth: 720 }}>
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 1.25, py: 0.5, borderRadius: 999, bgcolor: T.greenSoft, border: `1px solid ${T.border}`, color: T.greenDark, fontSize: "0.78rem", fontWeight: 700 }}>
              <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: T.green }} />
              {eyebrow}
            </Box>
            <Box component="h1" sx={{ m: 0, mt: 1.5, fontSize: { xs: "1.9rem", md: "2.6rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: T.ink }}>
              {title}
            </Box>
            {intro && (
              <Box component="p" sx={{ m: 0, mt: 1, fontSize: "1rem", lineHeight: 1.65, color: T.body }}>
                {intro}
              </Box>
            )}
          </Box>
          {aside}
        </Box>
      </Box>
      <Box sx={{ maxWidth, boxSizing: "border-box", mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 3, md: 4 } }}>{children}</Box>
    </Box>
  );
}

/** White rounded card used for tables and panels on the shop pages. */
export const shopCard = {
  bgcolor: BRAND.white,
  border: `1px solid ${T.border}`,
  borderRadius: T.radius,
  boxShadow: T.shadow,
  overflow: "hidden",
} as const;

/** Pill button styling (light site style). */
export const pillBtn = {
  borderRadius: 999,
  fontWeight: 700,
  boxShadow: "none",
  px: 3,
  py: 1.25,
  "&:hover": { boxShadow: "none" },
} as const;
