// Single HP fitting (Panam or Hiflux): shared part page (../../_shared/PartDetail.tsx),
// rendered on the server from the fittings data.
import { notFound } from "next/navigation";
import PartDetail from "../../_shared/PartDetail";
import { fittingProps } from "../../_shared/fittingPart";
import { HP_FITTINGS_DATA } from "../../hooks/hpAllFittingsData";

const BASE = "/high-pressure/fittings/products";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const f = HP_FITTINGS_DATA.find((x) => x.id === id);
  if (!f) notFound();
  const brandList = `${BASE}?brand=${f.brand}`;
  return (
    <PartDetail
      {...fittingProps(f, {
        path: `${BASE}/${f.id}`,
        back: { href: brandList, label: `All ${f.brand} high pressure fittings` },
        guide: { k: "Choosing a fitting?", t: "High pressure fittings guide", d: "Pressure classes, cone & thread connections and every fitting type, Panam and Hiflux.", cta: "Fittings overview", href: "/high-pressure/fittings" },
        pool: HP_FITTINGS_DATA,
        hrefOf: (x) => `${BASE}/${encodeURIComponent(x.partNumber)}`,
        relatedAll: { href: brandList, label: `All ${f.brand} fittings` },
        category: "High Pressure Fittings",
        categoryId: "hp-fittings",
      })}
    />
  );
}
