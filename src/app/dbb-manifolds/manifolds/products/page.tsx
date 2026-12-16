// All models table (level 4): every part number of the range, each linked to its own page.
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import ModelsView from "@/src/app/valves/instrumentation-valves/_kit/ModelsView";
import { LIST, ROWS } from "../models";

export const metadata: Metadata = pageMetadata({
  title: "All 2, 3 & 5-Valve Manifold Models",
  description: "Every Panam 2, 3 and 5-valve instrument manifold in one table, up to 689 bar (10,000 psi). Filter by size, connection, mounting and pressure.",
  path: "/dbb-manifolds/manifolds/products",
  image: LIST.image,
});

export default function Page() {
  return <ModelsView config={LIST} rows={ROWS} base="/dbb-manifolds/manifolds" category="Instrument Manifolds" />;
}
