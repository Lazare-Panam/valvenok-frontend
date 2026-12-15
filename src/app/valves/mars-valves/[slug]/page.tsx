// MARS ball valve series page, one product page per series (new design, 15 Dec 2026).
import { productRoute } from "../../industrial-valves/_pv/productRoute";
import { MARS_PRODUCTS, MARS_BASE, MARS_SITE } from "../_products";

const r = productRoute(MARS_PRODUCTS, "slug", {
  back: { href: MARS_BASE, label: "All MARS ball valves" },
  titleOf: (p) => `MARS ${p.name}`,
  guidesOf: (p) => [
    /3-way|multi-way|3\/4/i.test(p.summary + p.name)
      ? { k: "Choosing a port?", t: "L-port vs T-port 3-way ball valves", d: "How the two 3-way ball patterns divert and mix flow, with the flow paths in each position.", cta: "Read the guide", href: "/news/l-port-vs-t-port-3-way-ball-valve" }
      : { k: "Choosing a type?", t: "Ball valve vs gate valve", d: "Quarter-turn isolation against multi-turn gate valves: where each one fits.", cta: "Read the guide", href: "/news/ball-valve-vs-gate-valve" },
    { k: "MARS Valvenok", t: "MARS stock in the UK", d: "MARS ball valves held in UK stock, and the MARS Valvenok website with the full range.", cta: "Visit MARS Valvenok", href: MARS_SITE },
  ],
});

export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
