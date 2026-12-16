// The one FAQ block for the whole site (15 Dec 2026 site theme): an icon per question, FAQPage JSON-LD,
// and the same content width as every other section. Wide screens: heading + contact card left (sticky),
// one bordered list of questions right (redesigned 15 Dec 2026; the two-column card grid looked ragged). Server-safe: <details>, no hooks.
import * as React from "react";
import Box from "@mui/material/Box";
import type { SvgIconComponent } from "@mui/icons-material";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import { UI } from "@/src/theme/brand";
import Link from "next/link";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { KeepUnits } from "@/src/app/Common/KeepUnits";
import { Section, SectionHeading, type SectionBg } from "./Section";

export type FaqItem = { q: string; a: React.ReactNode; icon?: SvgIconComponent; /** plain-text answer for JSON-LD when `a` isn't a string */ text?: string };

function plain(f: FaqItem) {
  return f.text ?? (typeof f.a === "string" ? f.a : "");
}

function Item({ f, open }: { f: FaqItem; open: boolean }) {
  const Icon = f.icon ?? HelpOutlineRoundedIcon;
  return (
    <Box component="details" open={open}
      sx={{
        borderTop: `1px solid ${UI.divider}`, "&:first-of-type": { borderTop: 0 },
        "& summary": { listStyle: "none", cursor: "pointer", px: { xs: 2, md: 3 }, py: 2.25, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2, transition: "background-color .15s" },
        "& summary:hover": { bgcolor: UI.surface },
        "& summary::-webkit-details-marker": { display: "none" },
        "& summary::after": { content: '"+"', flexShrink: 0, width: 28, height: 28, borderRadius: "50%", border: `1px solid ${UI.border}`, color: UI.action, fontWeight: 700, display: "grid", placeItems: "center", lineHeight: "26px", textAlign: "center", transition: "all .15s" },
        "&[open] summary::after": { content: '"–"', bgcolor: UI.action, borderColor: UI.action, color: UI.white },
      }}>
      <Box component="summary">
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.75 }}>
          <Box sx={{ flexShrink: 0, width: 36, height: 36, borderRadius: `${UI.radiusSm}px`, bgcolor: UI.tint, color: UI.action, display: "grid", placeItems: "center" }}>
            <Icon sx={{ fontSize: 19 }} />
          </Box>
          <Box component="h3" sx={{ m: 0, fontSize: "1rem", fontWeight: 700, color: UI.ink, lineHeight: 1.4, textTransform: "capitalize", "& .nocap": { textTransform: "none" } }}><KeepUnits text={f.q} /></Box>
        </Box>
      </Box>
      <Box sx={{ m: 0, pl: { xs: 2, sm: "84px" }, pr: { xs: 2, md: 6 }, pb: 2.5, color: UI.muted, lineHeight: 1.7, textTransform: "capitalize", "& .nocap": { textTransform: "none" } }}>{typeof f.a === "string" ? <KeepUnits text={f.a} /> : f.a}</Box>
    </Box>
  );
}

/** Split layout: heading and a contact card on the left, one list of questions on the right. */
export function FaqSection({ items, title = "Frequently Asked Questions", eyebrow = "FAQ", intro, id = "faq", bg = "surface", schema = true }: {
  items: FaqItem[]; title?: React.ReactNode; eyebrow?: React.ReactNode; intro?: React.ReactNode; id?: string; bg?: SectionBg; schema?: boolean;
}) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f) } })),
  };
  return (
    <Section id={id} bg={bg} labelledBy={`h2-${id}`}>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <Box sx={{ display: "grid", gap: { xs: 3, lg: 8 }, gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 4fr) minmax(0, 8fr)" }, alignItems: "start" }}>
        <Box sx={{ position: { lg: "sticky" }, top: { lg: 140 } }}>
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} id={`h2-${id}`} />
          <Box sx={{ display: { xs: "none", lg: "block" }, p: 3, borderRadius: `${UI.radius}px`, bgcolor: UI.white, border: `1px solid ${UI.border}` }}>
            <Box sx={{ fontWeight: 700, color: UI.ink, mb: 0.5 }}>Still Have A Question?</Box>
            <Box sx={{ color: UI.muted, fontSize: "0.92rem", lineHeight: 1.6, mb: 2 }}>Our UK Team Can Help You Choose The Right Part.</Box>
            <Box component={Link} href="/contact" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 2.25, py: 1, borderRadius: 999, bgcolor: UI.action, color: UI.white, fontWeight: 700, fontSize: "0.9rem", textDecoration: "none", "&:hover": { bgcolor: UI.actionHover } }}>
              Contact Our Team <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </Box>
          </Box>
        </Box>
        <Box sx={{ borderRadius: `${UI.radius}px`, bgcolor: UI.white, border: `1px solid ${UI.border}`, overflow: "hidden" }}>
          {items.map((f, i) => <Item key={f.q} f={f} open={i === 0} />)}
        </Box>
      </Box>
    </Section>
  );
}
