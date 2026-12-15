import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";

export const metadata: Metadata = pageMetadata({
  title: "JIC Plugs & Caps — 37° Flare Tube Caps, SS316 | Valvenok",
  description:
    "316 stainless steel 37° flared JIC tube caps, cap assemblies and tube plugs for closing off JIC flare lines. Filter by size and request a quote today.",
  path: "/fittings-tubing/instrumentation-fittings/jic-fittings/plugs",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/jic/flare/tube-plug.jpg",
});

export default function PlugsCapsNutsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}<RangeCopy path="/fittings-tubing/instrumentation-fittings/jic-fittings/plugs" /></>;
}
