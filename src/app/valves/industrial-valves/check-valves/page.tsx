import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import CheckValvesView from "./CheckValvesView";

export const metadata: Metadata = pageMetadata({
  title: "Industrial Check Valves — Swing & Dual Plate",
  description:
    "Industrial check valves including cast steel swing check, bolted bonnet and dual plate designs from Velan, Anderson Greenwood and Value Valves.",
  path: "/valves/industrial-valves/check-valves",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/featured/API-594-cast-steel-swing-check.png",
});

export default function CheckValvesPage() {
  return <CheckValvesView />;
}
