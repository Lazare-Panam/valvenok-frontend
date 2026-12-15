import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const IMAGE = "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/male-elbow-hp.png";
const meta = pageMetadata({
  title: "High Pressure Pipe Elbows, SS 316 Threaded",
  description: 'Panam SS 316 high pressure male, female, street and swivel elbows, NPT or BSPP, 690 to 1,034 bar (10,000 to 15,000 psi), 1/8" to 1 1/2". Request a quote.',
  path: "/high-pressure/pipe-fittings/elbows",
  image: IMAGE,
});
export const metadata: Metadata = { ...meta, twitter: { card: "summary_large_image", images: [IMAGE] } };

export default function PipeElbowLayout({ children }: { children: React.ReactNode }) {
  // Range copy is rendered by page.tsx, so it stays off the part pages ([id]).
  return <>{children}</>;
}
