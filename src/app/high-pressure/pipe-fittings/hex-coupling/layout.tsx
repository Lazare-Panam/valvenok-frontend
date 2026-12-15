import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const IMAGE = "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/hex-coupling.png";
const meta = pageMetadata({
  title: "High Pressure Hex Couplings & Reducing Couplings",
  description: 'Panam SS 316 high pressure hex couplings and reducing hex couplings, NPT and ISO parallel, 690 to 1,034 bar (10,000 to 15,000 psi), 1/8" to 1".',
  path: "/high-pressure/pipe-fittings/hex-coupling",
  image: IMAGE,
});
export const metadata: Metadata = { ...meta, twitter: { card: "summary_large_image", images: [IMAGE] } };

export default function PipeCouplingLayout({ children }: { children: React.ReactNode }) {
  // Range copy is rendered by page.tsx, so it stays off the part pages ([id]).
  return <>{children}</>;
}
