import { SeriesTypeRoute } from "@/src/app/fittings-tubing/_kit/routes";
import ESeries from "./ESeries";

// Level 3 (same path as HP needle valves): series type page. Model list at ./products,
// a page per part number at ./products/[id].
export const revalidate = 3600;

export default function Page() {
  return (
    <SeriesTypeRoute fam="ep" kicker="Pneumatic fittings" h1={["E-Series", "Push-In Fittings"]}
      lead="SPAC E-series push-in fittings for 4 to 16 mm tube: connectors, elbows, tees, Y-pieces, banjos, plugs, flow control and hand valves, with BSP and M5 threads. Add to cart or ask for a quote.">
      <ESeries />
    </SeriesTypeRoute>
  );
}
