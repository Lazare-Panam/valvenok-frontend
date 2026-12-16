import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "All HB Series Needle Valve Models",
  description: "Every Panam HB series hex body needle and block & bleed valve in one table, 316 stainless steel, 414 bar. Filter by type, seat, ends and size.",
  path: "/valves/instrumentation-valves/needle-valves/hb/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/hb.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
