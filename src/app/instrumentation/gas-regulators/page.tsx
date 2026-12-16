// Gas regulators category page (menu: Instrumentation › Gas Pressure Regulators). The type page is
// ../gas-pressure-regulator.
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import View from "./View";

export const metadata: Metadata = pageMetadata({
  title: "Gas Regulators: Choose by Pressure and Duty",
  description: "Find the gas regulator for your line: transmission, distribution, instrument gas or hydrogen blends, with design pressures from 85 to 250 bar.",
  path: "/instrumentation/gas-regulators",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/gas-regulator/staflux-187.jpg",
});

export default function Page() {
  return <View />;
}
