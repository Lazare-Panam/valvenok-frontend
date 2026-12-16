import type { Metadata } from "next";
import { ListRoute, subTypeListMetadata } from "@/src/app/fittings-tubing/_kit/routes";

// All models table for this sub-type (level 4); each part number opens its own page.
export const revalidate = 3600;

export const metadata: Metadata = subTypeListMetadata("tube", "weld-gauge", "https://pblol2.blob.core.windows.net/panam-images/products/tube-fittings/male-pipe-weld-connector.jpg");

export default function Page() {
  return <ListRoute fam="tube" group="weld-gauge" />;
}
