// All-models table (level 4). The type page is one level up; product pages are at ../[id].
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import { CheckValvesTable } from "../CheckValvesView";

export const metadata: Metadata = pageMetadata({
  title: "All Industrial Check Valve Ranges",
  description: "Velan swing, Anderson Greenwood bolted bonnet, CV-125 dual plate and bellows sealed check valves in one table, with size, rating and temperature.",
  path: "/valves/industrial-valves/check-valves/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/featured/API-594-cast-steel-swing-check.png",
});

export default function Page() {
  return <CheckValvesTable />;
}
