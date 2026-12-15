// High pressure tubing section page. Counts come from the shared tubing data. Metadata lives in layout.tsx.
import TubingSection from "./TubingSection";
import { TUBING_DATA, TUBE_SUPPORTS_DATA } from "@/src/app/fittings-tubing/tubing/components/data";
import { HP_NIPPLE_DATA } from "../cone-threaded-nipples/hooks/hpNippleData";

export default function HighPressureTubingLanding() {
  const hp = TUBING_DATA.filter((t) => t.productType === "High Pressure Tubing");
  return (
    <TubingSection
      hp={hp.length}
      hpPanam={hp.filter((t) => t.brand === "Panam").length}
      hpHiflux={hp.filter((t) => t.brand === "Hiflux").length}
      standard={TUBING_DATA.filter((t) => t.productType === "Standard Tubing").length}
      supports={TUBE_SUPPORTS_DATA.length}
      nipples={HP_NIPPLE_DATA.length}
    />
  );
}
