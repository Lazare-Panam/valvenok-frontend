// One product page per hydraulic filter model, with its part numbers, prices and Add to cart.
import { productRoute } from "@/src/app/instrumentation/_range/productRoute";
import { FILTRATION, FILTERS } from "../filters";

const p = productRoute(FILTRATION, FILTERS, [
  { name: "Filters & Sight Glass", href: "/filters-sight-glass" },
  { name: "Filtration", href: FILTRATION.overview },
]);

export const dynamicParams = false;
export const generateStaticParams = p.generateStaticParams;
export const generateMetadata = p.generateMetadata;
export default p.Page;
