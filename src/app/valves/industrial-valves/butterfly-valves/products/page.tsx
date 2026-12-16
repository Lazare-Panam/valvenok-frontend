// All models table (level 4): every butterfly valve model, each linked to its own page.
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import RangeModels from "@/src/app/instrumentation/_range/RangeModels";
import { BFV, BFV_MODELS } from "../_bfv/allModels";

export const metadata: Metadata = pageMetadata({
  title: "All Butterfly Valve Models, DN40 to DN2600",
  description: "Every butterfly valve model in one table: centric, double eccentric, triple offset, AWWA, marine, PTFE lined, cryogenic and damper. Filter by family and brand.",
  path: "/valves/industrial-valves/butterfly-valves/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/butter-val.jpg",
});

export default function Page() {
  return <RangeModels def={BFV} items={BFV_MODELS} heading={{ level: "h1", title: "Butterfly valve models", intro: `${BFV_MODELS.length} models from Value Valves, Mars Valves and Pietro Fiorentini in one table. Filter by family or brand, then open a model for its full specification and a quote.`, back: { href: BFV.overview, label: "Butterfly valves overview" } }} />;
}
