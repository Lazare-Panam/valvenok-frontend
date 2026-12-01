import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { detailRouteMetadata } from "@/src/app/Common/seo";
import { HP_FITTINGS_DATA } from "../../hooks/hpAllFittingsData";

type Props = {
  params: Promise<{ id: string }>;
};

// Each fitting detail page gets its own title and canonical rather than
// inheriting the listing's.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return detailRouteMetadata("/high-pressure/fittings/products", id, "High Pressure Fittings");
}

// Only the part numbers in the data exist: any other id is a real 404, not a 200 "not found" page.
export default async function HighPressureFittingDetailLayout({ children, params }: { children: React.ReactNode } & Props) {
  const { id } = await params;
  if (!HP_FITTINGS_DATA.some((f) => f.id === id)) notFound();
  return <>{children}</>;
}
