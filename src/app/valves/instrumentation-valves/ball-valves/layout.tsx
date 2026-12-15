import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "Instrumentation Ball Valves: 2-Way, 3-Way",
  description: "Panam 316 stainless steel ball valves: 2-way to 689 bar (10,000 psi), 3-way to 414 bar (6,000 psi) and high bore, with tube, NPT, ISO and metric ends.",
  path: "/valves/instrumentation-valves/ball-valves",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/ball-valves/PBV-2-S-04-FF-1.png",
});

export default function ValvesInstrumentationValvesBallValvesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
