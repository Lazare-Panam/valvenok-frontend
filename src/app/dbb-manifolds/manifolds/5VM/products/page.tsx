// All models table (level 4): every part number in the HTML, each linked to its own page (../[id]).
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { M5_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { M5_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";
import { toRow } from "@/src/app/valves/instrumentation-valves/_kit/types";

export default function Page() {
  const models = M5_MODELS;
  return <ModelsView config={M5_LIST} rows={models.map((m) => toRow(m, M5_LIST.image))} base="/dbb-manifolds/manifolds/5VM" category="Instrument Manifolds" />;
}
