import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "All IB Series Needle Valve Models",
  description: "Every Panam IB series integral bonnet needle valve in one table, 316 stainless steel, 414 bar. Filter by pattern, ends, thread and size.",
  path: "/valves/instrumentation-valves/needle-valves/ib/products",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/needle-valves/ib.jpg",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
