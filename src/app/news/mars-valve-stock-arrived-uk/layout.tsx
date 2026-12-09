import type { Metadata } from "next";

const TITLE = "MARS Valve Stock Has Arrived at Valvenok – UK Stock Now Available";
const DESCRIPTION =
  "Our latest MARS Valve stock delivery has arrived in the UK. Enquire now about MARS ball valves, availability, pricing and quotations from Valvenok.";
const IMAGE = "https://www.valvenok.com/images/blogs/mars/mars-valve-stock-arrived-uk.jpg";

export const metadata: Metadata = {
  alternates: { canonical: "/news/mars-valve-stock-arrived-uk" },
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["MARS Valve", "MARS ball valves UK", "industrial ball valves", "ball valve stock UK", "industrial valve supplier UK"],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/news/mars-valve-stock-arrived-uk",
    siteName: "Valvenok",
    images: [{ url: IMAGE, width: 1200, height: 628, alt: "MARS stock has landed: new MARS ball valve stock in our UK warehouse" }],
    locale: "en_GB",
    type: "article",
    authors: ["Valvenok Team"],
    publishedTime: "2026-12-09T00:00:00.000Z",
  },
};

export default function MarsStockArrivedLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
