// The one FAQ block for the whole site (15 Dec 2026 site theme): an icon per question, FAQPage JSON-LD,
// and the same content width as every other section. On wide screens the questions sit in two columns
// so the block fills the width without very long lines. Server-safe: <details>, no hooks.
import * as React from "react";
import Box from "@mui/material/Box";
import type { SvgIconComponent } from "@mui/icons-material";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import { UI } from "@/src/theme/brand";
import { Section, type SectionBg } from "./Section";

export type FaqItem = { q: string; a: React.ReactNode; icon?: SvgIconComponent; /** plain-text answer for JSON-LD when `a` isn't a string */ text?: string };

function plain(f: FaqItem) {
  return f.text ?? (typeof f.a === "string" ? f.a : "");
}

function Item({ f, open }: { f: FaqItem; open: boolean }) {
  const Icon = f.icon ?? HelpOutlineRoundedIcon;
  return (
    <Box component="details" open={open}
      sx={{
        borderRadius: `${UI.radius}px`, bgcolor: UI.white, border: `1px solid ${UI.border}`, transition: "border-color .15s",
        "&[open]": { borderColor: UI.tintBorder },
        "& summary": { listStyle: "none", cursor: "pointer", px: 2.5, py: 2, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 },
        "& summary::-webkit-details-marker": { display: "none" },
        "& summary::after": { content: '"+"', flexShrink: 0, width: 28, height: 28, borderRadius: "50%", bgcolor: UI.tint, color: UI.action, fontWeight: 800, display: "grid", placeItems: "center", lineHeight: "28px", textAlign: "center" },
        "&[open] summary::after": { content: '"–"' },
      }}>
      <Box component="summary">
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.75 }}>
          <Box sx={{ flexShrink: 0, width: 40, height: 40, borderRadius: `${UI.radiusSm}px`, bgcolor: UI.tint, color: UI.action, display: "grid", placeItems: "center" }}>
            <Icon sx={{ fontSize: 21 }} />
          </Box>
          <Box component="h3" sx={{ m: 0, fontSize: "1rem", fontWeight: 700, color: UI.ink, lineHeight: 1.4, textTransform: "capitalize" }}>{f.q}</Box>
        </Box>
      </Box>
      <Box sx={{ m: 0, pl: { xs: 2.5, sm: "78px" }, pr: 2.5, pb: 2.25, color: UI.muted, lineHeight: 1.7, textTransform: "capitalize", "& .nocap": { textTransform: "none" } }}>{f.a}</Box>
    </Box>
  );
}

export function FaqSection({ items, title = "Frequently Asked Questions", eyebrow = "FAQ", intro, id = "faq", bg = "surface", schema = true }: {
  items: FaqItem[]; title?: React.ReactNode; eyebrow?: React.ReactNode; intro?: React.ReactNode; id?: string; bg?: SectionBg; schema?: boolean;
}) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f) } })),
  };
  const half = Math.ceil(items.length / 2);
  const cols = items.length > 3 ? [items.slice(0, half), items.slice(half)] : [items];
  return (
    <Section id={id} bg={bg} eyebrow={eyebrow} title={title} intro={intro}>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <Box sx={{ display: "grid", gap: 1.25, gridTemplateColumns: { xs: "1fr", lg: cols.length === 2 ? "1fr 1fr" : "1fr" }, alignItems: "start" }}>
        {cols.map((c, n) => (
          <Box key={n} sx={{ display: "grid", gap: 1.25 }}>
            {c.map((f, i) => <Item key={f.q} f={f} open={n === 0 && i === 0} />)}
          </Box>
        ))}
      </Box>
    </Section>
  );
}
