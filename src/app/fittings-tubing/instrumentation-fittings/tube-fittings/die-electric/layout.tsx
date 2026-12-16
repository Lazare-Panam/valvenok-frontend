import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/fittings-tubing/instrumentation-fittings/tube-fittings/die-electric" },
  title: { absolute: "Dielectric Tube Fittings & Thread Sealing Gaskets | Valvenok" },
  description:
    "Stainless steel dielectric tube fittings for electrical isolation, plus precision sealing gaskets for parallel and internal threads. Request a quote.",
  openGraph: {
    title: "Dielectric Tube Fittings & Thread Sealing Gaskets | Valvenok",
    description:
      "Stainless steel dielectric tube fittings for electrical isolation, plus precision sealing gaskets for parallel and internal threads. Request a quote.",
    type: "website",
    images: ["https://pblol2.blob.core.windows.net/panam-images/products/tube-fittings/dielectric-fittings.jpg"],
  },
};

export default function DielectricGasketLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
