import ProductHero from "../Common/Products_Page/ProductHero";
import TrustStrip from "../Common/Products_Page/TrustStrip";
import { Category } from "../Common/Products_Page/ProductCard";
import InstrumentationGrid from "./InstrumentationGrid";

import InstrumentationGuide from "./InstrumentationGuide";

import type { Metadata } from "next";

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


const INSTRUMENTATION_FAMILIES: Category[] = [
  {
    code: "HP",
    title: "High Pressure / Hydrogen",
    subtitle: "Cone & Thread Fittings, Valves & Connectors",
    description:
      "A comprehensive range of high pressure fittings, pipe fittings, ball valves, needle valves, DBB valves, manifolds and seals engineered for hydrogen, oil & gas and high pressure process applications. Ratings vary by product, up to 4,137 bar (60,000 psi) on selected needle valves.",
    specs: [
      "Up to 4,137 bar (60,000 psi)",
      "SS 316",
      "Cone & Thread",
      "NPT · MP · HP",
      "Ball · Needle · DBB",
    ],
    applications: "Hydrogen, Oil & Gas, Petrochemical, Test Systems, High Pressure Process",
    href: "/high-pressure",
    image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/hp-nv.webp",
  },
  {
    code: "IF",
    title: "Instrumentation Fittings",
    subtitle: "Tube, Pipe, Flare & Weld Fittings",
    description:
      "Precision instrumentation fittings for tube and pipe connections in process control and measurement systems. Tube fittings, pipe fittings, JIC flare fittings and weld fittings in SS 316 for leak-tight performance.",
    specs: [
      "Tube Fittings",
      "Pipe Fittings",
      "Flare Fittings",
      "Weld Fittings",
      "SS 316",
    ],
    applications: "Process Control, Instrumentation, Oil & Gas, Chemical, Power Generation",
    href: "/fittings-tubing",
    image: "https://pblol2.blob.core.windows.net/panam-images/products/tube-fittings/dielectric-fittings.jpg",
  },
  {
    code: "IV",
    title: "Instrumentation Valves",
    subtitle: "Ball, Needle, Check & Relief Valves",
    description:
      "SS316 instrumentation valves for isolation, flow metering, backflow protection and overpressure relief on impulse lines, gauge lines and sampling systems. NPT, BSPT and BSPP ends.",
    specs: ["Ball Valves", "Needle Valves", "Check Valves", "Relief Valves", "SS 316"],
    applications: "Instrumentation, Gauge Lines, Sampling, Hydraulics, Process Lines",
    href: "/valves/instrumentation-valves",
    image: "https://pblol2.blob.core.windows.net/panam-images/products/ball-valves/PBV-2-S-04-FF-1.png",
  },
  {
    code: "DBB",
    title: "DBB & Manifolds",
    subtitle: "Double Block & Bleed Valves and Valve Manifolds",
    description:
      "Double block and bleed valves in flange-to-flange, flange-to-pipe and pipe-to-pipe configurations. 2, 3 and 5-valve manifolds for instrument isolation, calibration and measurement applications.",
    specs: [
      "2, 3 & 5-Valve Manifolds",
      "Flange to Flange",
      "Flange to Pipe",
      "Pipe to Pipe",
      "SS 316",
    ],
    applications: "Instrument Isolation, Pressure Measurement, Calibration, Process Control",
    href: "/dbb-manifolds",
    image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/dbb-fxf.webp",
  },
  {
    code: "QC",
    title: "Quick Coupling & Tubing",
    subtitle: "Quick Release Couplings and Stainless Steel Tubing",
    description:
      "Quick release couplings for fast and reliable pneumatic and hydraulic connections, plus stainless steel instrumentation tubing for high purity and corrosion-resistant process applications.",
    specs: [
      "Quick Coupling",
      "SS Tubing",
      "Multiple Sizes",
      "High Purity",
      "Corrosion Resistant",
    ],
    applications: "Pneumatic Systems, Hydraulic Systems, Process Instrumentation, Marine, Chemical",
    href: "/quick-coupling-and-hoses",
    image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/tubing-2.webp",
  },
  {
  code: "GPR",
  title: "Gas Pressure Regulators",
  subtitle: "Direct Operated — Pietro Fiorentini",
  description:
    "Pietro Fiorentini direct-operated gas pressure regulators for high-pressure transmission systems and medium pressure natural gas distribution networks: Dival 160 AP (85 bar), Staflux 185 (100 bar), Staflux 187 (250 bar) and ATF 15 (220 barg design pressure). Fail Open. Hydrogen-ready versions available on selected models — contact us to confirm.",
  specs: ["Fail Open", "Up to 250 bar (Staflux 187)", "Dival 160 AP · Staflux 185 · Staflux 187 · ATF 15", "H2 Ready — Selected Models"],
  applications: "Natural Gas Transmission, Medium Pressure Distribution, Hydrogen Blending, Industrial Gas",
  href: "/instrumentation/gas-pressure-regulator",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/gas-regulator/staflux-187.jpg",
},
];

// Buyer facts only — each one is stated elsewhere on the site (delivery, quality and JOSCAR pages).
const TRUST_POINTS = [
  { value: "2–3 Working Days", label: "Stocked Items Dispatched" },
  { value: "No Minimum Order", label: "Standard Catalogue Items" },
  { value: "JOSCAR", label: "Registered Supplier" },
  { value: "EN 10204 3.1", label: "Material Certificates" },
];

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
    numberOfItems: INSTRUMENTATION_FAMILIES.length,
    itemListElement: INSTRUMENTATION_FAMILIES.map((f, i) => ({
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COLLECTION_JSON_LD) }}
      />
      <ProductHero
        title="Instrumentation Fittings, Valves & Manifolds"
        subtitle="Tube & Pipe Fittings, Instrumentation Valves, DBB, High Pressure & Regulators"
        description="Instrumentation products for oil & gas, petrochemical and process plants: tube and pipe fittings, ball, needle, check and relief valves, DBB valves and manifolds, high pressure cone and thread parts (ratings vary by product, up to 4,137 bar (60,000 psi) on selected models), quick couplings, SS tubing and gas pressure regulators."
        imageSrc="https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/hp-nv.webp"
        imageAlt="Valvenok Instrumentation Products"
        breadcrumb="Products / Instrumentation"
      />
      <InstrumentationGrid families={INSTRUMENTATION_FAMILIES} />
      <InstrumentationGuide />
      <TrustStrip points={TRUST_POINTS} />
    </>
  );
}