import { SeriesTypeRoute } from "@/src/app/fittings-tubing/_kit/routes";
import PTubeSeries from "./PTubeSeries";

// Level 3 (same path as HP needle valves): series type page. Model list at ./products,
// a page per tube at ./products/[id].
export const revalidate = 3600;

export default function Page() {
  return (
    <SeriesTypeRoute fam="ptube" kicker="Tubings & fittings" h1={["Pneumatic", "Tubing"]}
      lead="SPAC polyurethane tubes, recoil hoses and anti-spark tubes, 4 to 16 mm OD, on rolls from 50 to 1,000 m or as 3 to 15 m recoils. Add to cart or ask for a quote.">
      <PTubeSeries />
    </SeriesTypeRoute>
  );
}
