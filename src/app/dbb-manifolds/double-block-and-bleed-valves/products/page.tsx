// All models table (level 4): every part number of the range, each linked to its own page.
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { LIST, ROWS } from "../models";

export const metadata: Metadata = pageMetadata({
  title: "All Double Block & Bleed Valve Models",
  description: "Every Panam PDBB double block and bleed valve in one table: flange to pipe, flange to flange and pipe to pipe, 316 stainless steel. Filter and open a model.",
  path: "/dbb-manifolds/double-block-and-bleed-valves/products",
  image: LIST.image,
});

export default function Page() {
  return <ModelsView config={LIST} rows={ROWS} base="/dbb-manifolds/double-block-and-bleed-valves" category="Double Block & Bleed Valves" />;
}
