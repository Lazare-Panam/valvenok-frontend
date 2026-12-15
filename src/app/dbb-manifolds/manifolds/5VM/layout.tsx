import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "5-Valve Manifolds for DP Transmitters",
  description: "Panam 5-valve manifolds in 316 stainless steel: two blocks, equalising and two vent valves to calibrate DP transmitters in place, to 689 bar (10,000 psi).",
  path: "/dbb-manifolds/manifolds/5VM",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/5vm-cover.webp",
});

export default function DbbManifoldsManifolds5vmLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
