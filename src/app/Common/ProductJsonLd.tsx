// Product JSON-LD for a single product (SKU) page. Server component: the
// <script> is in the first HTML response, so crawlers see it without JS.
// No `offers` on purpose: these pages show no price (quote only), and the
// VAT question for quick-order prices is still open.

const SITE = "https://www.valvenok.com";

export type ProductJsonLdProps = {
  /** Path of the product page, e.g. /high-pressure/valves/needle-valves/products/PNV-HP-S-2NF */
  path: string;
  name: string;
  partNumber: string;
  brand: string;
  image: string;
  description: string;
  category: string;
  /** Spec rows shown on the page, as [label, value] */
  specs?: [string, string][];
};

export default function ProductJsonLd({ path, name, partNumber, brand, image, description, category, specs = [] }: ProductJsonLdProps) {
  const url = `${SITE}${path}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    url,
    name,
    sku: partNumber,
    mpn: partNumber,
    brand: { "@type": "Brand", name: brand },
    image: [image],
    description,
    category,
    additionalProperty: specs
      .filter(([, v]) => v && v !== "–")
      .map(([n, v]) => ({ "@type": "PropertyValue", name: n, value: v })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
