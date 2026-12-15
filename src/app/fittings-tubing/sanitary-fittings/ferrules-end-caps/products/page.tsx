"use client";

import { Suspense, useState } from "react";
import PartNumberIndex from "@/src/app/Common/PartNumberIndex"
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Box } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { textReset } from "@/src/app/Landing/modern/tokens";
import { UI } from "@/src/theme/brand";
import { W } from "@/src/app/fittings-tubing/_kit/look";
import { SAN_BRAND, SAN_BRAND_LOGO } from "../../data";
import { ENDS, ENDS_BASE, END_SIZES, TUBE_ODS, kindFromSlug } from "../ends";
import EndTable, { type EndFilters } from "./EndTable";

// Server-rendered header: outside the Suspense boundary so the H1 and intro are in the HTML
function Header() {
  return (
      <Box sx={{ background: `linear-gradient(120deg, ${UI.tintStrong} 0%, ${UI.white} 55%, ${UI.white} 100%)`, borderBottom: `1px solid ${UI.border}` }}>
        <Box sx={{ ...W, py: { xs: 4, md: 5.5 }, display: "flex", flexDirection: { xs: "column", md: "row" }, justifyContent: "space-between", alignItems: { md: "flex-end" }, gap: 3 }}>
          <Box>
            <Box component={Link} href={ENDS_BASE} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 1.5, fontSize: "0.88rem", fontWeight: 700, color: UI.action, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
              <ArrowBackIcon sx={{ fontSize: 17 }} /> Ferrules &amp; end caps overview
            </Box>
            <Box component="h1" sx={{ m: 0, fontSize: { xs: "2rem", md: "2.7rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: UI.ink }}>
              Ferrule and end cap models
            </Box>
            <Box component="p" sx={{ m: 0, mt: 1, maxWidth: 640, fontSize: "1rem", lineHeight: 1.6, color: UI.body }}>
              {ENDS.length} parts from {SAN_BRAND}: ferrules, blind covers and sight glass end caps, DN 6 to DN 300. Filter by product, clamp size or tube, then open a model for its full specification or a quote.
            </Box>
          </Box>
          <Box sx={{ alignSelf: { xs: "flex-start", md: "auto" }, display: "inline-flex", alignItems: "center", px: 2, py: 1.1, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${UI.border}` }}>
            <Box component="img" src={SAN_BRAND_LOGO} alt={SAN_BRAND} sx={{ height: 20, width: "auto", mixBlendMode: "multiply" }} />
          </Box>
        </Box>
      </Box>
  );
}

// Only the table reads the URL filters, so only it waits for the search params
function EndProducts({ sp }: { sp: URLSearchParams }) {
  // ?type=ferrule|blind|sight, ?size=50.5 (clamp A) and ?tube=38.1 open the table already filtered
  const fromUrl = (): EndFilters => {
    const k = kindFromSlug(sp.get("type"));
    const a = sp.get("size");
    const size = a ? END_SIZES.find((s) => s.endsWith(` ${a} mm`) || s === `${a} mm`) : undefined;
    const tube = sp.get("tube");
    return { kinds: k ? [k] : [], sizes: size ? [size] : [], tubes: tube && TUBE_ODS.includes(tube) ? [tube] : [] };
  };
  const [filters, setFilters] = useState<EndFilters>(fromUrl);

  return (
    <Box sx={{ ...W, pt: { xs: 3, md: 4 } }}>
      <EndTable filters={filters} setFilters={setFilters} />
    </Box>
  );
}

// Re-mounts when the link's filters change, so they're read once on first render
function WithParams() {
  const sp = useSearchParams();
  return <EndProducts key={sp.toString()} sp={new URLSearchParams(sp.toString())} />;
}

export default function EndProductsPage() {
  return (
    <Box sx={{ ...textReset, bgcolor: UI.surface, minHeight: "100vh", pb: { xs: 6, md: 10 } }}>
      <Header />
      <Suspense fallback={<Box sx={{ minHeight: 480 }} />}>
        <WithParams />
      </Suspense>
      {/* Outside Suspense: the list reads the URL, so it is browser-only on a pre-built page; this keeps every model link in the HTML */}
      <Box sx={{ ...W }}>
        <PartNumberIndex links={ENDS.map(e => ({ href: `${ENDS_BASE}/products/${e.id}`, label: e.partNumber }))} />
      </Box>
    </Box>
  );
}
