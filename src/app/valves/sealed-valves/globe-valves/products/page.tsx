// Bellows sealed globe valve models: every model in the HTML, each with its own page.
import ModelList from "@/src/app/valves/industrial-valves/_pv/ModelList";
import { SEALED_GLOBE, SEALED_BASE } from "../../_data";

export default function SealedGlobeModelsPage() {
  return (
    <ModelList
      title="Bellows Sealed Globe Valve Models"
      intro={`${SEALED_GLOBE.length} globe valve models to DIN, ANSI and JIS, including Y-type, angle, high pressure and gland packing versions. Filter by standard or type, open a model for its details, then request a quote.`}
      back={{ href: `${SEALED_BASE}/globe-valves`, label: "Sealed globe valves overview" }}
      items={SEALED_GLOBE}
      columns={["Standard", "Pattern", "Stem seal"]}
      facets={["Standard", "Type"]}
      links={[{ label: "Sealed gate valves", href: `${SEALED_BASE}/gate-valves/products` }, { label: "Sealed check valves", href: `${SEALED_BASE}/check-valves/products` }]}
    />
  );
}
