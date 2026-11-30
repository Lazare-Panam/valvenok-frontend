import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "High Pressure Safety Valves & Rupture Discs | Valvenok",
    description:
      "Hiflux high pressure safety and relief valves to 60,000 psi and rupture discs with safety heads, for hydrogen, test rigs and hydraulics. Request a quote.",
    path: "/hydrogen-cryogenic/valves/safety-valves",
    image: "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/relief-valve.png",
  }),
  keywords: [
    "high pressure safety valve",
    "high pressure relief valve",
    "rupture disc",
    "bursting disc",
    "safety head",
    "hydrogen relief valve",
  ],
};

export default function HighPressureSafetyValvesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
