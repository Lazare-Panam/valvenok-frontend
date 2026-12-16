// All models table (level 4): every part number in the HTML, each linked to its own page (../[id]).
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { M3_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { M3_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";
import { toRow } from "@/src/app/valves/instrumentation-valves/_kit/types";

export default function Page() {
  const models = M3_MODELS;
  return <ModelsView config={M3_LIST} rows={models.map((m) => toRow(m, M3_LIST.image))} base="/dbb-manifolds/manifolds/3VM" category="Instrument Manifolds" />;
}
