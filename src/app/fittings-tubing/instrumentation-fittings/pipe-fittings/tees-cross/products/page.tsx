import type { Metadata } from "next";
import { ListRoute, subTypeListMetadata } from "@/src/app/fittings-tubing/_kit/routes";

// All models table for this sub-type (level 4); each part number opens its own page.
export const revalidate = 3600;

export const metadata: Metadata = subTypeListMetadata("pipe", "tees-cross", "https://pblol2.blob.core.windows.net/panam-images/products/pipe-fittings/female-tee-bspp.png");

export default function Page() {
  return <ListRoute fam="pipe" group="tees-cross" />;
}
