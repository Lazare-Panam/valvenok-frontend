"use client";

// The 13 Hiflux safety valve, rupture disc and safety head models, one table per type.
// Rendered in full on the server (no URL-reading filters), so every model and the
// link to its product page are in the page HTML for crawlers and AI tools. The
// overview page (..) is the selection guide; this page is the model list.

import Link from "next/link";
import { Box } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { wrap, Kicker, H2, Lead, pillBtn } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { RAW, barRange, psiRange, imgOf, KC_NOTE, BURST_NOTE, CONNECTION, SAFETY_OVERVIEW, SAFETY_PRODUCTS, HIFLUX_CATALOG, type Raw } from "../items";

export const TYPES: { type: Raw["type"]; id: string; title: string; text: string; note?: string }[] = [
  { type: "Relief valve", id: "relief-valves", title: "Relief valves", text: "Spring-loaded, reclosing relief valves for water and liquid service: proportional, field adjustable and factory set." },
  { type: "Gas relief valve", id: "gas-relief-valves", title: "Gas relief valves", text: "Proportional relief valves for gas service.", note: KC_NOTE },
  { type: "Rupture disc", id: "rupture-discs", title: "Rupture discs", text: "Non-reclosing bursting discs in three pressure classes, for liquid and gas.", note: `Each class is rated up to the pressure shown. ${BURST_NOTE}` },
  { type: "Safety head", id: "safety-heads", title: "Safety heads", text: "Hold the rupture disc in the line. Choose the head for the disc's pressure class." },
];

const cellSx = {
  width: "100%", minWidth: 640, borderCollapse: "collapse", fontSize: "0.92rem",
  "& th, & td": { textAlign: "left", px: 2, py: 1.4, borderBottom: `1px solid ${T.border}`, verticalAlign: "middle" },
  "& thead th": { bgcolor: T.surface, color: T.ink, fontWeight: 800, fontSize: "0.82rem" },
  "& tbody tr:last-of-type td": { borderBottom: 0 },
  "& td": { color: T.body },
} as const;

