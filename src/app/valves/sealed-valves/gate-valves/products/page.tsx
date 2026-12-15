// Bellows sealed gate valve models: every model in the HTML, each with its own page.
import ModelList from "@/src/app/valves/industrial-valves/_pv/ModelList";
import { SEALED_GATE, SEALED_BASE } from "../../_data";

export default function SealedGateModelsPage() {
  return (
    <ModelList
      title="Bellows Sealed Gate Valve Models"
      intro="DIN and ANSI bellows sealed gate valves with an auto-welded metal bellows and packing backup on the stem. Open a model for its details, then request a quote."
      back={{ href: `${SEALED_BASE}/gate-valves`, label: "Sealed gate valves overview" }}
      items={SEALED_GATE}
      columns={["Standard", "Pattern", "Stem seal"]}
      facets={["Standard"]}
      links={[{ label: "Sealed globe valves", href: `${SEALED_BASE}/globe-valves/products` }, { label: "Sealed check valves", href: `${SEALED_BASE}/check-valves/products` }]}
    />
  );
}
