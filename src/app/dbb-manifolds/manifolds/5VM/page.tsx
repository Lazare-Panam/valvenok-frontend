// 5-valve manifold model list: every part number in the HTML, each linked to its own page.
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { M5_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { M5_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";
import { toRow } from "@/src/app/valves/instrumentation-valves/_kit/types";

const BASE = "/dbb-manifolds/manifolds/5VM";
const CATEGORY = "Instrument Manifolds";

export default function Page() {
  return <ModelsView config={M5_LIST} rows={M5_MODELS.map((m) => toRow(m, M5_LIST.image))} base={BASE} category={CATEGORY} />;
}
