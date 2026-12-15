// PCV check valve model list: every part number in the server HTML (API data, refreshed hourly).
import ModelsView from "../_kit/ModelsView";
import { CHECK_LIST } from "../_kit/config/valves";
import { getCheckModels } from "../_kit/data/api";
import { toRow } from "../_kit/types";

const BASE = "/valves/instrumentation-valves/check-valves";
const CATEGORY = "Instrumentation Check Valves";

export const revalidate = 3600;

export default async function Page() {
  const models = await getCheckModels();
  return <ModelsView config={CHECK_LIST} rows={models.map((m) => toRow(m, CHECK_LIST.image))} base={BASE} category={CATEGORY} />;
}
