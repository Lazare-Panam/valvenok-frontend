// Instrumentation relief valve model list: every part number in the server HTML (API data, refreshed hourly).
import ModelsView from "../_kit/ModelsView";
import { RELIEF_LIST } from "../_kit/config/valves";
import { getReliefModels } from "../_kit/data/api";
import { toRow } from "../_kit/types";

const BASE = "/valves/instrumentation-valves/relief-valves";
const CATEGORY = "Instrumentation Relief Valves";

export const revalidate = 3600;

export default async function Page() {
  const models = await getReliefModels();
  return <ModelsView config={RELIEF_LIST} rows={models.map((m) => toRow(m, RELIEF_LIST.image))} base={BASE} category={CATEGORY} />;
}
