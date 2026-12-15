"use client";

// Type / hub page for the Panam instrumentation ranges (instrumentation valves,
// needle valves, DBB & manifolds): hero → range cards → explainer sections →
// FAQ → call to action. Content comes from a plain config.

import Link from "next/link";
import { UI } from "@/src/theme/brand";
import { Box } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { GroupSiteLinks, groupSitesIn } from "@/src/app/Common/GroupVisitLinks";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { wrap, Kicker, H2, Lead, pillBtn, Sections, FaqBlock, CtaBand } from "./ui";
import type { OverviewConfig } from "./types";

const TINTS = ["#EAF8E4", "#E3F3FF", "#FFF4D6", "#F1EBFF", "#E2F6F3"];

export default function Overview({ c }: { c: OverviewConfig }) {
  return (
    <Box sx={{ ...textReset, bgcolor: UI.white }}>
      {/* Hero */}
      <Box component="section" sx={{ background: "linear-gradient(120deg, #EEF9EA 0%, #FFFFFF 55%, #EEF5FF 100%)", borderBottom: `1px solid ${T.border}` }}>
        <Box sx={{ ...wrap, py: { xs: 5, md: 8 }, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "minmax(0,1.15fr) minmax(0,1fr)" }, gap: { xs: 4, md: 6 }, alignItems: "center" }}>
          <Box>
            <Kicker>{c.kicker}</Kicker>
            <Box component="h1" sx={{ m: 0, fontSize: { xs: "2.2rem", md: "3.2rem" }, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05, color: T.ink }}>{c.h1}</Box>
            <Box component="p" sx={{ m: 0, mt: 2, maxWidth: 620, fontSize: { xs: "1.02rem", md: "1.12rem" }, lineHeight: 1.7, color: T.body }}>{c.lead}</Box>
            <Box sx={{ mt: 2.5, display: "flex", flexWrap: "wrap", gap: 0.75 }}>
              {c.chips.map((t) => (
                <Box key={t} component="span" sx={{ px: 1.4, py: 0.5, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${T.border}`, fontSize: "0.82rem", fontWeight: 700, color: T.ink }}>{t}</Box>
              ))}
            </Box>
            <Box sx={{ mt: 3, display: "flex", flexWrap: "wrap", gap: 1.25 }}>
              <Box component={Link} href={c.primary.href} sx={pillBtn(true)}>{c.primary.label} <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
              {c.secondary && <Box component={Link} href={c.secondary.href} sx={pillBtn(false)}>{c.secondary.label}</Box>}
            </Box>
            <GroupSiteLinks variant="inline" sites={groupSitesIn("Panam")} />
          </Box>
          <Box sx={{ position: "relative", aspectRatio: "4 / 3", borderRadius: "28px", bgcolor: UI.white, border: `1px solid ${T.border}`, boxShadow: T.shadow, overflow: "hidden", display: "grid", placeItems: "center" }}>
            <Box component="img" src={c.image} alt={c.imageAlt} sx={{ width: "82%", height: "82%", objectFit: "contain" }} />
          </Box>
        </Box>
      </Box>

      {/* Range cards */}
      <Box component="section" id="range" aria-labelledby="h2-range" sx={{ scrollMarginTop: 160, py: { xs: 6, md: 9 } }}>
        <Box sx={wrap}>
          <Kicker>The range</Kicker>
          <H2 id="h2-range">{c.cardsTitle}</H2>
          <Lead>{c.cardsLead}</Lead>
          <Box sx={{ mt: 4, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: c.cards.length === 4 ? "repeat(4, 1fr)" : "repeat(3, 1fr)" }, gap: 2 }}>
            {c.cards.map((card, i) => (
              <Box key={card.href} component={Link} href={card.href} sx={{ display: "flex", flexDirection: "column", borderRadius: "22px", border: `1px solid ${T.border}`, bgcolor: UI.white, overflow: "hidden", textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: T.greenDark, boxShadow: T.shadowHover, transform: "translateY(-2px)" } }}>
                <Box sx={{ position: "relative", aspectRatio: "16 / 11", bgcolor: TINTS[i % TINTS.length], display: "grid", placeItems: "center" }}>
                  <Box component="img" src={card.img} alt={card.title} loading="lazy" sx={{ width: "70%", height: "78%", objectFit: "contain", mixBlendMode: "multiply" }} />
                  <Box component="span" sx={{ position: "absolute", top: 12, left: 12, px: 1.25, py: 0.4, borderRadius: 999, bgcolor: UI.white, fontSize: "0.76rem", fontWeight: 800, color: T.ink }}>{card.tag}</Box>
                </Box>
                <Box sx={{ p: 2.25, display: "flex", flexDirection: "column", flex: 1 }}>
                  <Box component="h3" sx={{ m: 0, fontSize: "1.12rem", fontWeight: 800, color: T.ink }}>{card.title}</Box>
                  <Box component="p" sx={{ m: 0, mt: 0.75, flex: 1, fontSize: "0.92rem", lineHeight: 1.6, color: T.body }}>{card.text}</Box>
                  <Box sx={{ mt: 1.5, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.88rem", fontWeight: 700 }}>
                    <Box component="span" sx={{ color: T.muted }}>{card.count ?? ""}</Box>
                    <Box component="span" sx={{ color: T.greenDark, display: "inline-flex", alignItems: "center", gap: 0.5 }}>View <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} /></Box>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      <Sections sections={c.sections} startGrey />
      <FaqBlock title={c.faqTitle} items={c.faq} grey={c.sections.length % 2 === 0} />
      <CtaBand title={c.cta.title} text={c.cta.text} wa={`Hello Valvenok, I have a question about ${c.h1.toLowerCase()}.`} />
    </Box>
  );
}
