"use client";

// Type page for a fittings family (tube, pipe, flare, weld): the family's own copy (TypeConfig)
// shown in the one type page design of the site (_type/TypePage, the Needle Valves layout).
import type { SvgIconComponent } from "@mui/icons-material";
import TypePage from "@/src/app/_type/TypePage";
import type { TypeConfig } from "./TypePage";

export default function FamilyTypePage({ hero: h, about, cards, which, faq, guides, cta, total }: TypeConfig & { total: number }) {
  const title = h.h1.join(" ");
  return (
    <TypePage config={{
      kicker: h.kicker, h1: h.h1 as [string, string], lead: h.lead, specs: h.facts,
      models: h.primary.href, total, brands: h.brands ?? [],
      visual: { img: h.img, alt: h.imgAlt },
      series: {
        kicker: cards.kicker, title: cards.title, lead: cards.lead ?? "",
        items: cards.cards.map((c) => ({ key: c.href, name: c.title, brand: c.brands?.[0], count: c.count, note: c.text, img: c.img, href: c.href, figure: c.tag })),
      },
      which: { title: which.title, lead: which.lead, rows: which.rows },
      about: { kicker: about.kicker, title: about.title, paras: about.paragraphs, facts: about.aside },
      faq: { title: `${title} questions`, items: faq.map((f) => ({ ...f, icon: f.icon as SvgIconComponent })) },
      guides: guides.filter((g) => !g.href.startsWith("http")), cta,
    }} />
  );
}
