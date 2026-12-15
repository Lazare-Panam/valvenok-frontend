import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Title ≤ 60 and description ≤ 160 characters, product photo as the sharing image.
export const metadata: Metadata = pageMetadata({
  title: "3-Valve Manifolds for DP Transmitters",
  description: "Panam 3-valve manifolds in 316 stainless steel with two blocks and an equalising valve for DP transmitters, 414 or 689 bar (6,000 or 10,000 psi).",
  path: "/dbb-manifolds/manifolds/3VM",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/3vm-cover.webp",
});

export default function DbbManifoldsManifolds3vmLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
