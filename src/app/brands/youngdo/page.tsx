import type { Metadata } from "next";
import YoungdoBrandView from "./YoungdoBrandView";

// Redesigned 15 Dec 2026 in the Susin brand-page format (brands/_shared/BrandView).
const TITLE = "Youngdo Hydrogen, LPG & Gas Cylinder Valves | Valvenok";
const DESCRIPTION =
  "Youngdo hydrogen cylinder valves to 700 bar (70 MPa), LPG cylinder valves and OPDs, and industrial gas valves. Threads, pressures and approvals by model.";
const IMAGE = "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/HE-700.png";

export const metadata: Metadata = {
  alternates: { canonical: "/brands/youngdo" },
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/brands/youngdo", siteName: "Valvenok", type: "website", images: [IMAGE] },
};

export default function YoungdoBrandPage() {
  return <YoungdoBrandView />;
}
