import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import ControlValvesView from "./ControlValvesView";

export const metadata: Metadata = pageMetadata({
  title: "VSI Atlas Severe Service Control Valves | Valvenok",
  description:
    "VSI Atlas 15, Atlas 21 and Atlas 32 severe service control valves for demanding process conditions. Supplied by Valvenok, UK. Request a quote.",
  path: "/valves/industrial-valves/control-valves",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/Atlas-21.png",
});

export default function ControlValvesPage() {
  return <ControlValvesView />;
}
