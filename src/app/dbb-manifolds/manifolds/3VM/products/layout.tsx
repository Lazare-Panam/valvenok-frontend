import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "All 3-Valve Manifold Models",
  description: "Every Panam 3-valve instrument manifold in one table. Filter by mounting, size, connection, drain or vent and pressure.",
  path: "/dbb-manifolds/manifolds/3VM/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/3vm-cover.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
