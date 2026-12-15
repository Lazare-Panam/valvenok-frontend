// Flange to pipe DBB valve model list: every part number in the HTML, each linked to its own page.
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { FXP_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { DBB_FXP_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";
import { toRow } from "@/src/app/valves/instrumentation-valves/_kit/types";

const BASE = "/dbb-manifolds/double-block-and-bleed-valves/flange-to-pipe";
const CATEGORY = "Double Block & Bleed Valves";

export default function Page() {
  return <ModelsView config={FXP_LIST} rows={DBB_FXP_MODELS.map((m) => toRow(m, FXP_LIST.image))} base={BASE} category={CATEGORY} />;
}
