// Flanged sight glasses type page with the model list (redesigned 15 Dec 2026 on the
// shared range type page). Metadata and the range copy are in ./layout.
import SightGlassType from "./SightGlassType";
import { listJsonLd } from "@/src/app/instrumentation/_range/productRoute";
import { SIGHT, SIGHT_GLASSES } from "./sightGlasses";

export default function FlangedSightGlassPage() {
  const ld = listJsonLd(SIGHT, SIGHT_GLASSES, "Flanged sight glasses", "BAG-FL double glass flanged sight glasses, PN16 and PN40, DN15 to DN150.");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...ld, url: "https://www.valvenok.com/filters-sight-glass/sight-glass" }) }} />
      <SightGlassType />
    </>
  );
}
