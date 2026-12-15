import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "HB Series Hex Body Needle Valves",
  description: "Panam HB hex body needle and block & bleed valves in 316 stainless steel, 414 bar (6,000 psi), hard or soft seat, FF, MF and MM ends from 1/8\" to 1\".",
  path: "/valves/instrumentation-valves/needle-valves/hb",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/hb.webp",
});

export default function ValvesInstrumentationValvesNeedleValvesHbLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
