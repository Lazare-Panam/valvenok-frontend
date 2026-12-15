import type { Metadata } from "next";
import MarsBrandView from "./MarsBrandView";

// Redesigned 15 Dec 2026 in the Susin brand-page format (brands/_shared/BrandView).
const TITLE = "Mars Ball Valves: 17 Series, UK Stock | Valvenok";
const DESCRIPTION =
  "Mars stainless ball valves: 1, 2 and 3-piece, multi-way, flanged fire-safe (API 607), wafer and sanitary series, 1/4\" to 12\", with a page for each series.";
const IMAGE = "https://pblol2.blob.core.windows.net/mars-valves/ball-valves/series90D.jpg";

export const metadata: Metadata = {
  alternates: { canonical: "/brands/mars-valves" },
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/brands/mars-valves", siteName: "Valvenok", type: "website", images: [IMAGE] },
};

export default function MarsValvesBrandPage() {
  return <MarsBrandView />;
}
