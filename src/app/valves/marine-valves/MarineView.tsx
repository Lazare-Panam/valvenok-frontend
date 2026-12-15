"use client";

// Marine valves page (new design, 15 Dec 2026): the live marine products only.

import DirectionsBoatOutlinedIcon from "@mui/icons-material/DirectionsBoatOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import TypeView, { type TypeConfig } from "../industrial-valves/_pv/TypeView";
import { MARINE_PRODUCTS, VF265A } from "./_data";

const G = MARINE_PRODUCTS[0];

const CONFIG: TypeConfig = {
  kicker: "Marine valves",
  h1: ["Marine &", "Shipbuilding Valves"],
  lead: "Valves for ship and offshore service: a cast steel OS&Y gate valve with stellited seats, and Value Valves VF-265A ship-side butterfly valves flanged to JIS 10K.",
  heroImg: VF265A.img,
  heroAlt: "Value Valves VF-265A ship-side butterfly valve",
  tags: ["#marine", "#shipbuilding", "#gate-valve", "#butterfly-valve", "#JIS-10K"],
  stats: [
    { value: "2 ranges", label: "OS&Y gate valve and VF-265A butterfly valve" },
    { value: "JIS 10K", label: "VF-265A flanges" },
    { value: "2\"–24\"", label: "VF-265A sizes" },
    { value: "Grade 600", label: "Highest grade on the cast steel gate valve" },
  ],
  intro: {
    h2: "Valves for ship and offshore lines",
    text: (
      <>
        Ship systems need valves that suit the class society’s rules and the ship’s flange standard. The <strong>Value Valves VF-265A</strong> is a ship-side butterfly valve flanged to JIS 10K, with face to face to JIS F 7480 and ISO 5752, in 2&quot; to 24&quot;. The <strong>cast steel OS&Y gate valve</strong> has a rising stem with ACME double threads, a leak-proof body-to-bonnet joint and stellited seat rings, in WCB or CF8M at grade 150, 300 and 600. Send the class society and certificates your project needs and we’ll confirm them on the quote.
      </>
    ),
  },
  series: {
    title: "Marine valve ranges",
    lead: "Each card opens the product page with specs and a quote.",
    items: [
      { key: "vf265a", title: "VF-265A Ship-Side Butterfly Valve", sub: "Value Valves · JIS 10K", text: "Flanged ship-side butterfly valve designed to API 609 and ASME B16.34, flat or raised face.", tags: ["2\"–24\"", "JIS 10K", "API 609"], img: VF265A.img, href: VF265A.href, brand: "Value Valves", brandLogo: VF265A.logo },
      { key: "gate", title: G.name, sub: "Atam Valves · OS&Y", text: G.summary, tags: ["WCB / CF8M", "Grade 150–600"], img: G.image, href: G.href, brand: G.brand },
    ],
  },
  which: {
    title: "Which marine valve for which job",
    rows: [
      { need: "Ship-side isolation on JIS 10K pipework", pick: "Value Valves VF-265A butterfly valve", href: VF265A.href },
      { need: "Full bore on/off isolation with a rising stem", pick: "Cast steel OS&Y gate valve", href: G.href },
      { need: "Other marine valve types", pick: "Send us the type, size and class society: we’ll check what we can supply", href: "/contact" },
    ],
  },
  faq: {
    title: "Marine valve questions",
    items: [
      { icon: DirectionsBoatOutlinedIcon, q: "Which flange standard do marine valves use?", a: "It depends on the ship and the yard. The VF-265A is flanged to JIS 10K, a common standard in shipbuilding; tell us the standard your pipework uses." },
      { icon: VerifiedOutlinedIcon, q: "Do the valves come with class society certificates?", a: "Certificates depend on the model and the order. Tell us the class society your project needs and we’ll confirm what can be supplied on the quote." },
      { icon: CompareArrowsOutlinedIcon, q: "Gate valve or butterfly valve on board?", a: "A butterfly valve is lighter and shorter, which saves space and weight on board. A gate valve gives full bore isolation with a rising stem that shows whether it is open." },
    ],
  },
  guides: [
    { label: "VF-265A ship-side butterfly valves", href: VF265A.href },
    { label: "Ball valve vs gate valve", href: "/news/ball-valve-vs-gate-valve" },
    { label: "All process valves", href: "/valves/industrial-valves" },
  ],
  cta: { title: "Need marine valves?", text: "Send us the valve type, size, flange standard, media and class society, and we’ll quote it." },
};

export default function MarineView() {
  return <TypeView c={CONFIG} />;
}
