// All-models table (level 4). The type page is one level up; product pages are at ../[id].
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import { GlobeValvesTable } from "../GlobeValvesView";

export const metadata: Metadata = pageMetadata({
  title: "All Industrial Globe Valve Ranges",
  description: "Fisher RSS lined, Bonney Forge welded bonnet and bellows sealed globe valves in one table, with design, size, rating and duty. Open a valve for its specification.",
  path: "/valves/industrial-valves/globe-valve/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/featured/globe-valve.png",
});

export default function Page() {
  return <GlobeValvesTable />;
}
