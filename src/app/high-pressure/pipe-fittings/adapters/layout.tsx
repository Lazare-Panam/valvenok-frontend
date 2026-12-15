import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const IMAGE = "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/adapters.jpg";
const meta = pageMetadata({
  title: "High Pressure Pipe Adapters, SS 316 NPT & BSPP",
  description: 'Panam SS 316 high pressure size adapters, NPT to NPT and BSPP to BSPP, 690 to 1,034 bar (10,000 to 15,000 psi), 1/8" to 1". Every part has its own page.',
  path: "/high-pressure/pipe-fittings/adapters",
  image: IMAGE,
});
export const metadata: Metadata = { ...meta, twitter: { card: "summary_large_image", images: [IMAGE] } };

export default function PipeAdapterLayout({ children }: { children: React.ReactNode }) {
  // Range copy is rendered by page.tsx, so it stays off the part pages ([id]).
  return <>{children}</>;
}
