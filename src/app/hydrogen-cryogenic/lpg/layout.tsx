import type { Metadata } from "next";

const TITLE = "LPG Cylinder Valves & OPD Devices: Guide | Valvenok";
const DESCRIPTION =
  "How to choose a Youngdo LPG cylinder valve, OPD or piping valve, with all 20 models in bar. Approvals (KGS, KS, UL 2227) vary by model; UK use on request.";
const IMAGE =
  "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2821.png";

export const metadata: Metadata = {
  alternates: { canonical: "/hydrogen-cryogenic/lpg" },
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    images: [IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

export default function LPGValvesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
