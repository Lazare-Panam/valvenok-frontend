import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

const IMAGE = "https://pblol2.blob.core.windows.net/panam-images/products/pipe-fittings/TUBE_PLUG.jpg";
const meta = pageMetadata({
  title: "High Pressure Pipe Plugs & Caps, SS 316",
  description: 'Panam SS 316 high pressure hex plugs, tube plugs and pipe caps, NPT, ISO parallel and 37° JIC, 690 to 1,034 bar (10,000 to 15,000 psi), 1/8" to 2".',
  path: "/high-pressure/pipe-fittings/end-connections",
  image: IMAGE,
});
export const metadata: Metadata = { ...meta, twitter: { card: "summary_large_image", images: [IMAGE] } };

export default function EndConnectionsLayout({ children }: { children: React.ReactNode }) {
  // Range copy is rendered by page.tsx, so it stays off the part pages ([id]).
  return <>{children}</>;
}
