// HB series needle valve model list: every part number in the HTML, each linked to its own page.
import ModelsView from "../../_kit/ModelsView";
import { HB_LIST } from "../../_kit/config/needle";
import { NEEDLE_MODELS } from "../../_kit/data/needle";
import { toRow } from "../../_kit/types";

const BASE = "/valves/instrumentation-valves/needle-valves/hb";
const CATEGORY = "Instrumentation Needle Valves";

export default function Page() {
  return <ModelsView config={HB_LIST} rows={NEEDLE_MODELS.HB.map((m) => toRow(m, HB_LIST.image))} base={BASE} category={CATEGORY} />;
}
