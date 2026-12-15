import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const IMAGE = "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/female-tee.png";
const meta = pageMetadata({
  title: "High Pressure Pipe Tees & Crosses, SS 316",
  description: 'Panam SS 316 high pressure female, male and swivel union tees and female crosses, NPT and ISO parallel, 690 to 1,034 bar (10,000 to 15,000 psi).',
  path: "/high-pressure/pipe-fittings/tees-cross",
  image: IMAGE,
});
export const metadata: Metadata = { ...meta, twitter: { card: "summary_large_image", images: [IMAGE] } };

export default function PipeTeeCrossLayout({ children }: { children: React.ReactNode }) {
  // Range copy is rendered by page.tsx, so it stays off the part pages ([id]).
  return <>{children}</>;
}
