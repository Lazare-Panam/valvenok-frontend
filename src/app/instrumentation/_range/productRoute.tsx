// Server helpers for the Instrumentation-tab product pages: static params, per-product
// metadata (photo as og:image) and Product + BreadcrumbList JSON-LD with no price.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RangeProduct from "./RangeProduct";
import { productHref, type RangeDef, type RangeItem } from "./types";

const SITE = "https://www.valvenok.com";
const LOGO = "https://pblol2.blob.core.windows.net/valvenok-images/valvenok-new-logo.jpeg";
type Props = { params: Promise<{ slug: string }> };

// Whole sentences up to 160 characters
function clip(text: string, max = 160): string {
  if (text.length <= max) return text;
  let out = "";
  for (const s of text.split(/(?<=\.)\s+/)) {
    const next = out ? `${out} ${s}` : s;
    if (next.length > max) break;
    out = next;
  }
  return out || `${text.slice(0, max - 1).replace(/[\s,;:–-]+\S*$/, "")}…`;
}

// Related: same group first, then neighbours in the list
function relatedTo(items: RangeItem[], m: RangeItem, n = 4): RangeItem[] {
  const same = items.filter((x) => x.group === m.group && x.slug !== m.slug);
  const rest = items.filter((x) => x.group !== m.group);
  return [...same, ...rest].slice(0, n);
}

export function productRoute(def: RangeDef, items: RangeItem[], crumbs: { name: string; href: string }[]) {
  return {
    generateStaticParams: () => items.map((i) => ({ slug: i.slug })),
    generateMetadata: async ({ params }: Props): Promise<Metadata> => {
      const { slug } = await params;
      const m = items.find((x) => x.slug === slug);
      if (!m) return {};
      const full = `${m.code} ${(m.kind ?? def.noun).replace(/\b\w/g, (c) => c.toUpperCase())} | Valvenok`;
      const title = full.length <= 60 ? full : `${m.code} | Valvenok`;
      const description = clip(`${m.summary} Specs and a quote from Valvenok.`);
      const url = productHref(def, m.slug);
      const image = m.image ?? LOGO;
      return {
        title: { absolute: title },
        description,
        alternates: { canonical: url },
        openGraph: { title, description, url, siteName: "Valvenok", type: "website", images: [{ url: image, alt: m.name }] },
        twitter: { card: "summary_large_image", title, description, images: [image] },
      };
    },
    Page: async ({ params }: Props) => {
      const { slug } = await params;
      const m = items.find((x) => x.slug === slug);
      if (!m) notFound();
      const url = `${SITE}${productHref(def, m.slug)}`;
      const ld = [
        {
          "@context": "https://schema.org",
          "@type": "Product",
          name: m.name,
          sku: m.code,
          mpn: m.code,
          category: def.category,
          description: m.summary,
          url,
          ...(m.image ? { image: m.image } : {}),
          ...(m.brand ? { brand: { "@type": "Brand", name: m.brand } } : {}),
          additionalProperty: m.specs.map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [{ name: "Home", href: "/" }, ...crumbs, { name: m.code, href: productHref(def, m.slug) }].map((c, i) => ({
            "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE}${c.href === "/" ? "" : c.href}`,
          })),
        },
      ];
      return (
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
          <RangeProduct item={m} def={def} related={relatedTo(items, m)} />
        </>
      );
    },
  };
}

/** CollectionPage + ItemList JSON-LD for a model list */
export function listJsonLd(def: RangeDef, items: RangeItem[], name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: `${SITE}${def.list}`,
    name,
    description,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((i, k) => ({ "@type": "ListItem", position: k + 1, name: i.name, url: `${SITE}${productHref(def, i.slug)}` })),
    },
  };
}
