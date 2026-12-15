import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const IMAGE = "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/e-series.webp";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Pneumatic Push-In Fittings: SPAC A & E Series",
    description: "SPAC push-in pneumatic fittings for 4 to 16 mm tube: connectors, elbows, tees, banjos, Y-pieces, flow control and hand valves, BSP and M5 threads.",
    path: "/fittings-tubing/pneumatic-fittings",
    image: IMAGE,
  }),
  twitter: { card: "summary_large_image", images: [IMAGE] },
};

export default function FittingsIndexLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
