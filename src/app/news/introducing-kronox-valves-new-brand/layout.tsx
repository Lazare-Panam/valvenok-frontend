import type { Metadata } from "next";

const TITLE = "Introducing Kronox Valves – New Industrial Valve Brand | Valvenok";
const DESCRIPTION =
  "Discover Kronox Valves, our new industrial valve brand. Explore stainless steel, fire-safe, flanged and sanitary ball valves at our new website.";
const IMAGE = "https://www.valvenok.com/images/blogs/kronox/kronox-valves-new-brand-banner.jpg";

export const metadata: Metadata = {
  alternates: { canonical: "/news/introducing-kronox-valves-new-brand" },
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["Kronox Valves", "industrial ball valves", "stainless steel ball valves", "fire-safe ball valves", "industrial valve supplier UK"],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/news/introducing-kronox-valves-new-brand",
    siteName: "Valvenok",
    images: [{ url: IMAGE, width: 1600, height: 840, alt: "Introducing Kronox Valves: a new brand and a new website" }],
    locale: "en_GB",
    type: "article",
    authors: ["Valvenok Team"],
    publishedTime: "2026-12-02T00:00:00.000Z",
  },
};

export default function KronoxLaunchLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
