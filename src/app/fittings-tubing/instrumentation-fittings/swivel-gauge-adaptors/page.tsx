import { SeriesTypeRoute } from "@/src/app/fittings-tubing/_kit/routes";
import SgaSeries from "./SgaSeries";

// Level 3 (same path as HP needle valves): series type page. Model list at ./products,
// a page per part number at ./products/[id].
export const revalidate = 3600;

export default function Page() {
  return (
    <SeriesTypeRoute fam="sga" kicker="Instrumentation fittings" h1={["Swivel Gauge", "Adaptors"]}
      lead={'Panam PSGA swivel gauge adaptors in stainless steel 316 let a pressure gauge turn through 360° to face the operator, then lock. Type M (metal to metal) and Type S (soft seal), with 1/2" NPT, BSPP, BSPT or M20 × 1.5 inlets.'}>
      <SgaSeries />
    </SeriesTypeRoute>
  );
}
