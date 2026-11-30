import type { Metadata } from "next";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";

const TITLE = "Hiflux High Pressure Fittings & Manifold Blocks | Valvenok";
const DESCRIPTION =
  "27 Hiflux high pressure fittings, accessories, manifold blocks and tube caps rated 15,000 to 150,000 psi. Certification varies by product.";
const IMAGE =
  "https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png";

// Section C (Option C, 30 Nov 2026): hiflux.uk.com owns Hiflux product searches, so this
// model list stays live for ordering but points Google at the matching hiflux.uk.com page.
export const metadata: Metadata = {
  alternates: { canonical: "https://www.hiflux.uk.com/products/high-pressure-fittings" },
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

export default function HifluxFittingsCatalogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}<RangeCopy path="/hydrogen-cryogenic/fittings/products" /></>;
}
