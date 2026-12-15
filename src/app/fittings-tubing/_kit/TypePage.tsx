"use client";

// Type page for a fittings family (tube, pipe, JIC, weld, instrumentation
// fittings, pneumatic fittings, quick couplings): hero → about → family cards
// → which one for which job → FAQ → guides + quote. Series pages that are also
// model lists use <SeriesSections> under their table.

import * as React from "react";
import { Box } from "@mui/material";
import { textReset } from "@/src/app/Landing/modern/tokens";
import { UI } from "@/src/theme/brand";
import { FitHero, About, Cards, WhichFor, FaqBlock, GuidesAndCta, type Card, type Fact, type FaqItem, type Which } from "./Blocks";

export type TypeConfig = {
  hero: React.ComponentProps<typeof FitHero>;
  about: { kicker: string; title: string; paragraphs: React.ReactNode[]; aside?: { title: string; rows: Fact[] } };
  cards: { kicker: string; title: string; lead?: string; cards: Card[] };
  which: { title: string; lead?: string; rows: Which[] };
  faq: FaqItem[];
  guides: { label: string; href: string }[];
  cta: { title: string; text: string };
};

export default function TypePage({ hero, about, cards, which, faq, guides, cta }: TypeConfig) {
  return (
    <Box sx={{ ...textReset, bgcolor: UI.white }}>
      <FitHero {...hero} />
      <About {...about} />
      <Cards {...cards} />
      <WhichFor {...which} />
      <FaqBlock items={faq} />
      <GuidesAndCta guides={guides} cta={cta} />
    </Box>
  );
}

/** The sections under a series model list (A-/E-series, pneumatic tubing, swivel gauge adaptors, quick couplings) */
export function SeriesSections({ about, which, faq, guides, cta }: Omit<TypeConfig, "hero" | "cards">) {
  return (
    <Box sx={{ ...textReset, bgcolor: UI.white, mt: { xs: 4, md: 6 } }}>
      <About {...about} />
      <WhichFor {...which} />
      <FaqBlock items={faq} />
      <GuidesAndCta guides={guides} cta={cta} />
    </Box>
  );
}
