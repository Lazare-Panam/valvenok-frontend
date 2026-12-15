import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/instrumentation/gas-pressure-regulator" },
  title: { absolute: "Pietro Fiorentini Gas Pressure Regulators | Valvenok" },
  description:
    "Pietro Fiorentini direct-operated gas pressure regulators for transmission and distribution networks, with hydrogen-ready versions on selected models.",
  openGraph: {
    title: "Pietro Fiorentini Gas Pressure Regulators | Valvenok",
    description:
      "Pietro Fiorentini direct-operated gas pressure regulators for transmission and distribution networks, with hydrogen-ready versions on selected models.",
    type: "website",
    url: "/instrumentation/gas-pressure-regulator",
    images: [{ url: "https://pblol2.blob.core.windows.net/valvenok-images/products/gas-regulator/staflux-187.jpg", alt: "Pietro Fiorentini Staflux 187 gas pressure regulator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pietro Fiorentini Gas Pressure Regulators | Valvenok",
    images: ["https://pblol2.blob.core.windows.net/valvenok-images/products/gas-regulator/staflux-187.jpg"],
  },
};

export default function GasPressureRegulatorsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
