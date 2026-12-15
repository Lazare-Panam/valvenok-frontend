// VF-265A product page, one per model (linked from the model list).
import { detailPage } from "../../../_bfv/detailPage";
import { ITEMS, KIND, PRODUCTS } from "../items";

const p = detailPage(ITEMS, {
  name: "VF-265A",
  kind: KIND,
  overview: "/valves/industrial-valves/butterfly-valves/ship-building-butterfly-valve",
  products: PRODUCTS,
  catalog: { href: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/Ship-Building_VF-265A.pdf", label: "VF-265A catalogue (PDF)" },
  facts: 6,
  picker: false, // one page per model
  noun: "butterfly valve",
});

export const dynamicParams = true; // rendered on first visit, then cached (see detailPage)
export const generateStaticParams = p.generateStaticParams;
export const generateMetadata = p.generateMetadata;
export default p.Page;
