import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const IMAGE = "https://pblol2.blob.core.windows.net/panam-images/products/quick-coupling/iso-a";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Hydraulic Quick Couplings: ISO-A, ISO 16028, 7241",
    description: "Panam hydraulic quick couplings: ISO-A, ISO 16028, ISO 7241A/B, ISO 5675 and screw type, carbon steel, BSPP and NPT 1/4\" to 1\". Each part has a page.",
    path: "/quick-coupling-and-hoses",
    image: IMAGE,
  }),
  twitter: { card: "summary_large_image", images: [IMAGE] },
};

export default function QuickCouplingIndexLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
