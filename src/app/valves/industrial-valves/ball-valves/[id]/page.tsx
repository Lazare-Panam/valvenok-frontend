// Ball valve product page, one per model (new design, 15 Dec 2026).
import { productRoute } from "../../_pv/productRoute";
import { BALL_PRODUCTS, BALL_BASE } from "./data";

const r = productRoute(BALL_PRODUCTS, "id", {
  back: { href: BALL_BASE, label: "All ball valves" },
  guides: [
    { k: "Choosing a type?", t: "Ball valve vs gate valve", d: "Quarter-turn isolation against multi-turn gate valves: where each one fits.", cta: "Read the guide", href: "/news/ball-valve-vs-gate-valve" },
    { k: "3-way valves", t: "L-port vs T-port", d: "How the two 3-way ball patterns divert and mix flow, with flow paths for each position.", cta: "Read the guide", href: "/news/l-port-vs-t-port-3-way-ball-valve" },
  ],
});

export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
