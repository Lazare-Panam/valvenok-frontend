import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const IMAGE = "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/relief-valve.png";

// Model list. Distinct from the parent (the selection guide) in title, H1 and purpose.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Hiflux Relief Valve & Rupture Disc Models | Valvenok",
    description:
      "All 13 Hiflux relief valves, gas relief valves, rupture discs and safety heads, 69 to 4,137 bar (1,000 to 60,000 psi), cone and thread. Specs and quotes.",
    path: "/hydrogen-cryogenic/valves/safety-valves/products",
    image: IMAGE,
  }),
  twitter: { card: "summary_large_image", images: [IMAGE] },
};

export default function SafetyValveModelsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
