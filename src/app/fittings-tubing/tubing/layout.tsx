import type { Metadata } from "next";

const TITLE = "Seamless Tubing: SS 316, Duplex, Inconel & More | Valvenok";
const DESCRIPTION =
  "Seamless instrumentation tubing from Panam and Hiflux in 13 materials, imperial and metric sizes, standard and high pressure. Compare and request a quote.";
const IMAGE =
  "https://pblol2.blob.core.windows.net/valvenok-images/valvenok-new-logo.jpeg";

export const metadata: Metadata = {
  alternates: { canonical: "/fittings-tubing/tubing" },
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

export default function TubingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
