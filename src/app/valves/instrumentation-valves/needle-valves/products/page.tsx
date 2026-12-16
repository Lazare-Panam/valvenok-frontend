// All models table (level 4): every part number of the range, each linked to its own page.
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { LIST, ROWS } from "../models";

export const metadata: Metadata = pageMetadata({
  title: "All Instrumentation Needle Valve Models",
  description: "Every Panam IB, HB, HP and SB series needle valve in one table, 316 stainless steel, up to 1,379 bar. Filter by series, size, ends, thread and pattern.",
  path: "/valves/instrumentation-valves/needle-valves/products",
  image: LIST.image,
});

export default function Page() {
  return <ModelsView config={LIST} rows={ROWS} base="/valves/instrumentation-valves/needle-valves" category="Instrumentation Needle Valves" />;
}
