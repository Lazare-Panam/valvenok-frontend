// Check valve product page, one per model (new design, 15 Dec 2026).
import { productRoute } from "../../_pv/productRoute";
import { CHECK_PRODUCTS, CHECK_BASE } from "./data";

const r = productRoute(CHECK_PRODUCTS, "id", {
  back: { href: CHECK_BASE, label: "All check valves" },
  guides: [
    { k: "Choosing a type?", t: "Swing, dual plate or lift check", d: "Compare the check valve designs we supply and the job each one suits.", cta: "Check valves guide", href: CHECK_BASE },
    { k: "Zero stem leakage", t: "Bellows sealed check valves", d: "DIN bellows sealed lift check valves for media where the stem must not leak.", cta: "Sealed check valves", href: "/valves/sealed-valves/check-valves" },
  ],
});

export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
