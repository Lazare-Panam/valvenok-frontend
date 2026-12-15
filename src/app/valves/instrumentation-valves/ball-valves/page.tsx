// Instrumentation ball valve model list: every part number in the server HTML (API data, refreshed hourly).
import ModelsView from "../_kit/ModelsView";
import { BALL_LIST } from "../_kit/config/valves";
import { getBallModels } from "../_kit/data/api";
import { toRow } from "../_kit/types";

const BASE = "/valves/instrumentation-valves/ball-valves";
const CATEGORY = "Instrumentation Ball Valves";

export const revalidate = 3600;

export default async function Page() {
  const models = await getBallModels();
  return <ModelsView config={BALL_LIST} rows={models.map((m) => toRow(m, BALL_LIST.image))} base={BASE} category={CATEGORY} />;
}
