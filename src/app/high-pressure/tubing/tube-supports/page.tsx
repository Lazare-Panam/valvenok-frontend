'use client'

// Hiflux tube supports: model list in the HP model-list style, as a plain server-rendered
// table (12 parts). Each part number opens its own page under /high-pressure/tubing/products.
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { TUBE_SUPPORTS_DATA as D } from "@/src/app/fittings-tubing/tubing/components/data";

const href = (id: string) => `/high-pressure/tubing/products/${id}`;
const ODS = Array.from(new Set(D.map((t) => t.outerDiameter)));

export default function TubeSupportsPage() {
  return (
    <Box sx={{ ...textReset, bgcolor: "#F7FAF7", minHeight: "100vh", pb: { xs: 6, md: 10 } }}>
      <Box sx={{ background: "linear-gradient(120deg, #EEF9EA 0%, #FFFFFF 55%, #EEF5FF 100%)", borderBottom: `1px solid ${T.border}` }}>
        <Box sx={{ maxWidth: 1400, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 4, md: 5.5 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 260px" }, gap: 3, alignItems: "center" }}>
          <Box>
            <Box component={Link} href="/high-pressure/tubing" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 1.5, fontSize: "0.88rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
              <ArrowBackIcon sx={{ fontSize: 17 }} /> High pressure tubing overview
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

      <Box sx={{ maxWidth: 1400, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 3, md: 4 } }}>
        <Box sx={{ borderRadius: "18px", border: `1px solid ${T.border}`, bgcolor: "#fff", overflowX: "auto" }}>
          <Box component="table" sx={{ width: "100%", minWidth: 560, borderCollapse: "collapse", "& th, & td": { textAlign: "left", px: 2.25, py: 1.4, borderTop: `1px solid ${T.border}`, fontSize: "0.92rem", color: T.ink }, "& thead th": { borderTop: 0, bgcolor: "#FAFCFA", fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase !important", color: T.muted, fontWeight: 700 } }}>
            <caption style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Hiflux tube supports</caption>
            <thead><tr><th scope="col">Part number</th><th scope="col">Type</th><th scope="col">For tube OD</th><th scope="col">Material</th><th scope="col" aria-label="Link" /></tr></thead>
            <tbody>
              {D.map((t) => (
                <tr key={t.id}>
                  <td><Box component={Link} href={href(t.id)} sx={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontWeight: 700, color: T.ink, textDecoration: "none", "&:hover": { color: T.greenDark } }}>{t.partNumber}</Box></td>
                  <td>{t.tubingType}</td>
                  <td>{t.outerDiameter}</td>
                  <td>{t.material}</td>
                  <td><Box component={Link} href={href(t.id)} sx={{ color: T.greenDark, fontWeight: 700, textDecoration: "none" }}>View</Box></td>
                </tr>
              ))}
            </tbody>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
