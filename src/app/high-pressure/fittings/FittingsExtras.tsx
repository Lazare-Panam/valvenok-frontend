"use client";

// Hiflux accessories that go with cone & thread fittings, and the range table, on the High Pressure
// Fittings type page (page.tsx). Kept from the earlier section page (14 Dec SEO fix).
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { T } from "@/src/app/Landing/modern/tokens";
import { wrap, Kicker, H2, Lead } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { SpecTable } from "@/src/components/ui";
import { UI } from "@/src/theme/brand";

const EXTRAS = [
  { title: "Anti-vibration accessories", body: "Hiflux gland and collar assemblies with an anti-vibration design, at 1,379 and 4,137 bar (20,000 and 60,000 psi), for lines exposed to pump pulsation or machine vibration.", href: "/hydrogen-cryogenic/fittings/products?type=Fitting%20Accessory" },
  { title: "Manifold blocks", body: "Multi-port blocks that split one supply to several outlets, 1,034 to 4,137 bar (15,000 to 60,000 psi), with cone and thread (UNF), NPT female or PT female (= BSPT / Rc) ports.", href: "/hydrogen-cryogenic/fittings/manifold-blocks" },
  { title: "Tube caps", body: "Caps that seal off unused coned and threaded lines, at 1,034, 1,379 and 4,137 bar (15,000, 20,000 and 60,000 psi).", href: "/hydrogen-cryogenic/fittings/products?type=Tube%20Cap" },
  { title: "Blue Lube thread lubricant", body: "Oil-based thread lubricant for stainless steel high pressure threads, used to prevent galling and seizing when glands are tightened.", href: "/hydrogen-cryogenic/fittings/products?type=Thread%20Lubricant" },
];

export default function FittingsExtras({ specs }: { specs: [string, string][] }) {
  return (
    <Box component="section" aria-labelledby="h2-acc" sx={{ py: { xs: 6, md: 9 }, bgcolor: T.surface }}>
      <Box sx={wrap}>
        <Kicker>Hiflux extras</Kicker>
        <H2 id="h2-acc">Accessories, manifold blocks & thread lubricant</H2>
        <Lead>Listed with the Hiflux UK fittings: the parts that go with cone & thread fittings on a high pressure line.</Lead>
        <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: 2 }}>
          {EXTRAS.map((x) => (
            <Box key={x.title} component={Link} href={x.href} sx={{ display: "flex", flexDirection: "column", p: 2.5, borderRadius: `${UI.radius}px`, bgcolor: UI.white, border: `1px solid ${UI.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: UI.tintBorder, transform: "translateY(-3px)", boxShadow: T.shadowHover } }}>
              <Box sx={{ fontSize: "1rem", fontWeight: 800, color: T.ink, mb: 0.75 }}>{x.title}</Box>
              <Box component="p" sx={{ m: 0, flex: 1, fontSize: "0.88rem", lineHeight: 1.6, color: T.body }}>{x.body}</Box>
              <Box sx={{ mt: 1.5, display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: "0.85rem", fontWeight: 700, color: UI.action }}>View models <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} /></Box>
            </Box>
          ))}
        </Box>
        <Box component="h3" sx={{ mt: 5, mb: 1.5, fontSize: "1.2rem", fontWeight: 800, color: T.ink }}>Range at a glance</Box>
        <SpecTable caption="Range at a glance" rows={specs} />
      </Box>
    </Box>
  );
}
