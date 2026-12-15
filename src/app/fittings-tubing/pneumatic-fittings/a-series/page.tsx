import { SeriesTypeRoute } from "@/src/app/fittings-tubing/_kit/routes";
import ASeries from "./ASeries";

// Level 3 (same path as HP needle valves): series type page. Model list at ./products,
// a page per part number at ./products/[id].
export const revalidate = 3600;

export default function Page() {
  return (
    <SeriesTypeRoute fam="ap" kicker="Pneumatic fittings" h1={["A-Series", "Push-In Fittings"]}
      lead="SPAC A-series grey push-in fittings for 4 to 12 mm tube: connectors, elbows, tees and multi tees, with G1/8 to G1/2 and M5 threads. Add to cart or ask for a quote.">
      <ASeries />
    </SeriesTypeRoute>
  );
}
