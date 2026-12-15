// Water meter model list: all five models in the HTML, each linking to its own
// product page. Metadata is in ./layout.
import RangeModels from "../../_range/RangeModels";
import { listJsonLd } from "../../_range/productRoute";
import { WATER, METERS } from "../meters";

const TITLE = "UPC Instruments water meter models";
const INTRO = "Two multijet meters for 15 to 50 mm lines and three Woltman meters for 40 to 400 mm lines, for cold, hot and superhot water up to 130 °C. Open a model for its full specification and a quote.";

export default function WaterMeterModelsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd(WATER, METERS, TITLE, INTRO)) }} />
      <RangeModels def={WATER} items={METERS} heading={{ level: "h1", title: TITLE, intro: INTRO, back: { href: WATER.overview, label: "Water meters guide" } }} />
    </>
  );
}
