// Cryogenic product page, one per model (linked from the model list).
import { detailPage } from "../../../_bfv/detailPage";
import { ITEMS, KIND, PRODUCTS } from "../items";

const p = detailPage(ITEMS, {
  name: "Cryogenic",
  kind: KIND,
  overview: "/valves/industrial-valves/butterfly-valves/butt-welded-butterfly-valve",
  products: PRODUCTS,
  catalog: { href: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/ButtWelded_Butterfly_Valve.pdf", label: "Cryogenic catalogue (PDF)" },
  facts: 6,
  picker: false, // one page per model
  noun: "butterfly valve",
});

export const dynamicParams = true; // rendered on first visit, then cached (see detailPage)
export const generateStaticParams = p.generateStaticParams;
export const generateMetadata = p.generateMetadata;
export default p.Page;
