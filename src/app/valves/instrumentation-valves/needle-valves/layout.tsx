import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "Instrumentation Needle Valves to 1,379 bar",
  description: "Panam IB, HB, HP and SB needle valves in 316 stainless steel, 414 to 1,379 bar (6,000 to 20,000 psi), with block & bleed versions. Quotes from our UK team.",
  path: "/valves/instrumentation-valves/needle-valves",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/needle-valves/hp-no-bg.png",
});

export default function ValvesInstrumentationValvesNeedleValvesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
