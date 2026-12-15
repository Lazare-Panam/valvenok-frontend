import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const IMAGE = "https://pblol2.blob.core.windows.net/spac-images/products/tubing/tubing-spac.png";
const TITLE = "Pneumatic Tubing: PU Tube, Recoil & Anti-Spark";
const DESCRIPTION = "SPAC polyurethane air tube, 4 to 16 mm OD, on 50 to 1,000 m rolls, plus recoil hoses and anti-spark tube. Shop prices on every part, or ask for a quote.";

export const metadata: Metadata = {
  ...pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/fittings-tubing/pneumatic-tubing", image: IMAGE }),
  twitter: { card: "summary_large_image", title: `${TITLE} | Valvenok`, description: DESCRIPTION, images: [IMAGE] },
};

export default function PneumaticTubingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
