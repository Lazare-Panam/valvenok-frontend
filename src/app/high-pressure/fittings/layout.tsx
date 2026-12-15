import type { Metadata } from "next";

const IMAGE =
  "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-fittings/hp-adaptor.jpg";

export const metadata: Metadata = {
  alternates: { canonical: "/high-pressure/fittings" },
  title: { absolute: "High Pressure Cone & Thread Fittings | Valvenok" },
  description:
    "Panam and Hiflux cone & thread fittings, 690 to 10,342 bar (10,000 to 150,000 psi): connectors, adapters, elbows, tees, crosses, nipples, unions and plugs.",
  twitter: { card: "summary_large_image", images: [IMAGE] },
  openGraph: {
    title: "High Pressure Cone & Thread Fittings | Valvenok",
    description: "Panam and Hiflux cone & thread fittings, 690 to 10,342 bar (10,000 to 150,000 psi): connectors, adapters, elbows, tees, crosses, nipples, unions and plugs.",
    url: "/high-pressure/fittings",
    siteName: "Valvenok",
    type: "website",
    images: [IMAGE],
  },
};

export default function HighPressureFittingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
