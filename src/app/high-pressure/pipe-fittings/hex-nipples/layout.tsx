import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const IMAGE = "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/hex-nipples.jpg";
const meta = pageMetadata({
  title: "High Pressure Hex Nipples, SS 316 Pipe Fittings",
  description: 'Panam SS 316 high pressure hex nipples: equal, reducing, swivel and thread-changing, NPT, BSPP and 37° JIC, 690 to 1,034 bar (10,000 to 15,000 psi).',
  path: "/high-pressure/pipe-fittings/hex-nipples",
  image: IMAGE,
});
export const metadata: Metadata = { ...meta, twitter: { card: "summary_large_image", images: [IMAGE] } };

export default function PipeNippleLayout({ children }: { children: React.ReactNode }) {
  // Range copy is rendered by page.tsx, so it stays off the part pages ([id]).
  return <>{children}</>;
}
