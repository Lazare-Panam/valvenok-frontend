// Marine valve product page, one per model (new design, 15 Dec 2026).
import { productRoute } from "../../../industrial-valves/_pv/productRoute";
import { MARINE_PRODUCTS, MARINE_BASE, VF265A } from "../../_data";

const r = productRoute(MARINE_PRODUCTS, "id", {
  back: { href: MARINE_BASE, label: "All marine valves" },
  guides: [
    { k: "Ship-side butterfly", t: "VF-265A marine butterfly valves", d: "Value Valves JIS 10K ship-side butterfly valves, 2\" to 24\".", cta: "View VF-265A", href: VF265A.href },
    { k: "Choosing a type?", t: "Ball valve vs gate valve", d: "Quarter-turn isolation against multi-turn gate valves: where each one fits.", cta: "Read the guide", href: "/news/ball-valve-vs-gate-valve" },
  ],
});

export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
