'use client'

// Hiflux tube supports: model list in the HP model-list style, as a plain server-rendered
// table (12 parts). The type page is one level up. Each part number opens its own page under /high-pressure/tubing/products.
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { UI } from "@/src/theme/brand";
import { DataTable } from "@/src/components/ui";
import { TUBE_SUPPORTS_DATA as D } from "@/src/app/fittings-tubing/tubing/components/data";

const href = (id: string) => `/high-pressure/tubing/products/${id}`;
const ODS = Array.from(new Set(D.map((t) => t.outerDiameter)));

export default function TubeSupportsPage() {
  return (
    <Box sx={{ ...textReset, bgcolor: UI.surface, minHeight: "100vh", pb: { xs: 6, md: 10 } }}>
      <Box sx={{ background: `linear-gradient(120deg, ${UI.tintStrong} 0%, ${UI.white} 55%, #EEF5FF 100%)`, borderBottom: `1px solid ${T.border}` }}>
        <Box sx={{ maxWidth: 1536, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 4, md: 5.5 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 260px" }, gap: 3, alignItems: "center" }}>
          <Box>
            <Box component={Link} href="/high-pressure/tubing/tube-supports" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 1.5, fontSize: "0.88rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
              <ArrowBackIcon sx={{ fontSize: 17 }} /> Tube supports overview
            </Box>
            <Box component="h1" sx={{ m: 0, fontSize: { xs: "2rem", md: "2.7rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: T.ink }}>Hiflux tube support models</Box>
            <Box component="p" sx={{ m: 0, mt: 1, maxWidth: 720, fontSize: "1rem", lineHeight: 1.6, color: T.body }}>
              {D.length} Hiflux tube supports in STS 316, holding one, two or three high pressure tube lines of {ODS.join(", ")} OD. They secure tube runs in test rigs and high pressure installations. Open a part for its page, or request a quote from our UK team.
            </Box>
            <Box component="a" href="https://www.hiflux.uk.com/" target="_blank" rel="noopener" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mt: 1.75, fontSize: "0.85rem", color: T.greenDark, fontWeight: 600, textDecoration: "none" }}>
              Hiflux UK website <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} />
            </Box>
          </Box>
          <Box sx={{ display: { xs: "none", md: "grid" }, placeItems: "center", aspectRatio: "1 / 1", borderRadius: "24px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
            <Box component="img" src={D[0].imageUrl} alt="Hiflux tube support" sx={{ width: "75%", height: "75%", objectFit: "contain" }} />
          </Box>
        </Box>
      </Box>

      <Box sx={{ maxWidth: 1536, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 3, md: 4 } }}>
        <DataTable
          caption="Hiflux tube supports"
          minWidth={560}
          columns={[
            { key: "pn", label: "Part number", nowrap: true, nocap: true },
            { key: "type", label: "Type" },
            { key: "od", label: "For tube OD", nocap: true },
            { key: "mat", label: "Material" },
            { key: "go", label: "", align: "right" },
          ]}
          rows={D.map((t) => ({
            id: t.id,
            href: href(t.id),
            pn: <Box component="span" sx={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>{t.partNumber}</Box>,
            type: t.tubingType,
            od: t.outerDiameter,
            mat: t.material,
            go: <Link href={href(t.id)}>View</Link>,
          }))}
        />
      </Box>
    </Box>
  );
}
