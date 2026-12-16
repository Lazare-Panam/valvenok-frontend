"use client";

// Hydrogen fittings: section page (shared SectionPage). Counts come from the server page.
import CableOutlinedIcon from "@mui/icons-material/CableOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SectionPage, { type SectionConfig } from "@/src/app/high-pressure/fittings/_shared/SectionPage";
import { GROUPS } from "../components/HydrogenHub";

const IMG = Object.fromEntries(GROUPS.find((g) => g.key === "fittings")!.ranges.map((r) => [r.href, r.img]));

export default function FittingsHub({ cone, pipe, nipples, glands, blocks }: { cone: number; pipe: number; nipples: number; glands: number; blocks: number }) {
  const config: SectionConfig = {
    kicker: "Hydrogen & High Pressure · Fittings",
    h1: ["Hydrogen & high pressure", "fittings"],
    lead: "Everything that joins, turns, splits or closes a high pressure line: cone & thread fittings, pipe fittings, manifold blocks, ready-made nipples, and the glands and collars that hold the tube.",
    sites: [{ name: "Panam Valves", url: "https://www.panamvalve.com/" }, { name: "Hiflux UK", url: "https://www.hiflux.uk.com/" }],
    types: [
      { title: "High pressure fittings", brands: "Panam · Hiflux", text: `${cone} cone & thread fittings: connectors, adapters, elbows, tees, unions and plugs.`, pressure: "Up to 10,342 bar", href: "/high-pressure/fittings", img: IMG["/high-pressure/fittings"] },
      { title: "Pipe fittings", brands: "Panam", text: `${pipe} threaded fittings in NPT, ISO parallel and 37° JIC.`, pressure: "690–1,034 bar", href: "/high-pressure/pipe-fittings", img: IMG["/high-pressure/pipe-fittings"] },
      { title: "Manifold blocks", brands: "Hiflux", text: `${blocks} product lines that split one supply to several outlets.`, pressure: "1,034–4,137 bar", href: "/hydrogen-cryogenic/fittings/manifold-blocks", img: IMG["/hydrogen-cryogenic/fittings/manifold-blocks"] },
      { title: "Cone & threaded nipples", brands: "Panam", text: `${nipples} ready-made tube lengths, coned and threaded at both ends.`, pressure: "1,379–4,137 bar", href: "/high-pressure/cone-threaded-nipples", img: IMG["/high-pressure/cone-threaded-nipples"] },
      { title: "Seals & glands", brands: "Panam", text: `${glands} glands, collars and anti-vibration glands.`, pressure: "1,379–4,137 bar", href: "/high-pressure/seals-glands", img: IMG["/high-pressure/seals-glands"] },
    ],
    stats: [
      { value: String(cone + pipe), unit: "fittings", label: "Cone & thread and pipe" },
      { value: "10,342", unit: "bar", label: "Highest rating, Hiflux (150,000 psi)" },
      { value: "4,137", unit: "bar", label: "Highest rating, Panam (60,000 psi)" },
      { value: "2", unit: "brands", label: "Panam and Hiflux" },
    ],
    intro: {
      kicker: "Overview",
      h2: "Two ways to join a high pressure line",
      paras: [
        "Cone & thread fittings join thick-walled tube. The tube end is machined to a cone that seals metal to metal in the fitting, held by a gland and collar. This is the usual choice for hydrogen, test rigs and anything above 1,034 bar (15,000 psi).",
        "Pipe fittings join threaded parts with NPT, ISO parallel or 37° JIC threads. They need no tube preparation and cover 690 to 1,034 bar (10,000 to 15,000 psi).",
        "Pick one system and one pressure class for the line. Suitability for hydrogen is confirmed part by part, so tell us the fluid, pressure and temperature when you ask for a quote.",
      ],
      img: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-fittings/hp-adaptor.jpg",
      imgAlt: "Panam high pressure cone & thread adapter",
    },
    which: {
      title: "Which fitting for which job",
      lead: "Start from the connection you have, then the job the part has to do.",
      rows: [
        { job: "Join coned and threaded high pressure tube", pick: "High pressure cone & thread fittings", href: "/high-pressure/fittings" },
        { job: "Join NPT, ISO parallel or JIC threads", pick: "High pressure pipe fittings", href: "/high-pressure/pipe-fittings" },
        { job: "Split one supply to several outlets", pick: "Manifold block", href: "/hydrogen-cryogenic/fittings/manifold-blocks" },
        { job: "Join two fittings without cutting tube", pick: "Cone & threaded nipple", href: "/high-pressure/cone-threaded-nipples" },
        { job: "Hold the tube in its fitting, or stop vibration", pick: "Gland, collar or anti-vibration gland", href: "/high-pressure/seals-glands" },
        { job: "Browse the Hiflux UK fittings lines", pick: "Hiflux fittings and accessories list", href: "/hydrogen-cryogenic/fittings/products" },
      ],
    },
    typesTitle: { kicker: "Fitting types", h2: "Every hydrogen and high pressure fitting", lead: "Open a type to see what it does, then every size and rating." },
    faq: {
      title: "Hydrogen fitting questions",
      items: [
        { icon: CompareArrowsOutlinedIcon, q: "Cone & thread or pipe thread?", a: "Use cone & thread for tube above 1,034 bar (15,000 psi), or where you want a metal-to-metal seal. Use pipe threads to connect to ports and equipment that already have them, up to the rating of the part." },
        { icon: CableOutlinedIcon, q: "Why metal-to-metal seals for hydrogen?", a: "Hydrogen is a very small molecule and finds leaks easily. A coned metal seat does not rely on a soft gasket or thread sealant." },
        { icon: SpeedOutlinedIcon, q: "How do I choose the pressure class?", a: "Pick a class above your highest working pressure and use it for every part of the line. The lowest rated part sets the limit." },
        { icon: VerifiedOutlinedIcon, q: "Can I get certificates?", a: "Yes. Ask for material or test certificates when you request a quote." },
      ],
    },
    guides: [
      { label: "Leak-tight threads for hydrogen fittings", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
      { label: "High pressure tubing", href: "/high-pressure/tubing" },
      { label: "Hydrogen valves", href: "/high-pressure/valves" },
    ],
    cta: { title: "Need a full line quoted?", text: "Send the tube size, working pressure and the list of parts and we’ll match Panam or Hiflux fittings and quote them." },
  };
  return <SectionPage config={config} />;
}
