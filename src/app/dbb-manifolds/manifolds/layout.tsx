import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "Instrument Manifolds: 2, 3 and 5-Valve",
  description: "Panam 2, 3 and 5-valve instrument manifolds for gauges and DP transmitters, 414 or 689 bar (6,000 or 10,000 psi), with pipe, flange and direct mounting.",
  path: "/dbb-manifolds/manifolds",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/5vm-cover.webp",
});

export default function DbbManifoldsManifoldsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
