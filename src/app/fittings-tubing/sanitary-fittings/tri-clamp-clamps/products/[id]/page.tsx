import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CLAMPS, CLAMP_BASE } from "../../clamps";
import ClampDetail from "./ClampDetail";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";

type Props = { params: Promise<{ id: string }> };

// Rendered on first visit, then cached (16 Dec 2026): building every part ahead pushed the server bundle to
// Azure's size limit. Listed in /sitemap-products.xml. Unknown part numbers get a real 404 from notFound().
export function generateStaticParams(): { id: string }[] {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const c = CLAMPS.find((x) => x.id === id);
  if (!c) return {};
  const title = `${c.partNumber} ${c.type} Tri-Clamp, ${c.short} | Valvenok`;
  const description = `Adaptix ${c.type.toLowerCase()} tri-clamp ${c.partNumber} (${c.typeCode}), ${c.size}. ${c.pressure} working pressure, stainless steel, EN 10204 3.1 certificate.`;
  return {
    alternates: { canonical: `${CLAMP_BASE}/products/${c.id}` },
    title: { absolute: title },
    description,
    openGraph: { title, description, type: "website", images: [c.img] },
  };
}

export default async function ClampModelPage({ params }: Props) {
  const { id } = await params;
  const c = CLAMPS.find((x) => x.id === id);
  if (!c) notFound();
  return (
    <>
      <ProductJsonLd
        path={`${CLAMP_BASE}/products/${c.id}`}
        name={`${c.partNumber} ${c.type} Tri-Clamp, ${c.short}`}
        partNumber={c.partNumber}
        brand="Adaptix"
        image={c.img}
        description={`Adaptix ${c.type.toLowerCase()} tri-clamp ${c.partNumber} (${c.typeCode}), ${c.size}. ${c.pressure} working pressure, stainless steel, EN 10204 3.1 certificate.`}
        category="Sanitary Tri-Clamp Clamps"
        specs={[["Type", `${c.type} (${c.typeCode})`], ["Size", c.size], ["Clamp diameter", `${c.a} mm`], [c.dimLabel === "T" ? "Thickness T" : "Width W", `${c.dim} mm`], ["Working pressure", c.pressure], ["Closes with", c.closes], ["Options", c.options]]}
      />
      <ClampDetail id={id} />
    </>
  );
}
