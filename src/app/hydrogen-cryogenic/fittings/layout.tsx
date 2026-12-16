import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const IMAGE = "https://pblol2.blob.core.windows.net/hiflux/updated%20images/images/rf.jpeg";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Hydrogen & High Pressure Fittings | Valvenok",
    description:
      "Hydrogen and high pressure fittings to 10,342 bar (150,000 psi): cone & thread and pipe fittings, manifold blocks, nipples, glands. Panam and Hiflux.",
    path: "/hydrogen-cryogenic/fittings",
    image: IMAGE,
  }),
  twitter: { card: "summary_large_image", images: [IMAGE] },
};

export default function HydrogenFittingsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
