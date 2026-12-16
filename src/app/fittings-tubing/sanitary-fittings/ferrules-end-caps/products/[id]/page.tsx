import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ENDS, ENDS_BASE, END_COMMON } from "../../ends";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";
import EndDetail from "./EndDetail";

type Props = { params: Promise<{ id: string }> };

// Rendered on first visit, then cached (16 Dec 2026): building every part ahead pushed the server bundle to
// Azure's size limit. Listed in /sitemap-products.xml. Unknown part numbers get a real 404 from notFound().
export function generateStaticParams(): { id: string }[] {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const e = ENDS.find((x) => x.id === id);
  if (!e) return {};
  const what = e.slug === "ferrule" ? `Tri-Clamp Ferrule, Tube ${e.tubeOd} mm` : e.slug === "blind" ? `Tri-Clamp Blind Cover, ${e.short}` : `Sight Glass End Cap, ${e.short}`;
  const title = `${e.partNumber} ${what} | Valvenok`;
  const description = `Adaptix ${e.kind.toLowerCase()} ${e.partNumber}: ${e.dims}, fits the ${e.clampA} mm tri-clamp (${e.size}). Stainless steel, EN 10204 3.1 certificate.`;
  return {
    alternates: { canonical: `${ENDS_BASE}/products/${e.id}` },
    title: { absolute: title },
    description,
    openGraph: { title, description, type: "website", images: [e.img] },
  };
}

export default async function EndModelPage({ params }: Props) {
  const { id } = await params;
  const e = ENDS.find((x) => x.id === id);
  if (!e) notFound();
  const what = e.slug === "ferrule" ? `Tri-Clamp Ferrule, Tube ${e.tubeOd} mm` : e.slug === "blind" ? `Tri-Clamp Blind Cover, ${e.short}` : `Sight Glass End Cap, ${e.short}`;
  return (
    <>
      <ProductJsonLd
        path={`${ENDS_BASE}/products/${e.id}`}
        name={`${e.partNumber} ${what}`}
        partNumber={e.partNumber}
        brand="Adaptix"
        image={e.img}
        description={`Adaptix ${e.kind.toLowerCase()} ${e.partNumber}: ${e.dims}, fits the ${e.clampA} mm tri-clamp (${e.size}). Stainless steel, EN 10204 3.1 certificate.`}
        category="Sanitary Ferrules and End Caps"
        specs={[["Type", e.kind], ["Size", e.size], ["Dimensions", e.dims], ["Clamp diameter", `${e.clampA} mm`], ["Pressure", e.pressure], ...END_COMMON]}
      />
      <EndDetail id={id} />
    </>
  );
}
