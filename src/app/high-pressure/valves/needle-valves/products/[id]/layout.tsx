import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { detailRouteMetadata } from "@/src/app/Common/seo";
import { HP_NEEDLE_VALVE_DATA } from "../../hooks/hpNeedleValveData";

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
  if (!HP_NEEDLE_VALVE_DATA.some((v) => v.id === id)) notFound();
  return <>{children}</>;
}
