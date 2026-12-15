// One product page per water meter model.
import { productRoute } from "../../../_range/productRoute";
import { WATER, METERS } from "../../meters";

const p = productRoute(WATER, METERS, [
  { name: "Instrumentation", href: "/instrumentation" },
  { name: "Water Meters", href: WATER.overview },
  { name: "Models", href: WATER.list },
]);

export const dynamicParams = false;
export const generateStaticParams = p.generateStaticParams;
export const generateMetadata = p.generateMetadata;
export default p.Page;
