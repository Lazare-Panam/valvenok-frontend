import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "IB Series Integral Bonnet Needle Valves",
  description: "Panam IB integral bonnet needle valves in 316 stainless steel, 414 bar (6,000 psi), straight or angle, with tube OD, NPT, ISO and metric ends.",
  path: "/valves/instrumentation-valves/needle-valves/ib",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/needle-valves/ib.jpg",
});

export default function ValvesInstrumentationValvesNeedleValvesIbLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
