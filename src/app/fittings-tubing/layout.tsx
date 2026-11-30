import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "Tubing & Fittings: Instrumentation & High Pressure",
  description:
    "Instrumentation tubing, SS316 tube, pipe, flare and weld fittings, high pressure fittings to 150,000 psi, tri-clamp and pneumatic fittings. UK supply.",
  path: "/fittings-tubing",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/tubing/hero-tubing.jpg",
});

export default function FittingsTubingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
