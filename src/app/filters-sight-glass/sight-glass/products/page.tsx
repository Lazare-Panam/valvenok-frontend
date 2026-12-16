// All models table (level 4): every model in the HTML, each linked to its own page (../[slug]).
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import RangeModels from "@/src/app/instrumentation/_range/RangeModels";
import { listJsonLd } from "@/src/app/instrumentation/_range/productRoute";
import { SIGHT, SIGHT_GLASSES } from "../sightGlasses";

const TITLE = "Flanged sight glass models";
const INTRO = "Both BAG-FL ratings, PN16 and PN40, each in DN15 to DN150. Open a rating for every size with its part number, price and Add to cart.";

export const metadata: Metadata = pageMetadata({
  title: "Flanged Sight Glass Models, PN16 & PN40",
  description: "BAG-FL flanged sight glass models in one table: PN16 and PN40, DN15 to DN150, cast iron GG25 body. Open a rating for part numbers and prices.",
  path: "/filters-sight-glass/sight-glass/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/sight-glass/sight-glass-no-bg.png",
});

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd(SIGHT, SIGHT_GLASSES, TITLE, INTRO)) }} />
      <RangeModels def={SIGHT} items={SIGHT_GLASSES} heading={{ level: "h1", title: TITLE, intro: INTRO, back: { href: SIGHT.overview, label: "Sight glass guide" } }} />
    </>
  );
}
