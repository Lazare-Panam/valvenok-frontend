import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import { familyCounts } from "@/src/app/fittings-tubing/_kit/routes";
import InstrumentationFittingsView from "./InstrumentationFittingsView";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "SS316 Instrumentation Fittings: Tube, Pipe & JIC",
  description: "Panam SS316 tube, pipe, JIC flare and weld fittings and swivel gauge adaptors for instrument lines, in NPT, BSPT, BSPP, SAE/MS and metric threads.",
  path: "/fittings-tubing/instrumentation-fittings",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/tube-fittings/Bulkhead-Connector.jpg",
});

export default async function Page() {
  const [tube, pipe, jic, weld, sga] = await Promise.all((["tube", "pipe", "jic", "weld", "sga"] as const).map((k) => familyCounts(k)));
  return <InstrumentationFittingsView c={{ tube: tube.total, pipe: pipe.total, jic: jic.total, weld: weld.total, sga: sga.total }} />;
}
