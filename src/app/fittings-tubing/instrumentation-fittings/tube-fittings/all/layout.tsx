import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "All SS316 Tube Fittings: Every Panam Model",
  description:
    "Every Panam SS316 twin-ferrule tube fitting in one list: connectors, elbows, tees, adapters, unions, reducers, plugs, caps and ferrules. Filter, then quote.",
  path: "/fittings-tubing/instrumentation-fittings/tube-fittings/all",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/tube-fittings/union-cross.png",
});

export default function TubeFittingsAllLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
