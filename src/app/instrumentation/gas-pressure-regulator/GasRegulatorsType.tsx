"use client";

// Gas pressure regulators type page: the four Pietro Fiorentini direct-operated
// regulators. Facts from ./regulators (the figures already on the site).
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import AcUnitRoundedIcon from "@mui/icons-material/AcUnitRounded";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import type { TypeConfig } from "../_range/RangeType";
import RangeTypePage from "../_range/RangeTypePage";
import { GAS_REG, REGULATORS, PF_LOGO } from "./regulators";

const P = GAS_REG.productBase;
const card = (slug: string, note: string, chips: string[]) => {
  const r = REGULATORS.find((x) => x.slug === slug)!;
  return { title: r.code, note, img: r.image, href: `${P}/${slug}`, badge: r.badge, brand: { name: "Pietro Fiorentini", logo: PF_LOGO }, chips };
};

const CONFIG: TypeConfig = {
  kicker: "Pietro Fiorentini",
  h1: ["Gas pressure", "regulators"],
  lead: "Four direct-operated Pietro Fiorentini regulators for natural gas transmission and distribution, from 85 bar (1,233 psi) to 250 bar (3,626 psi) design pressure. All fail open; three are hydrogen ready for NG-H2 blending.",
  facts: [["Models", "4"], ["Design pressure", "Up to 250 bar (3,626 psi)"], ["Outlet", "0.85 – 75 bar (12 – 1,088 psi)"], ["Fail mode", "Fail open"], ["Temperature", "-20 °C to +60 °C"], ["Connections", "ASME B16.5 flanged or threaded"]],
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/gas-regulator/staflux-187.jpg",
  imageAlt: "Pietro Fiorentini Staflux 187 gas pressure regulator",
  primary: { label: "View all 4 models", href: GAS_REG.list },

  intro: {
    kicker: "Overview",
    h2: "Direct-operated regulators for gas networks",
    paras: [
      "A direct-operated regulator holds the outlet pressure with a diaphragm balanced against a spring or a regulated counter pressure, with no separate pilot. If the diaphragm fails, the regulator fails open, so it is normally fitted with a monitor or a slam shut device downstream.",
      "Valvenok supplies four Pietro Fiorentini models. The Dival 160 AP, 85 bar (1,233 psi) in 1\", and the Staflux 185, up to 100 bar (1,450 psi) in 1\" to 3\", have ASME B16.5 Class 300 and 600 flanges. The Staflux 187 takes inlet pressures up to 250 bar (3,626 psi) with Class 1500 flanges. The ATF 15 is a small threaded regulator for instrument gas, actuator and pilot feeds, with an anti-freeze seat. All four are rated -20 °C to +60 °C, with accuracy class up to AC 5 and lock-up class up to SG 10.",
    ],
  },

  which: {
    h2: "Which regulator for which job",
    lead: "Start from the inlet pressure and what the regulator feeds. Each line opens the model’s own page.",
    rows: [
      { job: "Medium pressure distribution with a low outlet pressure", pick: "Dival 160 AP: inlet up to 85 bar (1,233 psi), outlet 0.85 – 4.5 bar (12 – 65 psi)", href: `${P}/dival-160-ap` },
      { job: "Transmission or distribution in 2\" or 3\" lines", pick: "Staflux 185: 1\", 2\" or 3\", design up to 100 bar (1,450 psi)", href: `${P}/staflux-185` },
      { job: "High-pressure transmission, inlet above 100 bar (1,450 psi)", pick: "Staflux 187: inlet up to 250 bar (3,626 psi), Class 1500 RF / RTJ", href: `${P}/staflux-187` },
      { job: "Instrument gas, actuator or pilot feed that may freeze", pick: "ATF 15: anti-freeze seat, 1\" NPT inlet, outlet 1.5 – 60 barg (22 – 870 psi)", href: `${P}/atf-15` },
      { job: "Hydrogen blended into natural gas", pick: "Dival 160 AP, Staflux 187 or ATF 15 (hydrogen ready for NG-H2 blending)", href: `${GAS_REG.list}?h2=Hydrogen%20ready` },
    ],
  },

  cards: {
    kicker: "Models",
    h2: "The four regulators",
    lead: "Each card opens the product page with the full specification and a quote button.",
    items: [
      card("dival-160-ap", "Diaphragm and regulating spring. Inlet 1.4 – 85 bar (20 – 1,233 psi), outlet 0.85 – 4.5 bar (12 – 65 psi). Slam shut option.", ['1"', "Class 300 / 600", "H2 ready"]),
      card("staflux-185", "Diaphragm and regulated counter pressure. Inlet 2 – 85 bar (29 – 1,233 psi), outlet 1 – 75 bar (15 – 1,088 psi). Slam shut option.", ['1" – 3"', "Class 300 / 600"]),
      card("staflux-187", "For inlet pressures up to 250 bar (3,626 psi). Outlet 1 – 75 bar (15 – 1,088 psi). A 100% hydrogen version is available separately.", ['1"', "Class 1500", "H2 ready"]),
      card("atf-15", "Spring loaded, with an anti-freeze seat. For instrument gas, actuators and regulator pilot feeds.", ['1" NPT', "Rp ¼\" outlet", "H2 ready"]),
    ],
  },

  faq: {
    h2: "Gas regulator questions",
    items: [
      { icon: CompareArrowsOutlinedIcon, q: "Direct-operated or pilot-operated regulator?", a: "A direct-operated regulator senses the outlet pressure on its own diaphragm, so it is simple, quick to respond and has few parts. Pilot-operated regulators use a small pilot to drive the main valve and suit larger flows with tighter control. All four models here are direct operated." },
      { icon: ShieldOutlinedIcon, q: "What does fail open mean?", a: "If the diaphragm or spring fails, a fail open regulator opens rather than shuts, so supply is not lost. The downstream line is then protected by a monitor regulator, a slam shut valve or a relief valve. The Dival 160 AP and Staflux 185 can be supplied with a slam shut device." },
      { icon: SpeedOutlinedIcon, q: "What are accuracy class and lock-up class?", a: "Accuracy class (AC) is how far the outlet pressure may move from the set point across the flow range, as a percentage. Lock-up class (SG) is how far the pressure may rise above set point when flow stops. These models are rated up to AC 5 and SG 10." },
      { icon: ScienceOutlinedIcon, q: "Can these regulators handle hydrogen?", a: "The Dival 160 AP, Staflux 187 and ATF 15 are hydrogen ready for natural gas and hydrogen blends. A 100% hydrogen version of the Staflux 187 is available separately. Tell us the hydrogen content with your enquiry and we will confirm the version with Pietro Fiorentini." },
      { icon: AcUnitRoundedIcon, q: "Why does a regulator freeze, and how does the ATF 15 stop it?", a: "Gas cools as its pressure drops, and a large drop can freeze moisture at the seat. The ATF 15 routes the main gas flow to warm the seat during pressure reduction, which is why it suits instrument gas and pilot feeds taken from high-pressure lines." },
    ],
  },

  guides: [
    { label: "Droop, lock-up and freezing in gas regulators", href: "/news/gas-pressure-regulator-droop-lock-up-freezing" },
    { label: "Valvenok and Pietro Fiorentini", href: "/news/pietro-fiorentini-partnership" },
    { label: "About Pietro Fiorentini", href: "/brands/pietro-fiorentini" },
  ],

  cta: {
    title: "Need a regulator sized?",
    text: "Send the gas, inlet and outlet pressure, maximum flow and line size, and we’ll recommend a Pietro Fiorentini model and quote it with the lead time.",
  },
};

export default function GasRegulatorsType() {
  return <RangeTypePage config={CONFIG} models={GAS_REG.list} total={REGULATORS.length} />;
}
