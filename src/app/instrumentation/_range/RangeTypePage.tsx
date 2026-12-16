"use client";

// Type page for an Instrumentation-tab range: the range's TypeConfig shown in the one type page
// design of the site (_type/TypePage, the Needle Valves layout). The category hub keeps RangeType.
import TypePage from "@/src/app/_type/TypePage";
import type { TypeConfig } from "./RangeType";

export default function RangeTypePage({ config: c, models, total, children }: { config: TypeConfig; models: string; total: number; children?: React.ReactNode }) {
  return (
    <TypePage config={{
      kicker: c.kicker, h1: c.h1, lead: c.lead, specs: c.facts, models, total, brands: [],
      visual: { img: c.image ?? "", alt: c.imageAlt },
      series: {
        kicker: c.cards.kicker, title: c.cards.h2, lead: c.cards.lead,
        items: c.cards.items.map((s) => ({ key: s.href, name: s.title, brand: s.brand?.name, logo: s.brand?.logo, note: s.note, img: s.img ?? undefined, href: s.href, figure: s.badge, side: s.count, tags: s.chips })),
      },
      which: { title: c.which.h2, lead: c.which.lead, rows: c.which.rows },
      about: { kicker: c.intro.kicker, title: c.intro.h2, paras: c.intro.paras },
      faq: { title: c.faq.h2, items: c.faq.items }, guides: c.guides, cta: c.cta,
    }}>
      {children}
    </TypePage>
  );
}
