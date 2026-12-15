import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import { familyCounts } from "@/src/app/fittings-tubing/_kit/routes";
import PipeFittingsView from "./PipeFittingsView";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "SS316 Pipe Fittings: NPT, BSPT & BSPP Threads",
  description: "Panam SS316 pipe fittings: nipples, couplings, adapters, bushings, plugs, elbows, tees, crosses and unions in NPT, BSPT, BSPP, SAE/MS and metric threads.",
  path: "/fittings-tubing/instrumentation-fittings/pipe-fittings",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/pipe-fittings/female-tee-bspp.png",
});

export default async function Page() {
  const { total, groups } = await familyCounts("pipe");
  return <PipeFittingsView total={total} groups={groups} />;
}
