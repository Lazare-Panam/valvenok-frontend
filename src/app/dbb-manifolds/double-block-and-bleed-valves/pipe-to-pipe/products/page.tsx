// All models table (level 4): every part number in the HTML, each linked to its own page (../[id]).
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { PXP_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { DBB_PXP_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";
import { toRow } from "@/src/app/valves/instrumentation-valves/_kit/types";

export default function Page() {
  const models = DBB_PXP_MODELS;
  return <ModelsView config={PXP_LIST} rows={models.map((m) => toRow(m, PXP_LIST.image))} base="/dbb-manifolds/double-block-and-bleed-valves/pipe-to-pipe" category="Double Block & Bleed Valves" />;
}
