import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";

export const metadata: Metadata = pageMetadata({
  title: "JIC Adapters & Reducers, 37° Flare SS316 | Valvenok",
  description:
    "316 stainless steel 37° flared JIC adapters, reducers and sleeves in NPT, BSPT, BSPP, SAE/MS and metric threads. Filter by size and request a quote.",
  path: "/fittings-tubing/instrumentation-fittings/jic-fittings/adapters-reducers",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/jic/flare/reducing-adaptors.jpg",
});

export default function AdaptersReducersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}<RangeCopy path="/fittings-tubing/instrumentation-fittings/jic-fittings/adapters-reducers" /></>;
}
