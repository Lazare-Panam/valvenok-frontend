import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "Instrumentation Relief Valves to 1,034 bar",
  description: "Panam RVL, RVH and PRVH relief valves in 316 stainless steel, set from 3.4 to 1,034 bar (50 to 15,000 psi), with NPT, BSPT, BSPP and tube ends.",
  path: "/valves/instrumentation-valves/relief-valves",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/reflief-valves/relief-no-bg.png",
});

export default function ValvesInstrumentationValvesReliefValvesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
