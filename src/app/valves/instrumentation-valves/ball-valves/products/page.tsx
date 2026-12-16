// All models table (level 4): every part number in the HTML, each linked to its own page (../[id]).
// API data, refreshed hourly.
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { BALL_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/valves";
import { getBallModels } from "@/src/app/valves/instrumentation-valves/_kit/data/api";
import { toRow } from "@/src/app/valves/instrumentation-valves/_kit/types";

export const revalidate = 3600;

export default async function Page() {
  const models = await getBallModels();
  return <ModelsView config={BALL_LIST} rows={models.map((m) => toRow(m, BALL_LIST.image))} base="/valves/instrumentation-valves/ball-valves" category="Instrumentation Ball Valves" />;
}
