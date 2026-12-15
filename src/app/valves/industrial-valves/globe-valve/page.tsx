import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import GlobeValvesView from "./GlobeValvesView";

export const metadata: Metadata = pageMetadata({
  title: "Industrial Globe Valves — Lined & Welded Bonnet",
  description:
    "Lined and welded bonnet industrial globe valves from Fisher and Bonney Forge, to Class 4500 LTD and 776 bar, plus bellows sealed globe valves. Get a quote.",
  path: "/valves/industrial-valves/globe-valve",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/featured/globe-valve.png",
});

export default function GlobeValvesPage() {
  return <GlobeValvesView />;
}
