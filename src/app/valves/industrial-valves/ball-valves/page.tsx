import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import BallValvesView from "./BallValvesView";

export const metadata: Metadata = pageMetadata({
  title: "Industrial Ball Valves — Mars, Cameron WKM & PF | Valvenok",
  description:
    "Industrial ball valves from Mars Valves, Cameron WKM and Pietro Fiorentini: 2-piece, 3-piece, flanged, trunnion-mounted control and actuated ball valves.",
  path: "/valves/industrial-valves/ball-valves",
  image: "https://pblol2.blob.core.windows.net/mars-valves/ball-valves/series90D.jpg",
});

export default function BallValvesPage() {
  return <BallValvesView />;
}
