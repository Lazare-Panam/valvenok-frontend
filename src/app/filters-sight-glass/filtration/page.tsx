// Hydraulic filtration type page with the full model list (redesigned 15 Dec 2026 on
// the shared range type page). Metadata and the range copy are in ./layout.
import FiltrationType from "./FiltrationType";
import { listJsonLd } from "@/src/app/instrumentation/_range/productRoute";
import { FILTRATION, FILTERS } from "./filters";

export default function FiltrationPage() {
  const ld = listJsonLd(FILTRATION, FILTERS, "Hydraulic filters & strainers", "Pressure line, return line and duplex filters, suction strainers and clogging indicators for hydraulic machinery.");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...ld, url: "https://www.valvenok.com/filters-sight-glass/filtration" }) }} />
      <FiltrationType />
    </>
  );
}
