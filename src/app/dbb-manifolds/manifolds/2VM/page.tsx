// 2-valve manifold model list: every part number in the HTML, each linked to its own page.
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { M2_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { M2_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";
import { toRow } from "@/src/app/valves/instrumentation-valves/_kit/types";

const BASE = "/dbb-manifolds/manifolds/2VM";
const CATEGORY = "Instrument Manifolds";

export default function Page() {
  return <ModelsView config={M2_LIST} rows={M2_MODELS.map((m) => toRow(m, M2_LIST.image))} base={BASE} category={CATEGORY} />;
}
