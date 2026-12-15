// All HP cone & thread fittings (Panam + Hiflux): shared HP model list. ?brand= and ?type=
// pre-select the filters; every part number links to its own page ([id]).
// Range copy is rendered here, not in layout.tsx, so it stays off the part pages.
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";
import HPValveModelsPage from "@/src/app/high-pressure/valves/_shared/HPValveModelsPage";
import { toModelRows } from "../_shared/fittingRoutes";
import { HP_FITTINGS_DATA } from "../hooks/hpAllFittingsData";

export default function Page() {
  return (
    <>
      <HPValveModelsPage
        data={toModelRows(HP_FITTINGS_DATA)}
        table={{ base: "/high-pressure/fittings/products", noun: "High Pressure Fitting", category: "High Pressure Fittings", categoryId: "hp-fittings", labels: { series: "Type", configurations: "Ends" }, hide: ["configurations"] }}
        title="High pressure fitting models"
        intro={`All ${HP_FITTINGS_DATA.length} Panam and Hiflux cone & thread fittings in SS 316 / STS 316, rated 690 to 10,342 bar (10,000 to 150,000 psi), 1/8" to 1". Filter by brand, type, size and pressure, then open any part for its full specification.`}
        overview={{ href: "/high-pressure/fittings", label: "Fittings overview" }}
        seriesParam="type"
      />
      <RangeCopy path="/high-pressure/fittings/products" />
    </>
  );
}
