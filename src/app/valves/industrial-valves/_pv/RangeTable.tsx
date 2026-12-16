"use client";

// All-models table for a process valve range (level 4): the range's comparison table, every row
// linked to its product page. Rows come from the range's TypeConfig, so figures stay in one place.
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { KeepUnits } from "@/src/app/Common/KeepUnits";
import { DataTable } from "@/src/components/ui";
import { textReset } from "@/src/app/Landing/modern/tokens";
import { UI } from "@/src/theme/brand";
import { wrap, pillBtn } from "@/src/app/valves/_theme";
import type { TypeConfig } from "./TypeView";

export default function RangeTable({ table: t, title, back }: { table: NonNullable<TypeConfig["table"]>; title: string; back: { href: string; label: string } }) {
  return (
    <Box sx={{ ...textReset, bgcolor: UI.white }}>
      <Box component="section" sx={{ background: `linear-gradient(120deg, ${UI.tintStrong} 0%, ${UI.white} 60%)`, borderBottom: `1px solid ${UI.border}`, py: { xs: 4, md: 5.5 } }}>
        <Box sx={wrap}>
          <Box component={Link} href={back.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 1.5, fontSize: "0.88rem", fontWeight: 700, color: UI.action, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            <ArrowBackRoundedIcon sx={{ fontSize: 17 }} /> {back.label}
          </Box>
          <Box component="h1" sx={{ m: 0, fontSize: { xs: "2rem", md: "2.7rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: UI.ink }}>{title}</Box>
          <Box component="p" sx={{ m: 0, mt: 1.25, maxWidth: 760, fontSize: "1.02rem", lineHeight: 1.65, color: UI.body }}>{t.lead ?? "Sizes and ratings side by side."} Open a valve for its full specification and a quote.</Box>
        </Box>
      </Box>
      <Box component="section" aria-label={title} sx={{ py: { xs: 4, md: 6 }, bgcolor: UI.surface }}>
        <Box sx={wrap}>
          <DataTable caption={title} minWidth={820}
            columns={[...t.head.map((h, j) => ({ key: `c${j}`, label: h })), { key: "go", label: "", align: "right" as const, nowrap: true }]}
            rows={t.rows.map((r) => {
              const first = r[0] as { text: string; href: string };
              return {
                id: first.href, href: first.href,
                ...Object.fromEntries(r.map((cell, j) => [`c${j}`, <KeepUnits key={j} text={typeof cell === "string" ? cell : cell.text} />])),
                go: <Box component={Link} href={first.href} aria-label={`View ${first.text}`} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}>View <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} /></Box>,
              };
            })} />
          {t.note && <Box component="p" sx={{ m: 0, mt: 1.5, fontSize: "0.85rem", color: UI.muted }}>{t.note}</Box>}
          <Box sx={{ mt: 3 }}><Box component={Link} href="/contact" sx={pillBtn(true)}>Request a quote</Box></Box>
        </Box>
      </Box>
    </Box>
  );
}
