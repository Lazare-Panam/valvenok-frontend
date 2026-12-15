import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const TUBE_IMAGE =
  "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube.png";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Hiflux High Pressure Tubing, Nipples & Tooling | Valvenok",
    description:
      "Hiflux 316 stainless HP tube, 1/8\" to 1\" OD, to 6,895 bar (100,000 psi), with nipples, coning and threading tools and tube supports. OD × ID table.",
    path: "/hydrogen-cryogenic/tube",
    image: TUBE_IMAGE,
  }),
  twitter: { card: "summary_large_image", images: [TUBE_IMAGE] },
};

export default function HydrogenCryogenicTubeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
