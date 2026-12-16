import type { Metadata } from "next";
import { ListRoute, subTypeListMetadata } from "@/src/app/fittings-tubing/_kit/routes";

// All models table for this sub-type (level 4); each part number opens its own page.
export const revalidate = 3600;

export const metadata: Metadata = subTypeListMetadata("pipe", "nipples-couplings", "https://pblol2.blob.core.windows.net/valvenok-images/products/pipe-fittings/hex-nipples-bspp-x-bspp-png.png");

export default function Page() {
  return <ListRoute fam="pipe" group="nipples-couplings" />;
}
