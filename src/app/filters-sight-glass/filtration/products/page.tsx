// All models table (level 4): every model in the HTML, each linked to its own page (../[slug]).
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import RangeModels from "@/src/app/instrumentation/_range/RangeModels";
import { listJsonLd } from "@/src/app/instrumentation/_range/productRoute";
import { FILTRATION, FILTERS } from "../filters";

const TITLE = "Hydraulic filter and strainer models";
const INTRO = "Every model with its connection, rating and number of part numbers. Filter by category, then open a model for its part numbers, prices and Add to cart.";

export const metadata: Metadata = pageMetadata({
  title: "All Hydraulic Filter & Strainer Models",
  description: "Every hydraulic filter in one table: high pressure, aluminium, return line and duplex filters, suction strainers and clogging indicators, with prices.",
  path: "/filters-sight-glass/filtration/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/filters/DFM_Mega_Flow_Rate_Filter.png",
});

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd(FILTRATION, FILTERS, TITLE, INTRO)) }} />
      <RangeModels def={FILTRATION} items={FILTERS} heading={{ level: "h1", title: TITLE, intro: INTRO, back: { href: FILTRATION.overview, label: "Filtration guide" } }} />
    </>
  );
}
