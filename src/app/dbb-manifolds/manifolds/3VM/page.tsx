// 3-valve manifold model list: every part number in the HTML, each linked to its own page.
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { M3_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { M3_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";
import { toRow } from "@/src/app/valves/instrumentation-valves/_kit/types";

const BASE = "/dbb-manifolds/manifolds/3VM";
const CATEGORY = "Instrument Manifolds";

export default function Page() {
  return <ModelsView config={M3_LIST} rows={M3_MODELS.map((m) => toRow(m, M3_LIST.image))} base={BASE} category={CATEGORY} />;
}
