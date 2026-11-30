"use client";

// Tubings & Fittings hub: the umbrella page for the "Tubings & Fittings" menu tab,
// built on the shared CategoryHub layout (same as Valves & Manifolds). Figures come
// from our own category pages: tubing (Panam, Hiflux), instrumentation tube, pipe,
// flare and weld fittings (Panam), high pressure fittings (Panam, Hiflux),
// sanitary tri-clamp fittings (Adaptix) and pneumatic fittings and tubing (SPAC).
// Pressure ratings for instrumentation fittings vary by size and material and are
// not stated on those pages, so none are claimed here.

import * as React from "react";
import CableOutlinedIcon from "@mui/icons-material/CableOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import EngineeringOutlinedIcon from "@mui/icons-material/EngineeringOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import AirOutlinedIcon from "@mui/icons-material/AirOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import CategoryHub, { type HubConfig } from "@/src/app/Common/CategoryHub/CategoryHub";
import { L } from "@/src/app/Common/LightMotion";

const B = "https://pblol2.blob.core.windows.net";

const CONFIG: HubConfig = {
  name: "Tubings & Fittings",
  icon: CableOutlinedIcon,
  h1: ["Tubings &", "Fittings"],
  lead: "Instrumentation tubing, twin-ferrule tube fittings, pipe, flare and weld fittings, high pressure cone & thread fittings to 150,000 psi, sanitary tri-clamp fittings and pneumatic push-in fittings and tubing. One UK supplier for every connection on the line.",
  tags: ["#tube-fittings", "#pipe-fittings", "#instrument-tubing", "#high-pressure", "#tri-clamp", "#push-in"],
  brandType: "fittings",

  cats: [
    {
      key: "tubing",
      title: "Instrumentation tubing",
      text: "Seamless Panam tubing in SS 316 and 11 other grades, from Monel and duplex to Inconel and Hastelloy, plus Hiflux high pressure tubing and tube supports.",
      tag: "1/16\"–2\" · 3–12 mm",
      sub: "12 materials",
      img: `${B}/hiflux/updated%20images/lok/hiflux_tube.png`,
      href: "/fittings-tubing/tubing",
      tint: L.mint,
    },
    {
      key: "tube",
      title: "Tube fittings",
      text: "SS316 twin-ferrule compression fittings: connectors, adapters, port connectors, reducers, unions, weld gauge connectors, accessories and dielectric fittings.",
      tag: "NPT · BSPT · BSPP",
      sub: "8 families",
      img: `${B}/panam-images/products/tube-fittings/union-cross.png`,
      href: "/fittings-tubing/instrumentation-fittings/tube-fittings",
      tint: "#EAF4FF",
    },
    {
      key: "pipe",
      title: "Pipe fittings",
      text: "SS316 threaded pipe fittings: adapters and plugs, elbows, nipples and couplings, tees and crosses, unions and connectors, in over 650 configurations.",
      tag: "1/16\"–2\"",
      sub: "650+ configurations",
      img: `${B}/valvenok-images/products/pipe-fittings/hex-nipples-bspp-x-bspp-png.png`,
      href: "/fittings-tubing/instrumentation-fittings/pipe-fittings",
      tint: "#FFF7DD",
    },
    {
      key: "flare",
      title: "Flare (JIC) fittings",
      text: "SS316 37° flare fittings: adapters and reducers, connectors, elbows, plugs, tees, unions and swivels, with NPT, BSPT, BSPP, SAE/MS and metric threads.",
      tag: "1/8\"–2\"",
      sub: "6 families",
      img: `${B}/panam-images/products/jic/flare/male-connector-jic.jpg`,
      href: "/fittings-tubing/instrumentation-fittings/jic-fittings",
      tint: "#F3EEFF",
    },
    {
      key: "weld",
      title: "Weld fittings",
      text: "SS316 tube socket weld fittings: elbows, connectors and tees for permanent, leak-free joints, with NPT ends where a threaded connection is needed.",
      tag: "1/8\"–2\" · 6–38 mm",
      sub: "3 types",
      img: `${B}/panam-images/products/weld-fittings/elbow-weld.jpg`,
      href: "/fittings-tubing/instrumentation-fittings/weld-fittings",
      tint: "#E6F6FA",
    },
    {
      key: "hp",
      title: "High pressure fittings",
      text: "Panam and Hiflux cone & thread fittings in SS 316: adapters, connectors, elbows, tees, crosses, unions, nipples, caps, plugs, glands and collars.",
      tag: "10,000–150,000 psi",
      sub: "2 brands",
      img: `${B}/panam-images/products/high-pressure-fittings/hp-elbow.png`,
      href: "/high-pressure/fittings",
      tint: L.mint,
    },
    {
      key: "sanitary",
      title: "Sanitary tri-clamp fittings",
      text: "Adaptix tri-clamp clamps, ferrules, blind covers and sight glass end caps for food, dairy and pharma lines, with an EN 10204 3.1 certificate on every delivery.",
      tag: "DN 6–300",
      sub: "5 products",
      img: `${B}/valvenok-images/brands/Adaptix/single-pin-clamp.jpg`,
      href: "/fittings-tubing/sanitary-fittings",
      tint: "#EAF4FF",
    },
    {
      key: "pneumatic",
      title: "Pneumatic push-in fittings",
      text: "SPAC A-Series and E-Series push-in fittings for PU and nylon air lines: connectors, elbows, tees, Y-fittings, banjos, flow controls and hand valves.",
      tag: "Ø4–16 mm tube",
      sub: "2 series",
      img: `${B}/spac-images/products/fitting/a-series.png`,
      href: "/fittings-tubing/pneumatic-fittings",
      tint: "#FFF7DD",
    },
    {
      key: "pu",
      title: "Pneumatic tubing",
      text: "SPAC polyurethane air tubing in standard, recoil, anti-spark and anti-spark recoil versions, in several colours and roll lengths.",
      tag: "OD 4–16 mm",
      sub: "4 types",
      img: `${B}/spac-images/products/tubing/tubing-spac.png`,
      href: "/fittings-tubing/pneumatic-tubing",
      tint: "#F3EEFF",
    },
  ],

  stats: [
    { value: "9", unit: "categories", label: "Tubing, instrumentation, high pressure, sanitary and pneumatic" },
    { value: "150,000", unit: "psi", label: "Highest rating, on Hiflux high pressure fittings and tubing" },
    { value: "650+", unit: "configs", label: "SS316 pipe fittings, NPT, BSPT, BSPP, metric and SAE" },
    { value: "12", unit: "materials", label: "Tubing grades, from SS 316 to Inconel and Hastelloy" },
  ],

  intro: {
    kicker: "Overview",
    h2: ["Every connection,", "one supplier"],
    text: (
      <>
        Valvenok supplies the tube and the fittings that join it: <strong>seamless instrumentation tubing</strong> in SS 316 and specialist alloys, PANAM <strong>twin-ferrule tube fittings</strong>, pipe, flare and weld fittings, <strong>high pressure cone & thread fittings</strong> from Panam and Hiflux, Adaptix sanitary tri-clamp fittings and SPAC pneumatic push-in fittings and tubing. Pressure ratings vary by size and material, so each category page lists its sizes and threads. Not sure which fits? Send us the duty and we’ll suggest one.
      </>
    ),
    img: `${B}/valvenok-images/products/tubing/hero-tubing.jpg`,
    imgAlt: "Stainless steel instrumentation tubing and fittings",
    guide: { label: "Read: instrumentation fittings for hydrogen", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
  },

  categories: {
    title: "Every tube and fitting we supply",
    lead: "Pick a category to see its families, sizes and threads, with a quote on each.",
  },

  why: {
    title: "Tube, fittings and threads that match",
    circles: [
      ["9 categories", "One supplier"],
      ["SS316", "Instrument fittings"],
      ["150,000 psi", "High pressure"],
      ["UK", "Support & delivery"],
    ],
    benefits: [
      { icon: <Inventory2OutlinedIcon />, title: "Tube and fittings together", text: "Quote the tubing, fittings and supports in one enquiry, so sizes and materials match." },
      { icon: <StraightenOutlinedIcon />, title: "Imperial and metric", text: "Inch and millimetre tube sizes, with NPT, BSPT, BSPP, SAE and metric threads." },
      { icon: <VerifiedOutlinedIcon />, title: "Certificates on request", text: "Material certificates are available; Adaptix sanitary fittings ship with EN 10204 3.1." },
      { icon: <EngineeringOutlinedIcon />, title: "Help with selection", text: "Send the media, pressure, tube size and thread and we’ll suggest the fitting type." },
    ],
  },

  chart: {
    title: "Pressure range by family",
    note: "Ratings listed on each category page, in psi (log scale)",
    unit: "psi",
    min: 100,
    max: 200000,
    ticks: ["100", "1,000", "10,000", "100,000"],
    rows: [
      { name: "Hiflux high pressure tubing", note: "10,000 – 150,000 psi", from: 10000, to: 150000, color: "#B7A6F0" },
      { name: "Hiflux cone & thread fittings", note: "15,000 – 150,000 psi", from: 15000, to: 150000, color: "#8FD47C" },
      { name: "Panam high pressure fittings", note: "10,000 – 60,000 psi", from: 10000, to: 60000, color: "#7CB9F0" },
      { name: "High pressure pipe fittings", note: "10,000 – 15,000 psi", from: 10000, to: 15000, color: "#F4C95D" },
      { name: "Sanitary tri-clamp clamps", note: "9 – 50 bar (130 – 725 psi)", from: 130, to: 725, color: "#7FD1D8" },
    ],
  },

  which: [
    { app: "Joining instrument tube to a valve, gauge or transmitter", pick: "Twin-ferrule tube fittings in SS316", key: "tube" },
    { app: "Running new instrument or sampling lines", pick: "Seamless instrumentation tubing, SS 316 or a specialist alloy", key: "tubing" },
    { app: "Threaded pipe connections, adapting NPT to BSP", pick: "SS316 pipe fittings and adapters", key: "pipe" },
    { app: "Hydraulic lines with 37° flare ends", pick: "JIC flare fittings", key: "flare" },
    { app: "Hydrogen, test rigs or wellhead above 10,000 psi", pick: "Cone & thread high pressure fittings from Panam or Hiflux", key: "hp" },
    { app: "Hygienic food, dairy or pharma pipework", pick: "Adaptix tri-clamp clamps and ferrules", key: "sanitary" },
    { app: "Compressed air to cylinders and valves", pick: "SPAC push-in fittings with PU tubing", key: "pneumatic" },
  ],

  checks: {
    lead: "Include these six points to get an accurate quote. If you’re unsure of any, send what you have and we’ll help.",
    items: [
      ["Tube size", "Outside diameter and wall thickness, in inches or millimetres. Fittings are made to the tube OD, so match them exactly."],
      ["Connection and thread", "Tube, pipe, flare, weld, cone & thread or tri-clamp, and the thread form: NPT, BSPT, BSPP, SAE or metric."],
      ["Pressure and temperature", "Working pressure and temperature. Ratings depend on size, wall and material, so give the duty, not just the size."],
      ["Media", "Gas, liquid, steam, hydrogen or a food product. It decides the material, from SS316 to Monel, duplex or Hastelloy."],
      ["Material", "SS316 as standard; ask for specialist alloys for corrosive or sour service."],
      ["Quantities and certificates", "How many of each, and the certificates you need with the delivery."],
    ],
    guide: { label: "Read: leak-tight threads for hydrogen", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
  },

  standards: {
    lead: "Check each category page for the threads and standards that apply to a product.",
    items: [
      ["NPT", "American tapered pipe thread, sealing on the thread with sealant or tape.", "Tube, pipe, flare, weld and high pressure fittings"],
      ["BSPT / BSPP", "British tapered and parallel pipe threads. Parallel threads seal with a washer or bonded seal.", "Tube, pipe and flare fittings"],
      ["JIC 37° flare", "Flared tube connection with a metal-to-metal seal on the 37° cone.", "Flare fittings"],
      ["ISO 2852 / DIN 32676", "Clamp and ferrule dimensions for hygienic tri-clamp connections.", "Sanitary fittings"],
      ["ASME BPE", "Bioprocessing equipment, including hygienic fittings and surface finish.", "Sanitary fittings"],
      ["EN 10204 3.1", "Inspection certificate with the material and test results for the delivered batch.", "Adaptix sanitary fittings"],
    ],
  },

  brands: { title: "The brands behind the range" },

  faq: {
    title: "Tubing and fitting questions",
    items: [
      { icon: CompareArrowsOutlinedIcon, q: "Tube fitting or pipe fitting?", a: "Tube fittings grip the outside of the tube with ferrules, so the tube is sized by its outside diameter. Pipe fittings join threaded pipe and components, sized by nominal pipe size and thread. Instrument lines usually use tube fittings, with pipe fittings to adapt to threaded ports." },
      { icon: SettingsOutlinedIcon, q: "What is a twin-ferrule fitting?", a: "A compression fitting with a front and a back ferrule. Tightening the nut drives the front ferrule into the body to seal, while the back ferrule grips the tube, giving a leak-tight joint without welding." },
      { icon: SpeedOutlinedIcon, q: "When do I need high pressure cone & thread fittings?", a: "When the line runs above the range of standard instrumentation fittings, typically from 10,000 psi upwards on test rigs, hydrogen and wellhead equipment. Our Panam and Hiflux ranges cover 10,000 to 150,000 psi." },
      { icon: ScienceOutlinedIcon, q: "Which tubing material should I choose?", a: "SS 316 suits most instrument lines. Monel, duplex, super duplex, 6Mo, Inconel and Hastelloy are for chlorides, sour gas or other corrosive media. Tell us the media and we’ll confirm a grade." },
      { icon: WaterDropOutlinedIcon, q: "What are tri-clamp fittings used for?", a: "Hygienic pipework in food, dairy, beverage and pharma plants, where lines are taken apart for cleaning. A clamp joins two ferrules with a gasket between them, built to standards such as ISO 2852 and DIN 32676." },
      { icon: AirOutlinedIcon, q: "Do push-in fittings work with any air tubing?", a: "They are made for PU and nylon tubing of the matching outside diameter, cut square. SPAC fittings take Ø4–16 mm tube; match the tube size to the fitting." },
    ],
  },

  cta: {
    title: "Need help choosing?",
    text: "Send us the tube size, connection and thread, the media, pressure and temperature, and the quantities, and we’ll recommend the fittings and quote them with the tubing.",
  },
};

export default function FittingsHub() {
  return <CategoryHub config={CONFIG} />;
}
