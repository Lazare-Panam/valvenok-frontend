import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "High Pressure Tube Supports, Hiflux STS 316",
  description: "Hiflux STS 316 high pressure tube supports in 1, 2 and 3-line versions for 1/4\" to 9/16\" OD tube, to secure test rig and high pressure tube runs.",
  path: "/high-pressure/tubing/tube-supports",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube-support.png",
});

export default function TubeSupportsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
