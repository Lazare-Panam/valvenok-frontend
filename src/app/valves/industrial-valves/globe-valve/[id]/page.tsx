// Globe valve product page, one per model (new design, 15 Dec 2026).
import { productRoute } from "../../_pv/productRoute";
import { GLOBE_PRODUCTS, GLOBE_BASE } from "./data";

const r = productRoute(GLOBE_PRODUCTS, "id", {
  back: { href: GLOBE_BASE, label: "All globe valves" },
  guides: [
    { k: "Choosing a type?", t: "Lined or welded bonnet", d: "Compare the globe valves we supply and the duty each one suits.", cta: "Globe valves guide", href: GLOBE_BASE },
    { k: "Zero stem leakage", t: "Bellows sealed globe valves", d: "DIN, ANSI and JIS bellows sealed globe valves for media where the stem must not leak.", cta: "Sealed globe valves", href: "/valves/sealed-valves/globe-valves" },
  ],
});

export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
