import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "PCV Instrumentation Check Valves, 316 SS",
  description: "Panam PCV inline check valves in 316 stainless steel, 414 bar (6,000 psi), with tube OD, female and male NPT ends from 1/8\" to 1\". Cracking pressure to order.",
  path: "/valves/instrumentation-valves/check-valves",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/check-valves/c1.png",
});

export default function ValvesInstrumentationValvesCheckValvesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
