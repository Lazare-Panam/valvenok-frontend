import type { Metadata } from "next";

const TITLE = "Hiflux High Pressure Fittings & Manifold Blocks | Valvenok";
const DESCRIPTION =
  "27 Hiflux high pressure fitting lines: fittings, accessories, manifold blocks and tube caps, 1,034 to 10,342 bar (15,000 to 150,000 psi).";
const IMAGE =
  "https://pblol2.blob.core.windows.net/hiflux/updated%20images/images/rf.jpeg";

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
  // Range copy is rendered by page.tsx, so it stays off the model pages ([id]).
  return <>{children}</>;
}
