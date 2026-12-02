import type { Metadata } from "next";

// The listing must canonicalise to itself (not the /high-pressure/fittings
// landing page it would otherwise inherit from the parent layout).
export const metadata: Metadata = {
  alternates: { canonical: "/high-pressure/fittings/products" },
  title: { absolute: "High Pressure Fittings Catalogue — Panam & Hiflux | Valvenok" },
  description:
    "High pressure and hydrogen fittings in 316 stainless, up to 150,000 psi. Panam and Hiflux elbows, tees, unions and adapters, 1/8\" to 1\". UK stock.",
  openGraph: {
    title: "High Pressure Fittings Catalogue — Panam & Hiflux | Valvenok",
    description: "High pressure and hydrogen fittings in 316 stainless, up to 150,000 psi. Panam and Hiflux elbows, tees, unions and adapters, 1/8\" to 1\". UK stock.",
    url: "/high-pressure/fittings/products",
    siteName: "Valvenok",
    type: "website",
  },
};

export default function HighPressureFittingsProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
