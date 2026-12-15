import type { Metadata } from "next";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";

const TITLE = "Youngdo LPG Cylinder Valve Models: 20 to Compare | Valvenok";
const DESCRIPTION =
  "All 20 Youngdo LPG cylinder valves, OPD devices and piping valves in one table, pressures in bar. Approvals (KGS, KS, UL 2227) vary by model.";
const IMAGE =
  "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2821.png";

export const metadata: Metadata = {
  alternates: { canonical: "/hydrogen-cryogenic/lpg/products" },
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

export default function LPGProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}<RangeCopy path="/hydrogen-cryogenic/lpg/products" /></>;
}
