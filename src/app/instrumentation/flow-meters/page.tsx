// Flow meters category page (menu: Instrumentation › Flow Meter). The type page is ../water-meter.
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import View from "./View";

export const metadata: Metadata = pageMetadata({
  title: "Flow Meters for Water Lines, 15 to 400 mm",
  description: "Choose a flow meter for a water line: multijet from 15 to 50 mm or Woltman from 40 to 400 mm, for cold, hot and superhot water up to 130 °C.",
  path: "/instrumentation/flow-meters",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/water-meter/w-cold.webp",
});

export default function Page() {
  return <View />;
}
