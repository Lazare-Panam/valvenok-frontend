import type { Metadata } from "next";
import PietroFiorentiniBrandView from "./PietroFiorentiniBrandView";

// Redesigned 15 Dec 2026 in the Susin brand-page format (brands/_shared/BrandView).
const TITLE = "Pietro Fiorentini Gas Valves & Regulators | Valvenok";
const DESCRIPTION =
  "Pietro Fiorentini Deltaflux control ball valve, BF 31 and BF 32 gas butterfly valves and gas pressure regulators to 250 bar, with hydrogen-ready models.";
const IMAGE = "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/ball-valves/deltaflux.jpg";

export const metadata: Metadata = {
  alternates: { canonical: "/brands/pietro-fiorentini" },
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/brands/pietro-fiorentini", siteName: "Valvenok", type: "website", images: [IMAGE] },
};

export default function PietroFiorentiniBrandPage() {
  return <PietroFiorentiniBrandView />;
}
