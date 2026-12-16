// All models table (level 4): every part number in the HTML, each linked to its own page (../[id]).
// API data, refreshed hourly.
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { CHECK_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/valves";
import { getCheckModels } from "@/src/app/valves/instrumentation-valves/_kit/data/api";
import { toRow } from "@/src/app/valves/instrumentation-valves/_kit/types";

export const revalidate = 3600;

export default async function Page() {
  const models = await getCheckModels();
  return <ModelsView config={CHECK_LIST} rows={models.map((m) => toRow(m, CHECK_LIST.image))} base="/valves/instrumentation-valves/check-valves" category="Instrumentation Check Valves" />;
}
