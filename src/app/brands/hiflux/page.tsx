import type { Metadata } from "next";
import HifluxBrandView from "./HifluxBrandView";

// Redesigned 15 Dec 2026 in the Susin brand-page format (brands/_shared/BrandView).
const TITLE = "Hiflux High Pressure Valves, Fittings & Tubing | Valvenok";
const DESCRIPTION =
  "Hiflux high-pressure valves, cone & thread fittings to 10,342 bar (150,000 psi), manifold blocks, tubing and tooling for hydrogen, test and wellhead service.";
const IMAGE = "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/needle-valve.webp";

export const metadata: Metadata = {
  alternates: { canonical: "/brands/hiflux" },
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/brands/hiflux", siteName: "Valvenok", type: "website", images: [IMAGE] },
};

export default function HifluxBrandPage() {
  return <HifluxBrandView />;
}
