// Gas pressure regulator model list: all four models in the HTML, each linking to
// its own product page. Metadata and the range copy are in ./layout.
import RangeModels from "../../_range/RangeModels";
import { listJsonLd } from "../../_range/productRoute";
import { GAS_REG, REGULATORS } from "../regulators";

const TITLE = "Pietro Fiorentini gas regulator models";
const INTRO = "Four direct-operated gas pressure regulators, from the Dival 160 AP at 85 bar (1,233 psi) to the Staflux 187 at 250 bar (3,626 psi). Open a model for its full specification and a quote.";

export default function GasRegulatorModelsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd(GAS_REG, REGULATORS, TITLE, INTRO)) }} />
      <RangeModels def={GAS_REG} items={REGULATORS} heading={{ level: "h1", title: TITLE, intro: INTRO, back: { href: GAS_REG.overview, label: "Gas pressure regulators guide" } }} />
    </>
  );
}
