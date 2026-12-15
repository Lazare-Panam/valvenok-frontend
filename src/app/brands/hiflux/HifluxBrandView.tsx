"use client";

// Hiflux brand page (Susin brand-page format). The range cards come from the
// Hydrogen & High Pressure hub's GROUPS list (every range whose brands include
// Hiflux), so this page and the hub never drift apart.

import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import LinearScaleOutlinedIcon from "@mui/icons-material/LinearScaleOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import ConstructionOutlinedIcon from "@mui/icons-material/ConstructionOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import BrandView, { type BrandConfig } from "../_shared/BrandView";
import { GROUPS, IMG } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { groupSite } from "@/src/app/Common/group";

const hiflux = groupSite("Hiflux UK");

const CATEGORIES: BrandConfig["categories"] = [
  { id: "valves", title: "Valves", lead: "Needle, ball, check, air-operated, relief and special valves.", href: "/high-pressure/valves", icon: TuneOutlinedIcon },
  { id: "fittings", title: "Fittings", lead: "Cone & thread fittings and manifold blocks.", href: "/hydrogen-cryogenic/fittings", icon: HubOutlinedIcon },
  { id: "tubing", title: "Tubing", lead: "High-pressure tube, tooling sets and tube supports.", href: "/hydrogen-cryogenic/tube", icon: LinearScaleOutlinedIcon },
];

const CODE: Record<string, string> = {
  "Needle valves": "NV", "Ball valves": "BV", "Check valves": "CV", "Air operated valves": "AOV", "Safety & relief valves": "RV", "Special valves": "SV",
  "Cone & thread fittings": "C&T", "Manifold blocks": "MB", "High-pressure tubing": "TUBE", "Tubing & tooling": "TOOL", "Tube supports": "TS",
};

const CARDS: BrandConfig["cards"] = GROUPS.filter((g) => CATEGORIES.some((c) => c.id === g.key)).flatMap((g) =>
  g.ranges
    .filter((r) => r.brands.includes("Hiflux"))
    .map((r) => ({
      key: `${g.key}-${r.title}`,
      code: CODE[r.title] ?? "HFX",
      name: r.title,
      kind: r.brands.includes("Panam") ? `${g.label} · Also Panam` : g.label,
      cat: g.key,
      text: r.text,
      tag: r.pressure,
      img: r.img ?? (g.key === "tubing" ? IMG.hifluxTube : undefined),
      href: r.href,
    })),
);

const config: BrandConfig = {
  name: "Hiflux",
  logo: "https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png",
  logoHeight: 44,
  h1: ["Hiflux", "High Pressure"],
  heroText: `The Hiflux ranges on Valvenok: ${CARDS.length} ranges of high-pressure valves, cone & thread fittings, manifold blocks, tubing and tooling for hydrogen, test and wellhead service, with fittings rated up to 10,342 bar (150,000 psi).`,
  heroTint: "#EAF4FF",
  website: { label: "Visit Hiflux UK", url: hiflux.url },
  categories: CATEGORIES,
  cards: CARDS,
  stats: [
    { value: "10,342", unit: "bar", label: "Highest rated fittings (150,000 psi)" },
    { value: "6,895", unit: "bar", label: "Tubing and check valves (100,000 psi)" },
    { value: String(CARDS.length), unit: "ranges", label: "Hiflux ranges listed on Valvenok" },
    { value: "ISO 9001", unit: "", label: "Manufacturer also holds ISO 14001 and 45001" },
  ],
  intro: {
    title: "High-Pressure Valves, Fittings And Tubing That Work Together",
    paragraphs: [
      "Hiflux makes valves, fittings and tubing for very high pressure: hydrogen refuelling and storage, test rigs and laboratories, and oil and gas wellheads. The parts use cone & thread connections, where a metal-to-metal seal holds the pressure without relying on a soft gasket.",
      "On Valvenok you can buy Hiflux needle, ball, check and air-operated valves, relief valves, safety heads and rupture discs, special wellhead valves, cone & thread fittings, manifold blocks, tube, coning and threading tool sets and tube supports. Fittings are rated up to 10,342 bar (150,000 psi) and tube up to 6,895 bar (100,000 psi). Ratings vary by part, so check each product table.",
      "Hiflux UK, a sister company in our group, is the authorised UK and EU distributor. Certification varies by product; KS (KGS) applies to the hydrogen station manual valves.",
    ],
  },
  which: [
    { job: "Hydrogen refuelling station pipework", pick: "Needle valves, including the H70 refuelling valve", href: "/high-pressure/valves/needle-valves" },
    { job: "Stopping backflow at high pressure", pick: "Ball-seal or O-ring-seal check valves", href: "/high-pressure/valves/check-valves" },
    { job: "Remote, automated shut-off", pick: "Air operated valves, normally open or closed", href: "/high-pressure/valves/aov" },
    { job: "Overpressure protection", pick: "Relief valves, safety heads and rupture discs", href: "/hydrogen-cryogenic/valves/safety-valves" },
    { job: "Test rigs and panels", pick: "Cone & thread fittings and manifold blocks", href: "/hydrogen-cryogenic/fittings" },
    { job: "Making up your own lines", pick: "Tube plus coning and threading tool sets", href: "/hydrogen-cryogenic/tube" },
  ],
  docs: [{ label: "Hiflux Product Catalogue (English)", href: "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf" }],
  docsNote: "The full Hiflux catalogue as a PDF, with dimensions, ratings and part numbers for every range.",
  guides: [
    { label: "Leak-Tight Threads For Hydrogen Fittings", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
    { label: "Safety Valve vs Relief Valve", href: "/news/safety-valve-vs-relief-valve" },
    { label: "All Hydrogen & High Pressure", href: "/hydrogen-cryogenic" },
  ],
  faq: [
    { icon: SpeedOutlinedIcon, q: "What pressure are Hiflux parts rated to?", a: "Hiflux fittings are rated up to 10,342 bar (150,000 psi) and tube up to 6,895 bar (100,000 psi). Valves range from 69 bar (1,000 psi) relief settings up to 6,895 bar (100,000 psi) check valves, depending on type and size. Each product table lists the rating part by part." },
    { icon: VerifiedOutlinedIcon, q: "Which approvals do Hiflux products carry?", a: "Certification varies by product. The hydrogen station manual valves carry KS (KGS), and the manufacturer works to ISO 9001, 14001 and 45001. Ask for the certificate you need with your quote." },
    { icon: ConstructionOutlinedIcon, q: "Can you supply the tooling to make up tube?", a: "Yes. Hiflux coning, threading and reseating tool sets are listed with the tubing, so tube, fittings and tools can go on one order." },
    { icon: DescriptionOutlinedIcon, q: "Where can I find dimensions and part numbers?", a: "Each range page has a model table, and the full Hiflux catalogue is in the downloads section on this page." },
    { icon: LanguageOutlinedIcon, q: "How do Valvenok and Hiflux UK relate?", a: "Hiflux UK is a sister company in our group and the authorised UK and EU distributor of Hiflux. You can order the ranges shown here on Valvenok, or visit hiflux.uk.com for the full range." },
  ],
  cta: {
    title: "Need A Hiflux Part?",
    text: "Send the working pressure, media, connection size and any approval you need, and we will match the Hiflux part and quote it.",
    allHref: "/hydrogen-cryogenic",
    allLabel: "Hydrogen & high pressure",
  },
  rangeTitle: "Hiflux High-Pressure Ranges",
};

export default function HifluxBrandView() {
  return <BrandView config={config} />;
}
