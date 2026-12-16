import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "All Instrumentation Ball Valve Models",
  description: "Every Panam 316 stainless steel instrumentation ball valve in one table. Filter by series, pattern, ends, thread, size and handle colour.",
  path: "/valves/instrumentation-valves/ball-valves/products",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/ball-valves/PBV-2-S-04-FF-1.png",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
