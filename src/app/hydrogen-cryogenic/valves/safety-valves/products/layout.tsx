import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "High Pressure Safety Valve & Rupture Disc Models",
  description:
    "All 13 Hiflux high pressure relief valves, rupture discs and safety heads, 1,000 to 60,000 psi, with UNF connections. Compare models and request a quote.",
  path: "/hydrogen-cryogenic/valves/safety-valves/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/relief-valve.png",
});

export default function SafetyValveModelsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
