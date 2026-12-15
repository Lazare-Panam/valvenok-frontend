import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { partMetadata } from "@/src/app/high-pressure/fittings/_shared/partNames";
import { ALL_TUBING_DATA as DATA } from "@/src/app/fittings-tubing/tubing/components/data";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";

// One page per tubing part (all 1,026 tubes + 12 Hiflux tube supports).
// Home for every tubing part; the Tubings table (/fittings-tubing/tubing) and
// the high pressure tubing table both link here.
const BASE = "/high-pressure/tubing/products";

type Props = { params: Promise<{ id: string }> };

// Rendered on request, not pre-built: pre-building every part made the server bundle too big for Azure.
// Unknown part numbers still get a real 404 from notFound() below.

const describe = (t: (typeof DATA)[number]) =>
  t.productType === "Tube Support"
    ? { short: `${t.tubingType}, ${t.outerDiameter} Tube`, long: `${t.brand} ${t.tubingType.toLowerCase()} ${t.partNumber} for ${t.outerDiameter} OD tube, ${t.material}.` }
    : {
        short: `${t.material.replace(/ Stainless Steel| Alloy/, "")} Tubing ${t.outerDiameter} × ${t.wallThickness}`,
        long: `${t.brand} ${t.partNumber} seamless ${t.productType === "High Pressure Tubing" ? "high pressure " : ""}tubing in ${t.material}, ${t.outerDiameter} OD × ${t.wallThickness} wall, working pressure ${t.workingPressureBar.toLocaleString("en-GB")} bar (${t.workingPressurePsi.toLocaleString("en-GB")} psi).`,
      };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const t = DATA.find((x) => x.id === id);
  if (!t) return {};
  const d = describe(t);
  // Descriptive title: part number, material, size and (for tubes) the working pressure, bar first
  const bar = t.productType === "Tube Support" ? "" : `, ${t.workingPressureBar.toLocaleString("en-GB")} bar`;
  return partMetadata({
    titles: [`${t.partNumber} ${d.short}${bar}`, `${t.partNumber} ${d.short}`],
    description: `${d.long} Specifications and quote from our UK team.`,
    path: `${BASE}/${t.id}`,
    image: t.imageUrl,
  });
}

export default async function TubingProductLayout({ children, params }: { children: React.ReactNode } & Props) {
  const { id } = await params;
  const t = DATA.find((x) => x.id === id);
  if (!t) notFound();
  const support = t.productType === "Tube Support";
  return (
    <>
      <ProductJsonLd
        path={`${BASE}/${t.id}`}
        name={`${t.partNumber} ${t.brand} ${describe(t).short}`}
        partNumber={t.partNumber}
        brand={t.brand}
        image={t.imageUrl}
        description={describe(t).long}
        category={support ? "Tube Supports" : "Tubing"}
        specs={
          support
            ? [["Product", t.tubingType], ["For tube OD", t.outerDiameter], ["Material", t.material]]
            : [
                ["Product", t.productType], ["Material", t.material], ["Outer diameter", t.outerDiameter], ["Wall thickness", t.wallThickness],
                ["Working pressure", `${t.workingPressureBar.toLocaleString("en-GB")} bar (${t.workingPressurePsi.toLocaleString("en-GB")} psi)`],
              ]
        }
      />
      {children}
    </>
  );
}
