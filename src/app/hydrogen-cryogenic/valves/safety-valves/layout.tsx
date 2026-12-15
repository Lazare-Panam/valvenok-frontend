import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const IMAGE = "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/relief-valve.png";

// Selection guide (relief valve vs rupture disc, liquid vs gas, set pressure, design code).
// The model list is ./products, with its own title.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "High Pressure Safety Valves: How to Choose | Valvenok",
    description:
      "Relief valve or rupture disc? Liquid or gas? How to pick a set pressure and design code. Hiflux range 69 to 4,137 bar (1,000 to 60,000 psi).",
    path: "/hydrogen-cryogenic/valves/safety-valves",
    image: IMAGE,
  }),
  twitter: { card: "summary_large_image", images: [IMAGE] },
};

export default function HighPressureSafetyValvesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
