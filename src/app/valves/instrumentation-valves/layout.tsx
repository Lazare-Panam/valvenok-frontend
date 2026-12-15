import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "Instrumentation Valves: Needle, Ball & Check",
  description: "Panam 316 stainless steel needle, ball, check and relief valves to 1,379 bar (20,000 psi), plus DBB valves and manifolds. Specs for every part number.",
  path: "/valves/instrumentation-valves",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/needle-valves/hp-no-bg.png",
});

export default function ValvesInstrumentationValvesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
