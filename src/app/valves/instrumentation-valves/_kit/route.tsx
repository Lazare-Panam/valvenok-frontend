// Server helpers for the per-model product pages: metadata (title ≤ 60, description
// ≤ 160, product photo as og:image), Product JSON-LD (no price) and the page.
// Pages render on first visit and are then cached (no pre-build: keeps the
// Azure build small, as on the actuator and high pressure product pages).

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";
import ProductView from "./ProductView";
import type { Model } from "./types";

export type Props = { params: Promise<{ id: string }> };
type Guide = { href: string; title: string; text: string; cta: string };

const SUFFIX = " | Valvenok";
function titleFor(m: Model) {
  const noun = m.noun.replace(/\b\w/g, (c) => c.toUpperCase());
  return [`${m.partNumber} Panam ${noun}`, `${m.partNumber} ${noun}`, m.partNumber].map((t) => t + SUFFIX).find((t) => t.length <= 60) ?? m.partNumber + SUFFIX;
}
function descriptionFor(m: Model) {
  const lead = `${m.name}.`;
  const tails = [` ${m.facts[0][0]}: ${m.facts[0][1]}. Specs and a quote from Valvenok's UK team.`, " Specs and a quote from Valvenok's UK team.", " Specs and quote from Valvenok."];
  const t = tails.find((x) => (lead + x).length <= 160);
  return t ? lead + t : lead.length <= 160 ? lead : `${lead.slice(0, 157).replace(/[\s,;]+\S*$/, "")}…`;
}

export function productRoute(load: () => Model[] | Promise<Model[]>, guide: Guide) {
  const find = async (id: string) => {
    const all = await load();
    const key = decodeURIComponent(id);
    return { all, m: all.find((x) => x.id === key) };
  };
  return {
    generateStaticParams: () => [] as { id: string }[],
    generateMetadata: async ({ params }: Props): Promise<Metadata> => {
      const { m } = await find((await params).id);
      if (!m) notFound(); // before streaming starts, so unknown part numbers get a real 404
      const title = titleFor(m);
      const description = descriptionFor(m);
      return {
        title: { absolute: title },
        description,
        alternates: { canonical: m.href },
        openGraph: { title, description, url: m.href, siteName: "Valvenok", type: "website", images: [m.image] },
        twitter: { card: "summary_large_image", title, description, images: [m.image] },
      };
    },
    Page: async ({ params }: Props) => {
      const { all, m } = await find((await params).id);
      if (!m) notFound();
      // Neighbours in the same list: the four closest part numbers by position
      const i = all.indexOf(m);
      const near = all.map((x, j) => ({ x, d: Math.abs(j - i) })).filter((o) => o.x !== m).sort((a, b) => a.d - b.d).slice(0, 4).map((o) => o.x).map((x) => ({ partNumber: x.partNumber, href: x.href, image: x.image, cols: x.cols }));
      return (
        <>
          <ProductJsonLd path={m.href} name={m.name} partNumber={m.partNumber} brand="Panam" image={m.image} description={m.summary} category={m.category} specs={m.specs} />
          <ProductView m={m} related={near} guide={guide} />
        </>
      );
    },
  };
}
