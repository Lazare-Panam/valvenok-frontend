// VF-9A Anti-Condensation product page, one per model (linked from the model list).
import { detailPage } from "../../../_bfv/detailPage";
import { ITEMS, KIND, PRODUCTS } from "../items";

const p = detailPage(ITEMS, {
  name: "VF-9A Anti-Condensation",
  kind: KIND,
  overview: "/valves/industrial-valves/butterfly-valves/anti-condensation-butterfly-valve",
  products: PRODUCTS,
  catalog: { href: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/Anti_Condensation_Butterfly_Valves.pdf", label: "VF-9A Anti-Condensation catalogue (PDF)" },
  facts: 6,
  picker: false, // one page per model
  noun: "butterfly valve",
});

export const dynamicParams = true; // rendered on first visit, then cached (see detailPage)
export const generateStaticParams = p.generateStaticParams;
export const generateMetadata = p.generateMetadata;
export default p.Page;
