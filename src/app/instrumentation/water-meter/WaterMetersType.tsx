"use client";

// Water meters type page: multijet meters for small lines, Woltman meters for large
// lines, cold / hot / superhot. Facts from ./meters (the figures already on the site).
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import ThermostatOutlinedIcon from "@mui/icons-material/ThermostatOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SensorsOutlinedIcon from "@mui/icons-material/SensorsOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import type { TypeConfig } from "../_range/RangeType";
import RangeTypePage from "../_range/RangeTypePage";
import { WATER, METERS } from "./meters";

const P = WATER.productBase;
const card = (slug: string, title: string, note: string, chips: string[]) => {
  const m = METERS.find((x) => x.slug === slug)!;
  return { title, note, img: m.image, href: `${P}/${slug}`, badge: m.badge, chips, count: m.code, brand: { name: "UPC Instruments" } };
};

const CONFIG: TypeConfig = {
  kicker: "UPC Instruments",
  h1: ["Water", "meters"],
  lead: "Multijet meters from 15 to 50 mm and Woltman meters from 40 to 400 mm, for cold, hot and superhot water up to 130 °C. Five models to ISO 4064, all rated below 16 bar (232 psi).",
  facts: [["Models", "5"], ["Sizes", "15 – 400 mm"], ["Water temperature", "Up to 130 °C"], ["Max pressure", "16 bar (232 psi)"], ["Standard", "ISO 4064 Class B"], ["Types", "Multijet, Woltman"]],
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/water-meter/w-cold.webp",
  imageAlt: "Woltman cold water meter UPC-WMC-110",
  primary: { label: "View all 5 models", href: WATER.list },

  intro: {
    kicker: "Overview",
    h2: "Multijet for small lines, Woltman for large ones",
    paras: [
      "A multijet meter splits the water into several jets that turn an impeller, so it reads evenly at low flows and suits supply lines from 15 to 50 mm. A Woltman meter has a turbine in line with the flow, which keeps the pressure loss low at high flow rates in lines from 40 to 400 mm.",
      "Valvenok lists five UPC Instruments models. The multijet meters have brass bodies and threaded ends, in cold (below 50 °C) and hot (below 90 °C) versions; the 15 mm cold meter is ISI marked. The Woltman meters come in cold (up to 50 °C), hot (up to 90 °C) and superhot (up to 130 °C, 40 to 200 mm) versions, with a magnetic drive that is not affected by outside magnetic fields, a dry dial register and a register that turns through 360° for easy reading. All five are built to ISO 4064 Class B and rated below 1.6 MPa, 16 bar (232 psi).",
    ],
  },

  which: {
    h2: "Which meter for which job",
    lead: "Start from the line size and the water temperature. Each line opens the model’s own page.",
    rows: [
      { job: "Cold water supply, 15 to 50 mm", pick: "UPC-MJTC-112 multijet cold, brass body, threaded ends", href: `${P}/upc-mjtc-112` },
      { job: "Hot water supply, 15 to 50 mm, below 90 °C", pick: "UPC-MJTH-112 multijet hot, brass body", href: `${P}/upc-mjth-112` },
      { job: "Municipal, commercial or industrial water supply, 40 to 400 mm", pick: "UPC-WMC-110 Woltman cold, up to 50 °C", href: `${P}/upc-wmc-110` },
      { job: "Industrial and commercial heating systems, 40 to 400 mm", pick: "UPC-WMH-110 Woltman hot, up to 90 °C", href: `${P}/upc-wmh-110` },
      { job: "High-temperature water, 40 to 200 mm, up to 130 °C", pick: "UPC-WMSH-110 Woltman superhot", href: `${P}/upc-wmsh-110` },
    ],
  },

  cards: {
    kicker: "Models",
    h2: "The five meters",
    lead: "Each card opens the product page with the full specification and a quote button.",
    items: [
      card("upc-mjtc-112", "Multijet cold water meter", "Brass body, threaded ends, 15 – 50 mm. The 15 mm size is ISI marked.", ["15 – 50 mm", "Brass", "ISO 4064"]),
      card("upc-mjth-112", "Multijet hot water meter", "Brass body for hot water, 15 – 50 mm.", ["15 – 50 mm", "Brass", "ISO 4064"]),
      card("upc-wmc-110", "Woltman cold water meter", "Magnetic drive, dry dial register, 360° rotatable register.", ["40 – 400 mm", "ISO 4064:1993"]),
      card("upc-wmh-110", "Woltman hot water meter", "Magnetic drive, dry dial register, for hot water up to 90 °C.", ["40 – 400 mm", "ISO 4064:1993"]),
      card("upc-wmsh-110", "Woltman superhot water meter", "For water up to 130 °C, with a magnetic drive and dry dial register.", ["40 – 200 mm", "ISO 4064:1993"]),
    ],
  },

  faq: {
    h2: "Water meter questions",
    items: [
      { icon: CompareArrowsOutlinedIcon, q: "Multijet or Woltman meter?", a: "Multijet meters read well at low flows and suit small supply lines from 15 to 50 mm. Woltman meters keep the pressure loss low at high flows and suit larger lines from 40 to 400 mm." },
      { icon: ThermostatOutlinedIcon, q: "Cold, hot or superhot?", a: "Choose by the highest water temperature: cold meters are for water up to 50 °C, hot meters up to 90 °C, and the Woltman superhot meter up to 130 °C." },
      { icon: VerifiedOutlinedIcon, q: "What does ISO 4064 Class B mean?", a: "ISO 4064 is the international standard for water meters. Its metrological classes set the flow range over which a meter must stay within its accuracy limits; these meters are listed as Class B. Ask us for the test or calibration documents you need with your quote." },
      { icon: SensorsOutlinedIcon, q: "Why a magnetic drive and a dry dial register?", a: "On the Woltman meters the turbine drives the register through a magnetic coupling, so the dial sits dry and stays clear and readable. The drive is not affected by outside magnetic fields." },
      { icon: StraightenOutlinedIcon, q: "What size meter do I need?", a: "Usually the meter matches the pipe size, but it should be chosen for the normal and maximum flow rather than the pipe alone. Send us the line size and flow and we will confirm the size." },
    ],
  },

  guides: [
    { label: "Quality and certificates", href: "/quality" },
    { label: "Delivery information", href: "/delivery" },
    { label: "Instrumentation range", href: "/instrumentation" },
  ],

  cta: {
    title: "Need a meter for your line?",
    text: "Send the line size, water temperature, pressure and the flow range, and we’ll recommend a meter and quote it with the lead time.",
  },
};

export default function WaterMetersType() {
  return <RangeTypePage config={CONFIG} models={WATER.list} total={METERS.length} />;
}
