import type { Metadata } from "next";

const TITLE = "Industrial Gas Cylinder Valves: 75 Youngdo Models | Valvenok";
const DESCRIPTION =
  "All 75 Youngdo industrial gas cylinder valves in one table: BS 341, DIN 477, CGA, acetylene, chlorine and tube trailer models to 250 bar.";
const IMAGE =
  "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/NH-03BBN.png";

export const metadata: Metadata = {
  alternates: { canonical: "/hydrogen-cryogenic/industrial-gas/products" },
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

export default function IndustrialGasProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Range copy is rendered by page.tsx, so it stays off the model pages ([id]).
  return <>{children}</>;
}