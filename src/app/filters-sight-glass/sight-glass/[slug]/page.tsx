// One product page per BAG-FL pressure rating, with every DN size, price and Add to cart.
import { productRoute } from "@/src/app/instrumentation/_range/productRoute";
import { SIGHT, SIGHT_GLASSES } from "../sightGlasses";

const p = productRoute(SIGHT, SIGHT_GLASSES, [
  { name: "Filters & Sight Glass", href: "/filters-sight-glass" },
  { name: "Sight Glass", href: SIGHT.overview },
]);

export const dynamicParams = false;
export const generateStaticParams = p.generateStaticParams;
export const generateMetadata = p.generateMetadata;
export default p.Page;
