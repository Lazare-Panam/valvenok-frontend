// One product page per Pietro Fiorentini gas pressure regulator.
import { productRoute } from "../../../_range/productRoute";
import { GAS_REG, REGULATORS } from "../../regulators";

const p = productRoute(GAS_REG, REGULATORS, [
  { name: "Instrumentation", href: "/instrumentation" },
  { name: "Gas Pressure Regulators", href: GAS_REG.overview },
  { name: "Models", href: GAS_REG.list },
]);

export const dynamicParams = false;
export const generateStaticParams = p.generateStaticParams;
export const generateMetadata = p.generateMetadata;
export default p.Page;
