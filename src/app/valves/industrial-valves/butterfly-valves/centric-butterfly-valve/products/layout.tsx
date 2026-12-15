import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import { IMAGE } from "./image";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";

export const metadata: Metadata = pageMetadata({
  title: "VF-7 Centric Butterfly Valve Models & Sizes",
  description:
    "Compare VF-730A centric butterfly valve sizes 2\" to 24\" by flange, body, disc and seat, with list prices. Add to the basket or request a quote.",
  path: "/valves/industrial-valves/butterfly-valves/centric-butterfly-valve/products",
  image: IMAGE,
});

export default function ValvesIndustrialValvesButterflyValvesCentricButterflyValveProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}<RangeCopy path="/valves/industrial-valves/butterfly-valves/centric-butterfly-valve/products" /></>;
}
