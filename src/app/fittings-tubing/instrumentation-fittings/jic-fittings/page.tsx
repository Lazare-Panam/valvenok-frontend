import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import { familyCounts } from "@/src/app/fittings-tubing/_kit/routes";
import JicFittingsView from "./JicFittingsView";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "JIC 37° Flare Fittings in SS316, 1/8\" to 2\"",
  description: "Panam SS316 37° JIC flare fittings, 1/8\" to 2\": connectors, unions, swivel and bulkhead fittings, elbows, tees, adapters, sleeves, caps and plugs.",
  path: "/fittings-tubing/instrumentation-fittings/jic-fittings",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/jic/flare/male-connector-jic.jpg",
});

export default async function Page() {
  const { total, groups } = await familyCounts("jic");
  return <JicFittingsView total={total} groups={groups} />;
}
