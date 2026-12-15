"use client";

// ITL or IQL: Susin I-Tork's own comparison table from the ITL catalogue (p.7).

import Link from "next/link";
import { Box } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { T } from "@/src/app/Landing/modern/tokens";
import { wrap, Kicker, H2, Lead, tableWrap, tableLook } from "@/src/app/actuators/components/theme";
import { UI } from "@/src/theme/brand";
import { ITL_IQL } from "./itlData";

export default function ItlVsIql() {
  return (
    <Box component="section" aria-labelledby="h2-vs" sx={{ pb: { xs: 7, md: 10 } }}>
      <Box sx={wrap}>
        <Box sx={{ mb: 3 }}>
          <Kicker>ITL or IQL?</Kicker>
          <H2 id="h2-vs">Two Linear Ranges, Compared</H2>
          <Lead>ITL is compact, faster and rated for continuous duty on universal power. IQL goes up to 10 kN and runs on 3 phase supplies too. Figures from Susin I-Tork’s comparison table.</Lead>
        </Box>
        <Box sx={tableWrap}>
          <Box component="table" sx={{ ...tableLook, minWidth: 720, "& th, & td": { whiteSpace: "nowrap" }, "& tbody th": { textAlign: "left", px: 2, py: 1.4, fontWeight: 600, color: UI.ink, borderTop: `1px solid ${UI.divider}` }, "& tbody tr:first-of-type th": { borderTop: 0 }, "& .itl": { bgcolor: UI.tint, color: UI.ink, fontWeight: 700 } }}>
            <thead>
              <tr>{ITL_IQL.head.map((h, i) => <th key={h || "x"} className={i === 1 || i === 2 ? "itl" : undefined}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {ITL_IQL.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  {r.slice(1).map((c, i) => <td key={i} className={i < 2 ? "itl" : undefined}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </Box>
        </Box>
        <Box component={Link} href="/actuators/electric/iql" sx={{ mt: 2, display: "inline-flex", alignItems: "center", gap: 0.5, color: T.green, fontWeight: 700, fontSize: "0.92rem", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
          See the IQL series <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
        </Box>
      </Box>
    </Box>
  );
}
