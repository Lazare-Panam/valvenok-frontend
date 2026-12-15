// Instrumentation hub (level 1): rebuilt 15 Dec 2026 on the shared CategoryHub layout.
// Keeps today's SEO work: H1, og/twitter image, CollectionPage + ItemList JSON-LD.
import type { Metadata } from "next";
import InstrumentationHub from "./InstrumentationHub";
import { INSTRUMENTATION_CATS } from "./families";

const SITE = "https://www.valvenok.com";
const OG_IMAGE = "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/hp-nv.webp";
const OG_TITLE = "Instrumentation Fittings, Valves & Manifolds | Valvenok";
const OG_DESCRIPTION =
  "Tube and pipe fittings, instrumentation valves, DBB valves and manifolds, high pressure cone and thread parts, couplings and gas regulators.";

export const metadata: Metadata = {
  alternates: { canonical: "/instrumentation" },
  openGraph: {
    type: "website",
    url: "/instrumentation",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: "High pressure needle valve from the Valvenok instrumentation range" }],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const COLLECTION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE}/instrumentation#collection`,
  url: `${SITE}/instrumentation`,
  name: "Instrumentation Fittings, Valves & Manifolds",
  description: OG_DESCRIPTION,
  image: OG_IMAGE,
  isPartOf: { "@type": "WebSite", url: SITE, name: "Valvenok" },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: INSTRUMENTATION_CATS.length,
    itemListElement: INSTRUMENTATION_CATS.map((f, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: f.title,
      url: `${SITE}${f.href}`,
    })),
  },
};

export default function InstrumentationIndexPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(COLLECTION_JSON_LD) }} />
      <InstrumentationHub />
    </>
  );
}
