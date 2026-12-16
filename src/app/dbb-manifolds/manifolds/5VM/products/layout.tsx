import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "All 5-Valve Manifold Models",
  description: "Every Panam 5-valve instrument manifold in one table. Filter by mounting, size, connection, drain or vent and pressure.",
  path: "/dbb-manifolds/manifolds/5VM/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/5vm-cover.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
