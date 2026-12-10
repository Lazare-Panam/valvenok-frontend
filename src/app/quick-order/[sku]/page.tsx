import { notFound } from "next/navigation";
import { PRODUCTS } from "../product";
import { getProductContent } from "../product-content";
import ProductPageClient from "./ProductPageClient";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ sku: p.sku }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ sku: string }>;
}) {
  const { sku } = await params;
  const product = PRODUCTS.find((p) => p.sku === sku);
  if (!product) notFound();

  const content = getProductContent(sku);
  const url = `https://www.valvenok.com/quick-order/${product.sku}`;
  const brand = product.brand ?? "PANAM";

  // Product + Offer structured data, rendered on the server so it is in the
  // first HTML response. Prices are guide prices ex VAT, confirmed by enquiry.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: `${brand} ${product.name}`,
    ...(product.catalogueName ? { alternateName: `PANAM ${product.catalogueName}` } : {}),
    description: content.metaDescription,
    image: product.cloudinaryId.startsWith("/") ? `https://www.valvenok.com${product.cloudinaryId}` : product.cloudinaryId,
    sku: product.sku,
    mpn: product.sku,
    category: product.category,
    brand: { "@type": "Brand", name: brand },
    manufacturer: { "@type": "Organization", name: brand },
    material: product.specs?.material ?? "SS316",
    additionalProperty: content.specRows
      .filter((r) => r.label !== "Part type")
      .map((r) => ({ "@type": "PropertyValue", name: r.label, value: r.value })),
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "GBP",
      price: product.price.toFixed(2),
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: product.price.toFixed(2),
        priceCurrency: "GBP",
        valueAddedTaxIncluded: false,
      },
      availability:
        product.stockQuantity > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": "https://www.valvenok.com/#organization" },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ProductPageClient product={product} content={content} />
    </>
  );
}
