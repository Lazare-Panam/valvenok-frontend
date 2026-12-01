import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { detailRouteMetadata } from "@/src/app/Common/seo";
import { HP_NEEDLE_VALVE_DATA as DATA } from '../../hooks/hpNeedleValveData';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return detailRouteMetadata("/high-pressure/valves/ball-valves/products", id, "High Pressure Ball Valves");
}

// Only the part numbers in the data exist: any other id is a real 404, not a 200 "not found" page.
export default async function HighPressureValvesBallValvesProductsIdLayout({ children, params }: { children: React.ReactNode } & Props) {
  const { id } = await params;
  if (!DATA.some((x) => x.id === id)) notFound();
  return <>{children}</>;
}
