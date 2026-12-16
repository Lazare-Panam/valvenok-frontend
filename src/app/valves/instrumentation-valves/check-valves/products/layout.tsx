import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "All PCV Check Valve Models",
  description: "Every Panam PCV instrumentation check valve in one table, 316 stainless steel, 414 bar (6,000 psi). Filter by inlet, outlet and size.",
  path: "/valves/instrumentation-valves/check-valves/products",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/check-valves/c1.png",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
