import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "All HP Series Needle Valve Models",
  description: "Every Panam HP series high pressure needle valve in one table, 689 and 1,379 bar. Filter by pressure, pattern, ends, thread and size.",
  path: "/valves/instrumentation-valves/needle-valves/hp/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/hp.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
