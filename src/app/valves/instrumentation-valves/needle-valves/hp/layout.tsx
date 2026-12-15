import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "HP Series High Pressure Needle Valves",
  description: "Panam HP forged needle valves rated 689 bar (10,000 psi) and 1,379 bar (20,000 psi): straight, angle, 3-way and manifold patterns, NPT, ISO and metric.",
  path: "/valves/instrumentation-valves/needle-valves/hp",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/hp.webp",
});

export default function ValvesInstrumentationValvesNeedleValvesHpLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
