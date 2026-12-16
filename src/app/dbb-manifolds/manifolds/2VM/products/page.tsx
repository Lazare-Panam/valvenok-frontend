// All models table (level 4): every part number in the HTML, each linked to its own page (../[id]).
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { M2_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { M2_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";
import { toRow } from "@/src/app/valves/instrumentation-valves/_kit/types";

export default function Page() {
  const models = M2_MODELS;
  return <ModelsView config={M2_LIST} rows={models.map((m) => toRow(m, M2_LIST.image))} base="/dbb-manifolds/manifolds/2VM" category="Instrument Manifolds" />;
}
