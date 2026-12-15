import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import { familyCounts } from "@/src/app/fittings-tubing/_kit/routes";
import WeldFittingsView from "./WeldFittingsView";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "SS316 Tube Socket Weld Fittings with NPT Ends",
  description: "Panam SS316 tube socket weld connectors, elbows and tees with NPT threads, for 1/8\" to 2\" and 6 to 38 mm tube. Every model with its own page.",
  path: "/fittings-tubing/instrumentation-fittings/weld-fittings",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/weld-fittings/elbow-weld.jpg",
});

export default async function Page() {
  const { total, groups } = await familyCounts("weld");
  return <WeldFittingsView total={total} groups={groups} />;
}
