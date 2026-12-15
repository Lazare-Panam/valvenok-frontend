"use client";

// Instrumentation hub: the umbrella page for the "Instrumentation" menu tab, built on
// the shared CategoryHub layout (as the Valves & Manifolds and Fittings hubs). The
// families are in ./families; the buyer guide added on 15 Dec (tube vs pipe fittings,
// DBB vs two valves, MP vs HP, materials and certificates) is now in the selector and
// the FAQ. Figures come from the family pages.
import * as React from "react";
import SettingsInputComponentOutlinedIcon from "@mui/icons-material/SettingsInputComponentOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import CableOutlinedIcon from "@mui/icons-material/CableOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import CategoryHub, { type HubConfig } from "@/src/app/Common/CategoryHub/CategoryHub";
import { INSTRUMENTATION_CATS } from "./families";

const B = "https://pblol2.blob.core.windows.net";

const CONFIG: HubConfig = {
  name: "Instrumentation",
  icon: SettingsInputComponentOutlinedIcon,
  h1: ["Instrumentation Fittings,", "Valves & Manifolds"],
  lead: "Tube and pipe fittings, instrumentation valves, DBB valves and manifolds, high pressure cone and thread parts, quick couplings, SS tubing, gas pressure regulators, water meters, filters and sight glasses for oil & gas, petrochemical and process plants.",
  tags: ["#tube-fittings", "#instrumentation-valves", "#double-block-bleed", "#cone-and-thread", "#gas-regulators", "#water-meters"],
  brandType: "instrumentation",

  cats: INSTRUMENTATION_CATS,

  // Buyer facts already stated on the delivery, quality and JOSCAR pages
  stats: [
    { value: "2–3", unit: "working days", label: "Stocked items dispatched" },
    { value: "No minimum", label: "Order on standard catalogue items" },
    { value: "JOSCAR", label: "Registered supplier" },
    { value: "3.1", unit: "EN 10204", label: "Material certificates" },
  ],

  intro: {
    kicker: "Overview",
    h2: ["From the process tapping", "to the instrument"],
    text: (
      <>
        Valvenok supplies the small-bore side of the plant: <strong>SS316 tube and pipe fittings</strong>, needle, ball, check and relief valves for impulse and sampling lines, <strong>double block & bleed valves</strong> and 2-, 3- and 5-valve manifolds, and <strong>medium and high pressure cone and thread</strong> parts up to 4,137 <span className="nocap">bar</span> (60,000 <span className="nocap">psi</span>) on selected needle valves. The tab also covers Pietro Fiorentini gas pressure regulators, UPC Instruments water meters, flanged sight glasses and hydraulic filters. Every family page lists its models with ratings and a quote on each.
      </>
    ),
    img: `${B}/valvenok-images/compressed-images/hp-nv.webp`,
    imgAlt: "High pressure needle valve from the Valvenok instrumentation range",
    guide: { label: "Read: leak-tight threads for hydrogen fittings", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
  },

  categories: {
    title: "Every instrumentation family",
    lead: "Pick a family to see its models, sizes and ratings, with a quote on each.",
  },

  why: {
    title: "One supplier for the instrument line",
    circles: [
      ["8 families", "One supplier"],
      ["SS316", "Fittings & valves"],
      ["EN 10204 3.1", "Material certificates"],
      ["UK", "Support & delivery"],
    ],
    benefits: [
      { icon: <Inventory2OutlinedIcon />, title: "One enquiry, whole hook-up", text: "Fittings, tube, valves, manifolds and regulators quoted together." },
      { icon: <VerifiedOutlinedIcon />, title: "Certificates with the order", text: "EN 10204 3.1 material certificates can be supplied (3.2 on request)." },
      { icon: <LocalShippingOutlinedIcon />, title: "Quick dispatch", text: "Stocked items dispatched in 2–3 working days, no minimum order on catalogue items." },
      { icon: <ShieldOutlinedIcon />, title: "JOSCAR registered", text: "Registered on JOSCAR, the aerospace, defence and security supplier register." },
    ],
  },

  which: [
    { app: "Making up impulse or analyser lines in instrument tube", pick: "Twin ferrule tube fittings, with a male connector where the tube meets a threaded port", key: "fittings" },
    { app: "Joining threaded ports on valves, gauges and vessels", pick: "Pipe fittings with NPT, BSPT or BSPP threads", key: "fittings" },
    { app: "Isolating or metering flow on a gauge or sampling line", pick: "SS316 needle or ball instrumentation valves", key: "valves" },
    { app: "Proving isolation at an instrument take-off where space is tight", pick: "A double block & bleed valve, or a 2-, 3- or 5-valve manifold", key: "dbb" },
    { app: "Pressures above 1,379 bar (20,000 psi), or hydrogen service", pick: "High pressure cone and thread fittings and valves", key: "hp" },
    { app: "Reducing natural gas or NG-H2 blend pressure", pick: "Pietro Fiorentini direct-operated gas pressure regulators", key: "gpr" },
    { app: "Metering cold, hot or superhot water", pick: "Multijet (15 – 50 mm) or Woltman (40 – 400 mm) water meters", key: "water" },
    { app: "Seeing the flow, or keeping hydraulic oil clean", pick: "Flanged sight glasses, hydraulic filters and suction strainers", key: "filters" },
  ],

  checks: {
    lead: "Include these points to get an accurate quote. If you’re unsure of any, send what you have and we’ll help.",
    items: [
      ["Size and connection", "Tube OD (for example 1/4\" or 6 mm) for tube fittings, or the thread type and size (NPT, BSPT, BSPP) for pipe fittings and valves."],
      ["Pressure and temperature", "Working pressure and temperature, in bar or psi. For cone and thread parts, the rating falls as the tube size goes up, so give the exact size."],
      ["Media", "What the line carries, including hydrogen, sour gas or chlorides. It decides the material and seal choice."],
      ["Material", "316 stainless steel is standard on fittings and valves; other materials by product."],
      ["Quantity and timing", "How many and when they are needed. Stocked items are dispatched in 2–3 working days."],
      ["Certificates", "EN 10204 3.1 material certificates (3.2 on request), and any conformity documents your specification calls for."],
    ],
    guide: { label: "Quality and certification", href: "/quality" },
  },

  standards: {
    lead: "What each standard covers and where it applies in this range. Certification varies by product, so ask for the certificate with your quote.",
    items: [
      ["EN 10204 3.1", "Inspection certificate showing the material’s chemical and mechanical test results, issued by the manufacturer.", "Fittings and valves, on request"],
      ["ASME B16.5", "Pipe flanges and flanged fittings: dimensions and pressure–temperature ratings by class.", "Gas regulator flanges, Class 300 – 1500"],
      ["NACE MR0175", "Materials for sour (H2S) oil and gas service.", "Options on DBB valves and manifolds"],
      ["ISO 4064", "Water meters for cold and hot water: accuracy classes and test methods.", "Water meters, Class B"],
      ["EN 1092-1/2", "Circular flanges for pipes and valves, PN designated.", "Flanged sight glasses"],
      ["EN 558", "Face-to-face and centre-to-face dimensions of flanged valves and fittings.", "Flanged sight glasses"],
    ],
  },

  brands: { title: "The brands behind the range" },

  faq: {
    title: "Instrumentation questions",
    items: [
      { icon: CableOutlinedIcon, q: "Tube fittings or pipe fittings?", a: "Twin ferrule tube fittings join seamless instrument tube (for example 1/4\" or 6 mm OD) without threading the tube, so impulse and analyser lines are quick to make up and remake. Pipe fittings join threaded ports (NPT, BSPT or BSPP) on valves, gauges and vessels. Most systems use both: tube for the run, a male connector where it meets a threaded port." },
      { icon: LockOutlinedIcon, q: "When does a DBB valve beat two separate valves?", a: "A double block and bleed valve puts two isolation seats and a bleed in one body. Compared with two separate valves and a bleed tee it is shorter, lighter and has fewer threaded joints that could leak, which matters at instrument take-offs and on skids where space is tight. Separate valves still suit lines where each valve must be removed on its own." },
      { icon: SpeedOutlinedIcon, q: "Medium pressure or high pressure cone and thread?", a: "Both seal on a coned tube end held by a threaded gland and collar, but the two are not interchangeable. Medium pressure (MP) is generally used up to 1,379 bar (20,000 psi) and high pressure (HP) up to 4,137 bar (60,000 psi); the rating falls as the tube size goes up, so check the rating for the exact size." },
      { icon: DescriptionOutlinedIcon, q: "What materials and certificates are available?", a: "Fittings and valves are 316 stainless steel as standard, with other materials by product. Material certificates to EN 10204 3.1 can be supplied with the order (3.2 on request). Ask for conformity documents (UKCA or CE, where the product falls under the pressure equipment regulations) with your quote." },
      { icon: ScienceOutlinedIcon, q: "Which products suit hydrogen?", a: "The high pressure cone and thread range includes Hiflux H70 needle valves made for 70 MPa hydrogen refuelling, and three of the Pietro Fiorentini regulators are hydrogen ready for NG-H2 blending. Ratings and approvals vary by product, so tell us the hydrogen duty and we will confirm the model." },
      { icon: CompareArrowsOutlinedIcon, q: "Can you supply a whole instrument hook-up?", a: "Yes. Send the drawing or a list of the tube, fittings, valves and manifolds and we will quote them together, with certificates if you need them." },
    ],
  },

  cta: {
    title: "Need help choosing?",
    text: "Send the tube or thread size, pressure, temperature and media, and we’ll recommend the fittings, valves or regulator and quote them together.",
  },
};

export default function InstrumentationHub() {
  return <CategoryHub config={CONFIG} />;
}
