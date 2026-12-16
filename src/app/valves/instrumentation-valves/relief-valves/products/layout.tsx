import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "All Instrumentation Relief Valve Models",
  description: "Every Panam RVL, RVH and PRVH relief valve in one table. Filter by series, spring range, ends, thread and size, then open the part number.",
  path: "/valves/instrumentation-valves/relief-valves/products",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/reflief-valves/relief-no-bg.png",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
