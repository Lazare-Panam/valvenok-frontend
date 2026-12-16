// All-models table (level 4). The type page is one level up; product pages are at ../[id].
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import { BallValvesTable } from "../BallValvesView";

export const metadata: Metadata = pageMetadata({
  title: "All Industrial Ball Valve Ranges",
  description: "Deltaflux, WKM 370D, Value Valves 2-piece, Bettis RPX and MARS ball valves in one table, with design, size, rating and ends. Open a valve for its full specification.",
  path: "/valves/industrial-valves/ball-valves/products",
  image: "https://pblol2.blob.core.windows.net/mars-valves/ball-valves/series90D.jpg",
});

export default function Page() {
  return <BallValvesTable />;
}
