import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";
import { HP_FITTINGS_DATA } from "../../hooks/hpAllFittingsData";
import { fittingJsonLd, fittingMetadata } from "../../_shared/fittingPart";

type Props = { params: Promise<{ id: string }> };
const BASE = "/high-pressure/fittings/products";

// Rendered on request, not pre-built (pre-building every part made the server bundle too big for Azure).
// Title and H1 are a descriptive name built from the row: part number, type, ends, pressure.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const f = HP_FITTINGS_DATA.find((x) => x.id === id);
  return f ? fittingMetadata(f, `${BASE}/${f.id}`) : {};
}

// Only the part numbers in the data exist: any other id is a real 404.
export default async function HighPressureFittingDetailLayout({ children, params }: { children: React.ReactNode } & Props) {
  const { id } = await params;
  const f = HP_FITTINGS_DATA.find((x) => x.id === id);
  if (!f) notFound();
  return (
    <>
      <ProductJsonLd {...fittingJsonLd(f, `${BASE}/${f.id}`, "High Pressure Fittings")} />
      {children}
    </>
  );
}
