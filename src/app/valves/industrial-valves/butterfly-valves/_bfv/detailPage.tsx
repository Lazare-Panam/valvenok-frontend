// Server helpers for the butterfly valve product pages (<series>/products/<slug>, and the
// [id] pages): copy of actuators/pneumatic/_series/detailPage with valve titles, twitter
// image and an `id` route param.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ModelDetail, { type SeriesMeta } from "./ModelDetail";
import type { BItem as Item } from "./types";

export type Props = { params: Promise<{ slug?: string; id?: string }> };
const keyOf = async (params: Props["params"]) => { const p = await params; return p.slug ?? p.id ?? ""; };

// The headline figure for the photo badge: the first green pill in the row
const badgeOf = (i: Item) => {
  const c = i.cells.find((x) => typeof x !== "string" && x.pill === "green");
  return c && typeof c !== "string" ? c.text : i.sub;
};

// The model picker and related cards only need a few fields per model. Sending
// the full list (specs, tables, quote data) made every product page carry the
// whole series, which pushed the build past Azure's size limit.
const slimItem = (x: Item): Item => ({
  id: x.id, model: x.model, sub: x.sub, image: x.image, href: x.href, slug: x.slug,
  facets: x.facets.series ? { series: x.facets.series } : {},
  cells: [], sort: {}, search: "", specs: [], rfq: x.rfq && { ...x.rfq, keySpecs: [], description: "" },
});

// Keep descriptions to ~160 characters (SEO audit, 14 Dec 2026: PLDS-930 was 255):
// whole sentences/clauses of the model text first, then the suffix if it still fits.
function metaDescription(text: string, suffix: string, max = 160): string {
  const t = text.trim();
  if (`${t} ${suffix}`.length <= max) return `${t} ${suffix}`;
  if (t.length <= max) return t;
  const parts = t.split(/(?<=[.;])\s+/);
  let out = "";
  for (const part of parts) {
    const next = out ? `${out} ${part}` : part;
    if (next.length > max) break;
    out = next;
  }
  if (!out) out = `${t.slice(0, max - 1).replace(/[\s,;:–-]+\S*$/, "")}…`;
  out = out.replace(/;$/, ".");
  return `${out} ${suffix}`.length <= max ? `${out} ${suffix}` : out;
}

export function detailPage(items: Item[], series: SeriesMeta) {
  const slim = items.map(slimItem);
  return {
    // Model pages are not pre-built: about 460 of them at ~280 KB each pushed the
    // build past Azure Static Web Apps' size limit (deploy failed 16 Nov 2026).
    // With dynamicParams = true each page is rendered on its first visit and cached;
    // unknown slugs still 404 in Page below.
    generateStaticParams: () => [] as { slug: string }[],
    generateMetadata: async ({ params }: Props): Promise<Metadata> => {
      const slug = await keyOf(params);
      const i = items.find((x) => x.slug === slug);
      if (!i) return {};
      // ≤ 60 characters: the badge (size range) only when it fits
      const base = series.kind ? `${i.model} ${series.kind}` : i.rfq.name;
      const long = `${base}, ${badgeOf(i)} | Valvenok`;
      const title = long.length <= 60 ? long : `${base} | Valvenok`;
      const description = metaDescription(i.rfq.description, `Specs and a quote from Valvenok.`);
      return {
        alternates: { canonical: i.href },
        title: { absolute: title },
        description,
        openGraph: { title, description, url: i.href, siteName: "Valvenok", type: "website", images: [i.image] },
        twitter: { card: "summary_large_image", title, description, images: [i.image] },
      };
    },
    Page: async ({ params }: Props) => {
      const slug = await keyOf(params);
      const i = items.find((x) => x.slug === slug);
      if (!i) notFound();
      return <ModelDetail item={i} items={slim} series={series} badge={badgeOf(i)} />;
    },
  };
}