function TypeTable({ t }: { t: (typeof TYPES)[number] }) {
  const rows = RAW.filter((r) => r.type === t.type);
  return (
    <Box component="section" id={t.id} aria-labelledby={`h2-${t.id}`} sx={{ scrollMarginTop: 190, mb: { xs: 5, md: 7 } }}>
      <H2 id={`h2-${t.id}`}>{t.title}</H2>
      <Box component="p" sx={{ m: 0, mt: 1, mb: t.note ? 1 : 2, color: T.body, lineHeight: 1.65, maxWidth: 760 }}>{t.text}</Box>
      {t.note && (
        <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start", mb: 2, p: 1.5, borderRadius: "12px", bgcolor: T.surface, border: `1px solid ${T.border}`, maxWidth: 760 }}>
          <InfoOutlinedIcon sx={{ fontSize: 19, color: T.greenDark, mt: "2px" }} />
          <Box component="p" sx={{ m: 0, fontSize: "0.88rem", color: T.body, lineHeight: 1.6 }}>{t.note}</Box>
        </Box>
      )}
      <Box sx={{ overflowX: "auto", borderRadius: "16px", border: `1px solid ${T.border}`, bgcolor: "#fff" }}>
        <Box component="table" sx={cellSx}>
          <thead>
            <tr>
              <th scope="col">Model</th>
              <th scope="col">{t.type === "Rupture disc" ? "Rated up to (bar)" : "Pressure (bar)"}</th>
              <th scope="col">Pressure (psi)</th>
              <th scope="col">Service</th>
              <th scope="col">Connection</th>
              <th scope="col" aria-label="Product page" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const href = `${SAFETY_PRODUCTS}/${r.slug}`;
              return (
                <tr key={r.slug}>
                  <td>
                    <Box component={Link} href={href} sx={{ display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", color: T.ink, fontWeight: 700 }}>
                      <Box component="img" src={imgOf(r)} alt={`Hiflux ${r.name.toLowerCase()}`} width={44} height={44} loading="lazy" sx={{ objectFit: "contain", mixBlendMode: "multiply", flexShrink: 0 }} />
                      Hiflux {r.name}
                    </Box>
                  </td>
                  <td className="nocap"><Box component="span" sx={{ fontWeight: 700, color: T.ink }}>{barRange(r)}</Box></td>
                  <td className="nocap">{psiRange(r)}</td>
                  <td>{r.service}</td>
                  <td>{CONNECTION}</td>
                  <td>
                    <Box component={Link} href={href} aria-label={`Hiflux ${r.name}, ${barRange(r)}: specifications`} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, color: T.greenDark, fontWeight: 700, fontSize: "0.85rem", textDecoration: "none", whiteSpace: "nowrap" }}>
                      Specs <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
                    </Box>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Box>
      </Box>
    </Box>
  );
}

export default function SafetyModelsView() {
  return (
    <Box sx={{ ...textReset, bgcolor: "#fff", pb: { xs: 6, md: 10 } }}>
      <Box component="section" sx={{ bgcolor: T.surface, borderBottom: `1px solid ${T.border}`, pt: { xs: 4, md: 7 }, pb: { xs: 4, md: 6 }, mb: { xs: 4, md: 6 } }}>
        <Box sx={wrap}>
          <Box component={Link} href={SAFETY_OVERVIEW} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2, color: T.greenDark, fontWeight: 700, fontSize: "0.88rem", textDecoration: "none" }}>
            <ArrowBackRoundedIcon sx={{ fontSize: 18 }} /> How to choose: selection guide
          </Box>
          <Kicker>Model list</Kicker>
          <Box component="h1" sx={{ m: 0, mb: 2, fontSize: { xs: "1.9rem", md: "2.7rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: T.ink }}>
            Hiflux High Pressure Relief Valve and Rupture Disc Models
          </Box>
          <Lead>
            All {RAW.length} Hiflux relief valves, gas relief valves, rupture discs and safety heads we supply, rated from 69 to 4,137 bar (1,000 to 60,000 psi), with cone and thread (UNF) connections. Open a model for its full specifications, or send us your set or burst pressure for a quote.
          </Lead>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 3 }}>
            {TYPES.map((t) => (
              <Box key={t.id} component="a" href={`#${t.id}`} sx={{ px: 1.5, py: 0.6, borderRadius: 999, bgcolor: "#fff", border: `1px solid ${T.border}`, color: T.ink, fontSize: "0.85rem", fontWeight: 700, textDecoration: "none", "&:hover": { borderColor: "#BFE5B3" } }}>
                {t.title} ({RAW.filter((r) => r.type === t.type).length})
              </Box>
            ))}
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 3 }}>
            <Box component={Link} href="/contact" sx={{ ...pillBtn(true), gap: 0.5 }}>Request a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
            <Box component="a" href={HIFLUX_CATALOG} target="_blank" rel="noopener" sx={{ ...pillBtn(false), gap: 0.5 }}>Hiflux catalogue (PDF) <ArrowOutwardRoundedIcon sx={{ fontSize: 16 }} /></Box>
          </Box>
        </Box>
      </Box>
      <Box sx={wrap}>
        {TYPES.map((t) => <TypeTable key={t.id} t={t} />)}
        <Box sx={{ p: { xs: 3, md: 4 }, borderRadius: "22px", bgcolor: T.surface, border: `1px solid ${T.border}`, display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2, alignItems: { md: "center" }, justifyContent: "space-between" }}>
          <Box>
            <Box component="h2" sx={{ m: 0, mb: 0.75, fontSize: "1.35rem", fontWeight: 800, color: T.ink }}>Not Sure Which Device You Need?</Box>
            <Box component="p" sx={{ m: 0, color: T.body, lineHeight: 1.65, maxWidth: 640 }}>
              Our selection guide covers relief valve vs rupture disc, liquid vs gas service, setting the pressure and the design code questions to settle before you order.
            </Box>
          </Box>
          <Box component={Link} href={SAFETY_OVERVIEW} sx={{ ...pillBtn(false), gap: 0.5, flexShrink: 0 }}>Read the selection guide <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
        </Box>
      </Box>
    </Box>
  );
}
