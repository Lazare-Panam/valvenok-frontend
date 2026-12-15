import type { Metadata } from "next";
import ValueValvesBrandView from "./ValueValvesBrandView";

// Redesigned 15 Dec 2026 in the Susin brand-page format (brands/_shared/BrandView).
const TITLE = "Value Valves: Triple Offset & Centric Butterfly | Valvenok";
const DESCRIPTION =
  "Value Valves triple offset, double eccentric, centric, lined, cryogenic, marine, AWWA and damper butterfly valves, DN 40 to DN 2600, with catalogues.";
const IMAGE = "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/butter-val.jpg";

export const metadata: Metadata = {
  alternates: { canonical: "/brands/value-valves" },
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/brands/value-valves", siteName: "Valvenok", type: "website", images: [IMAGE] },
};

export default function ValueValvesBrandPage() {
  return <ValueValvesBrandView />;
}
