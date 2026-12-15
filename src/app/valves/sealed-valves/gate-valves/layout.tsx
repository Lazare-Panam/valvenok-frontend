import type { Metadata } from "next";

const TITLE = "Bellows Sealed Gate Valves | Valvenok";
const DESCRIPTION =
  "DIN and ANSI bellows sealed gate valves: an auto-welded metal bellows with packing backup stops stem leakage on hazardous media. View models and get a quote.";
const IMAGE =
  "https://pblol2.blob.core.windows.net/valvenok-images/products/sealed-valves/ansi-standard-bellows-sealed-gate-valve.jpg";

export const metadata: Metadata = {
  alternates: { canonical: "/valves/sealed-valves/gate-valves" },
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
    images: [IMAGE],
  },
};

export default function BellowsSealedGateValveInfoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}