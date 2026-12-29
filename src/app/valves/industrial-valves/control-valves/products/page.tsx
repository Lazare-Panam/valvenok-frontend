// All-models table (level 4). The type page is one level up; product pages are at ../[id].
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import { ControlValvesTable } from "../ControlValvesView";

export const metadata: Metadata = pageMetadata({
  title: "All VSI Atlas Control Valve Models",
  description: "VSI Atlas 15, Atlas 21 and Atlas 32 severe service control valves in one table, with size, Cv, differential pressure and rangeability.",
  path: "/valves/industrial-valves/control-valves/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/Atlas-21.png",
});

export default function Page() {
  return <ControlValvesTable />;
}
