"use client";

// Type page for a Panam instrumentation range made of several series (needle valves, DBB, manifolds):
// the OverviewConfig copy in the one type page design of the site (_type/TypePage). Hubs keep Overview.
import TypePage from "@/src/app/_type/TypePage";
import type { IconKey, TypeCfg } from "@/src/app/_type/types";
import { ICONS, Sections } from "./ui";
import type { OverviewConfig } from "./types";

const topPsi = (s: string) => Math.max(0, ...Array.from(s.matchAll(/([\d,]+) psi/g)).map((m) => Number(m[1].replace(/,/g, ""))));

export default function OverviewTypePage({ c, h1, specs, models, total, visual, which, guides }: {
  c: OverviewConfig; h1: [string, string]; specs: [string, string][]; models: string; total: number; visual?: TypeCfg["visual"];
  which: NonNullable<TypeCfg["which"]>; guides: { label: string; href: string }[];
}) {
  const top = Math.max(...c.cards.map((x) => topPsi(x.tag)));
  const bars = new Set(c.cards.map((x) => topPsi(x.tag))).size > 1;
  return (
    <TypePage config={{
      kicker: c.kicker, h1, lead: c.lead, specs: [["Models", total.toLocaleString("en-GB")], ...specs], models, total, brands: ["Panam"],
      visual: visual ?? { img: c.image, alt: c.imageAlt },
      series: {
        kicker: "The range", title: c.cardsTitle, lead: c.cardsLead,
        items: c.cards.map((x) => ({ key: x.href, name: x.title, brand: "Panam", count: parseInt((x.count ?? "").replace(/,/g, ""), 10) || undefined, note: x.text, img: x.img, href: x.href, figure: x.tag, bar: bars && topPsi(x.tag) ? topPsi(x.tag) / top : undefined })),
      },
      which,
      faq: { title: c.faqTitle, items: c.faq.map((f) => ({ icon: ICONS[f.icon] as unknown as IconKey, q: f.q, a: f.a })) },
      guides, cta: c.cta,
    }}>
      <Sections sections={c.sections} />
    </TypePage>
  );
}
