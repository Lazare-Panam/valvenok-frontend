// Cone & threaded nipples: shared HP model list; every part number links to its own page (../[id]). The type page is one level up.
// Metadata lives in layout.tsx.
import HPValveModelsPage from "@/src/app/high-pressure/valves/_shared/HPValveModelsPage";
import { BASE, nippleRows } from "../parts";

export default function Page() {
  return (
    <HPValveModelsPage
      data={nippleRows()}
      table={{ base: BASE, noun: "Cone & Threaded Nipple", category: "High Pressure Cone & Threaded Nipples", categoryId: "hp-nipples", labels: { series: "Class", configurations: "Length" } }}
      title="Cone & threaded nipple models"
      intro={'Panam SS 316 nipples, coned and threaded at both ends: MP cone & thread at 1,379 bar (20,000 psi) and HP cone & thread at 4,137 bar (60,000 psi). 1/4" to 1" OD, 2.75" to 12" long. Request a quote from our UK team.'}
      overview={{ href: BASE, label: "Cone & threaded nipples overview" }}
      seriesParam="class"
    />
  );
}
