import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "E-Series Push-In Pneumatic Fittings, 4–16mm",
  description:
    "SPAC E-series push-in fittings for 4 to 16 mm tube: connectors, elbows, tees, Y-pieces, banjos, flow controls and hand valves, BSP and M5. Prices in GBP.",
  path: "/fittings-tubing/pneumatic-fittings/e-series",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/e-series.webp",
});

export default function FittingsTubingPneumaticFittingsESeriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
