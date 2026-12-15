import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "SB Series Square Body Needle Valves",
  description: "Panam SB square body needle and block & bleed valves in 316 stainless steel, 414 bar (6,000 psi), hard or soft seat, with tube OD and threaded ends.",
  path: "/valves/instrumentation-valves/needle-valves/sb",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/sb.webp",
});

export default function ValvesInstrumentationValvesNeedleValvesSbLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
