// Pipe to pipe DBB valve model list: every part number in the HTML, each linked to its own page.
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { PXP_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { DBB_PXP_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";
import { toRow } from "@/src/app/valves/instrumentation-valves/_kit/types";

const BASE = "/dbb-manifolds/double-block-and-bleed-valves/pipe-to-pipe";
const CATEGORY = "Double Block & Bleed Valves";

export default function Page() {
  return <ModelsView config={PXP_LIST} rows={DBB_PXP_MODELS.map((m) => toRow(m, PXP_LIST.image))} base={BASE} category={CATEGORY} />;
}
