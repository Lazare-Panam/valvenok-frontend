import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import { IMAGE } from "./image";

export const metadata: Metadata = pageMetadata({
  title: "VF-9A Double Eccentric Valve Models",
  description:
    "Compare VF-910A double eccentric butterfly valve sizes 2\" to 12\": CF8M body, PTFE seat, PN16, with list prices. Request a quote.",
  path: "/valves/industrial-valves/butterfly-valves/double-eccentric-butterfly-valve/products",
  image: IMAGE,
});

export default function ValvesIndustrialValvesButterflyValvesDoubleEccentricButterflyValveProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
