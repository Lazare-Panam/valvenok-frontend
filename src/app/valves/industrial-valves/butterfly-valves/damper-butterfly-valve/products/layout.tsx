import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import { IMAGE } from "./data";

export const metadata: Metadata = pageMetadata({
  title: "VF-3 Damper Valve Models",
  description:
    "Compare VF-3 butterfly damper valve models: 14\" to 96\", up to 1093°C, short and long body flange. Request a quote.",
  path: "/valves/industrial-valves/butterfly-valves/damper-butterfly-valve/products",
  image: IMAGE,
});

export default function ValvesIndustrialValvesButterflyValvesDamperButterflyValveProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
