import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "All 2-Valve Manifold Models",
  description: "Every Panam 2-valve instrument manifold in one table. Filter by material, mounting, size, connection, configuration and pressure.",
  path: "/dbb-manifolds/manifolds/2VM/products",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/valve-manifolds/2VM/2VM-1.jpg",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
