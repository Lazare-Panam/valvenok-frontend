import type { Metadata } from "next";

const TITLE = "Industrial Gas Cylinder Valves: How to Choose | Valvenok";
const DESCRIPTION =
  "Choose a Youngdo industrial gas cylinder valve by outlet standard (CGA, BS 341, DIN 477), inlet thread and pressure. RPVs to ISO 15996, up to 250 bar.";
const IMAGE =
  "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YOC-2820.png";

export const metadata: Metadata = {
  alternates: { canonical: "/hydrogen-cryogenic/industrial-gas" },
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", images: [IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE] },
};

export default function IndustrialGasValvesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
