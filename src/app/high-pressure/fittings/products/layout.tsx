import type { Metadata } from "next";
import { metaWithImage } from "../_shared/partNames";

// The listing canonicalises to itself (not the /high-pressure/fittings section page).
export const metadata: Metadata = metaWithImage({
  title: "High Pressure Fittings Catalogue, Panam & Hiflux",
  description:
    "All Panam and Hiflux cone & thread fittings in 316 stainless, 690 to 10,342 bar (10,000 to 150,000 psi), 1/8\" to 1\". Every part has its own page.",
  path: "/high-pressure/fittings/products",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-fittings/hp-adaptor.jpg",
});

export default function HighPressureFittingsProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
