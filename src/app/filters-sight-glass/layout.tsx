import type { Metadata } from "next";

const TITLE = "Sight Glasses, Strainers & Industrial Filtration | Valvenok";
const DESCRIPTION =
  "Flanged sight glasses PN16 and PN40, DN15 to DN150, plus hydraulic filters, suction strainers and clogging indicators. Prices shown; request a quote.";
const IMAGE =
  "https://pblol2.blob.core.windows.net/valvenok-images/products/sight-glass/sight-glass-no-bg.png";

export const metadata: Metadata = {
  alternates: { canonical: "/filters-sight-glass" },
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "/filters-sight-glass",
    images: [IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

export default function SightGlassFiltrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
