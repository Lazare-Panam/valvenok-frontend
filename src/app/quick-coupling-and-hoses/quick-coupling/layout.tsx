import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const IMAGE = "https://pblol2.blob.core.windows.net/panam-images/products/quick-coupling/iso-16028";
const TITLE = "Hydraulic Quick Coupling Models: All Part Numbers";
const DESCRIPTION = "Every Panam hydraulic quick coupling: ISO-A, ISO 16028, ISO 7241A/B, ISO 5675 and screw type, carbon steel, BSPP or NPT 1/4\" to 1\". Filter and quote.";

export const metadata: Metadata = {
  ...pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/quick-coupling-and-hoses/quick-coupling", image: IMAGE }),
  twitter: { card: "summary_large_image", title: `${TITLE} | Valvenok`, description: DESCRIPTION, images: [IMAGE] },
};

export default function QuickCouplingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
