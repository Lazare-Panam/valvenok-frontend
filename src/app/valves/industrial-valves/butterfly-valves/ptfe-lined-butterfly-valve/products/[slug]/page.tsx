// VF-75 product page, one per model (linked from the model list).
import { detailPage } from "../../../_bfv/detailPage";
import { ITEMS, KIND, PRODUCTS } from "../items";

const p = detailPage(ITEMS, {
  name: "VF-75",
  kind: KIND,
  overview: "/valves/industrial-valves/butterfly-valves/ptfe-lined-butterfly-valve",
  products: PRODUCTS,
  catalog: { href: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/PFAPTFE_Lined_Butterfly_Valve_.pdf", label: "VF-75 catalogue (PDF)" },
  facts: 6,
  picker: false, // one page per model
  noun: "butterfly valve",
});

export const dynamicParams = true; // rendered on first visit, then cached (see detailPage)
export const generateStaticParams = p.generateStaticParams;
export const generateMetadata = p.generateMetadata;
export default p.Page;
