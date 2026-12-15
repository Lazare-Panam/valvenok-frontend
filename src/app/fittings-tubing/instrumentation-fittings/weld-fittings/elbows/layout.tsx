import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";

export const metadata: Metadata = pageMetadata({
  title: "Tube Socket Weld Elbows, SS316 Male & Female | Valvenok",
  description:
    "SS316 male and female weld elbows with a tube socket weld (TSW) end and an NPT threaded end, for permanent changes of direction in instrumentation tubing.",
  path: "/fittings-tubing/instrumentation-fittings/weld-fittings/elbows",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/weld-fittings/elbow-weld.jpg",
});

export default function WeldFittingElbowsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}<RangeCopy path="/fittings-tubing/instrumentation-fittings/weld-fittings/elbows" /></>;
}
