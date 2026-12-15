import type { Metadata } from "next";
import ValvesHub from "./ValvesHub";
import RelatedLinks from "@/src/app/Common/Products_Page/RelatedLinks";

const HERO_IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/industiral-hero.jpg";

export const metadata: Metadata = {
  alternates: { canonical: "/valves" },
  title: { absolute: "Industrial Valves & Manifolds: UK Supplier | Valvenok" },
  description:
    "Ball, butterfly, globe, check and control valves, instrumentation valves, DBB valves and manifolds, bellows sealed and safety relief valves. Get a quote.",
  openGraph: {
    type: "website",
    url: "/valves",
    title: "Industrial Valves & Manifolds | Valvenok",
    description:
      "Ball, butterfly, globe, check, control, instrumentation, double block & bleed, bellows sealed and safety relief valves, supplied from the UK.",
    images: [{ url: HERO_IMG, alt: "Industrial and marine valves supplied by Valvenok" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industrial Valves & Manifolds | Valvenok",
    images: [HERO_IMG],
  },
};

export default function ValvesPage() {
  return (
    <>
      <ValvesHub />
      <RelatedLinks links={[{ label: "Marine Valves", href: "/valves/marine-valves" }, { label: "Safety & Relief Valves", href: "/valves/safety-relief-valves" }, { label: "Cryogenic Valves", href: "/cryogenic-valves" }, { label: "Triple Offset Butterfly Valves", href: "/triple-offset-butterfly-valves" }, { label: "All Product Categories", href: "/categories" }, { label: "Why Buy Valves From a UK Stockist", href: "/news/uk-valve-stockist" }, { label: "L-port vs T-port 3-way ball valves", href: "/news/l-port-vs-t-port-3-way-ball-valve" }, { label: "Ball valve vs gate valve", href: "/news/ball-valve-vs-gate-valve" }]} />
    </>
  );
}
