import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import { familyCounts } from "@/src/app/fittings-tubing/_kit/routes";
import TubeFittingsView from "./TubeFittingsView";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "SS316 Tube Fittings: Twin Ferrule, Inch & Metric",
  description: "Panam SS316 twin-ferrule tube fittings, 1/16\" to 2\" and 2 to 50 mm: connectors, elbows, tees, adapters, unions, reducers, plugs and ferrules.",
  path: "/fittings-tubing/instrumentation-fittings/tube-fittings",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/tube-fittings/union-cross.png",
});

export default async function Page() {
  const { total, groups } = await familyCounts("tube");
  return <TubeFittingsView total={total} groups={groups} />;
}
