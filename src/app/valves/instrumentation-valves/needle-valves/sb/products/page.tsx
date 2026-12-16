// All models table (level 4): every part number in the HTML, each linked to its own page (../[id]).
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { SB_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/needle";
import { NEEDLE_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/needle";
import { toRow } from "@/src/app/valves/instrumentation-valves/_kit/types";

export default function Page() {
  const models = NEEDLE_MODELS.SB;
  return <ModelsView config={SB_LIST} rows={models.map((m) => toRow(m, SB_LIST.image))} base="/valves/instrumentation-valves/needle-valves/sb" category="Instrumentation Needle Valves" />;
}
