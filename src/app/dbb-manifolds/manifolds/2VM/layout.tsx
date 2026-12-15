import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "2-Valve Manifolds for Gauges & Transmitters",
  description: "Panam 2-valve manifolds with one block and one vent, in nine body materials, 414 or 689 bar (6,000 or 10,000 psi), with NPT, BSPT, BSPP, M20 and tube ends.",
  path: "/dbb-manifolds/manifolds/2VM",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/valve-manifolds/2VM/2VM-1.jpg",
});

export default function DbbManifoldsManifolds2vmLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
