"use client";

// High pressure tubing: section page (shared SectionPage). Counts come from the server page.
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SectionPage, { type SectionConfig } from "@/src/app/high-pressure/fittings/_shared/SectionPage";

const HP_IMG = "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/tubing-2.webp";

export default function TubingSection({ hp, hpPanam, hpHiflux, standard, supports, nipples }: { hp: number; hpPanam: number; hpHiflux: number; standard: number; supports: number; nipples: number }) {
  const config: SectionConfig = {
    kicker: "Hydrogen & High Pressure · Tubing",
    h1: ["High pressure", "tubing"],
    lead: `${hp} seamless high pressure tubes from Panam and Hiflux, up to 10,342 bar (150,000 psi), with the tooling, nipples and supports that go with them. Every tube has its own page.`,
    sites: [{ name: "Panam Valves", url: "https://www.panamvalve.com/" }, { name: "Hiflux UK", url: "https://www.hiflux.uk.com/" }],
    types: [
      { title: "High pressure tubing", brands: "Panam · Hiflux", text: `${hpPanam} Panam tubes in 12 materials and ${hpHiflux} Hiflux STS 316 tubes.`, pressure: "Up to 10,342 bar", href: "/high-pressure/tubing/products", img: HP_IMG },
      { title: "Tubing & tooling", brands: "Hiflux", text: "Hiflux tube, nipples, coning and threading tool sets and supports.", pressure: "Up to 6,895 bar", href: "/hydrogen-cryogenic/tube", img: "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube.png" },
      { title: "Cone & threaded nipples", brands: "Panam", text: `${nipples} nipples, coned and threaded at both ends, 1/4" to 1" OD.`, pressure: "1,379–4,137 bar", href: "/high-pressure/cone-threaded-nipples", img: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure/hp-cone.png" },
      { title: "Tube supports", brands: "Hiflux", text: `${supports} supports in STS 316 for one, two or three tube lines.`, pressure: "1/4\" to 9/16\" tube", href: "/high-pressure/tubing/tube-supports", img: "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube-support.png" },
      { title: "Standard tubing", brands: "Panam", text: `${standard} seamless instrument tubes, imperial and metric.`, pressure: "Standard ratings", href: "/fittings-tubing/tubing/products?type=standard", img: "https://pblol2.blob.core.windows.net/panam-images/products/tubing/tubing-1.jpg" },
    ],
    stats: [
      { value: String(hp), unit: "tubes", label: "High pressure, each with its own page" },
      { value: "10,342", unit: "bar", label: "Highest rating, Hiflux (150,000 psi)" },
      { value: "12", unit: "materials", label: "Panam high pressure tube" },
      { value: String(supports), unit: "supports", label: "Hiflux 1, 2 and 3-line" },
    ],
    intro: {
      kicker: "Overview",
      h2: "Seamless tube for cone & thread systems",
      paras: [
        `High pressure tube carries the line between cone & thread valves and fittings. Panam supplies ${hpPanam} seamless high pressure tubes in SS 316, Monel, copper, duplex and super duplex, Inconel 625 and 825, 6Mo and Hastelloy, rated up to 828 bar (12,000 psi) depending on size and wall.`,
        `Hiflux supplies ${hpHiflux} STS 316 cold-formed tubes in pressure classes from 689 bar (10,000 psi) to 10,342 bar (150,000 psi), sized 1/8" to 1".`,
        "The tube end is coned and threaded before it goes into a fitting, so the line also needs coning and threading tools, glands and collars, and supports to stop vibration. Send us the OD, wall, material and working pressure and we will match the tube and quote it.",
      ],
      img: HP_IMG,
      imgAlt: "Seamless high pressure tubing",
    },
    which: {
      title: "Which tubing product for which job",
      lead: "Start from the job, then filter by OD, wall and material.",
      rows: [
        { job: "Run a line above 1,034 bar (15,000 psi)", pick: "Hiflux STS 316 high pressure tube, 1,379 to 10,342 bar", href: "/high-pressure/tubing/products?brand=Hiflux" },
        { job: "Need a special alloy for corrosive service", pick: "Panam high pressure tube in Monel, duplex, Inconel, 6Mo or Hastelloy", href: "/high-pressure/tubing/products?brand=Panam" },
        { job: "Cone and thread tube ends on site", pick: "Hiflux coning and threading tool sets", href: "/hydrogen-cryogenic/tube" },
        { job: "Buy short pre-made lengths", pick: "Cone & threaded nipples (Panam) or Hiflux nipples", href: "/high-pressure/cone-threaded-nipples" },
        { job: "Hold tube runs and stop vibration", pick: "Hiflux 1, 2 or 3-line tube supports", href: "/high-pressure/tubing/tube-supports" },
        { job: "Instrument lines at standard pressure", pick: "Panam standard seamless tubing", href: "/fittings-tubing/tubing/products?type=standard" },
      ],
    },
    typesTitle: { kicker: "Tubing products", h2: "Tube, tooling, nipples and supports", lead: "Pick a product to see every size and rating." },
    faq: {
      title: "High pressure tubing questions",
      items: [
        { icon: SpeedOutlinedIcon, q: "How is the working pressure set?", a: "It depends on the material, outer diameter and wall thickness. Every tube page shows the rated working pressure in bar and psi as given by the maker." },
        { icon: StraightenOutlinedIcon, q: "Which sizes are available?", a: "High pressure tube runs from 1/16\" to 1\" OD, plus 6 mm. Each OD comes in one or more wall thicknesses; filter the model list by OD and wall." },
        { icon: BuildOutlinedIcon, q: "Do I need special tools?", a: "Yes. Tube for cone & thread fittings has to be coned and threaded at the end. Hiflux coning and threading tool sets are listed under tubing & tooling." },
        { icon: VerifiedOutlinedIcon, q: "Can I get certificates?", a: "Yes. Ask for material or test certificates when you request a quote." },
      ],
    },
    guides: [
      { label: "Leak-tight threads for hydrogen fittings", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
      { label: "Cone & thread fittings", href: "/high-pressure/fittings" },
    ],
    cta: { title: "Need tube for a high pressure line?", text: "Send the OD, wall, material, length and working pressure and we’ll match the tube, nipples and supports and quote them." },
  };
  return <SectionPage config={config} />;
}
