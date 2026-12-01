import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { detailRouteMetadata } from "@/src/app/Common/seo";
import { HP_NEEDLE_VALVE_DATA } from "../../hooks/hpNeedleValveData";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";

type Props = {
  params: Promise<{ id: string }>;
};

// Only the part numbers in the data exist: any other id is a real 404, not a 200 "not found" page.
export const dynamicParams = false;

// Build every model page ahead of time, so they're served static instead of rendered per request
export function generateStaticParams() {
  return HP_NEEDLE_VALVE_DATA.map((v) => ({ id: v.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  // Canonical copy; the old /high-pressure/needle-valves/products/[id] points here.
  return detailRouteMetadata("/high-pressure/valves/needle-valves/products", id, "High Pressure Needle Valves");
}

export default async function HighPressureValvesNeedleValvesProductsIdLayout({ children, params }: { children: React.ReactNode } & Props) {
  const { id } = await params;
  const v = HP_NEEDLE_VALVE_DATA.find((x) => x.id === id);
  if (!v) notFound();
  return (
    <>
      <ProductJsonLd
        path={`/high-pressure/valves/needle-valves/products/${v.id}`}
        name={`${v.partNumber} ${v.brand} ${v.series} Series Needle Valve, ${v.connectionSize} ${v.connectionType}, ${v.pressureRating}`}
        partNumber={v.partNumber}
        brand={v.brand}
        image={v.imageUrl}
        description={v.description}
        category="High Pressure Needle Valves"
        specs={[
          ["Series", v.series], ["Pressure rating", v.pressureRating], ["Body material", v.material],
          ["Connection size", v.connectionSize], ["Connection type", v.connectionType], ["Pattern", v.configuration],
        ]}
      />
      {children}
    </>
  );
}
