import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { detailRouteMetadata } from "@/src/app/Common/seo";
import { HP_NEEDLE_VALVE_DATA as DATA } from "../../hooks/hpNeedleValveData";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";

type Props = {
  params: Promise<{ id: string }>;
};

// Rendered on request, not pre-built: pre-building every part made the server bundle too big for Azure.
// Unknown part numbers still get a real 404 from notFound() below.

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return detailRouteMetadata("/high-pressure/valves/check-valves/products", id, "High Pressure Check Valves");
}

export default async function ProductIdLayout({ children, params }: { children: React.ReactNode } & Props) {
  const { id } = await params;
  const v = DATA.find((x) => x.id === id);
  if (!v) notFound();
  return (
    <>
      <ProductJsonLd
        path={`/high-pressure/valves/check-valves/products/${v.id}`}
        name={`${v.partNumber} ${v.brand} Check Valve, ${v.connectionSize} ${v.connectionType}, ${v.pressureRating}`}
        partNumber={v.partNumber}
        brand={v.brand}
        image={v.imageUrl}
        description={v.description}
        category="High Pressure Check Valves"
        specs={[
          ["Series", v.series], ["Pressure rating", v.pressureRating], ["Body material", v.material],
          ["Connection size", v.connectionSize], ["Connection type", v.connectionType], ["Seal", v.configuration],
        ]}
      />
      {children}
    </>
  );
}
