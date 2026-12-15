"use client";

// Pietro Fiorentini brand page (Susin brand-page format). Same four ranges and
// figures as before the redesign (fixed 14 Dec 2026), now as cards.

import TripOriginOutlinedIcon from "@mui/icons-material/TripOriginOutlined";
import WindPowerOutlinedIcon from "@mui/icons-material/WindPowerOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import BrandView, { type BrandConfig } from "../_shared/BrandView";

const config: BrandConfig = {
  name: "Pietro Fiorentini",
  logo: "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/logo.svg",
  logoHeight: 48,
  h1: ["Pietro Fiorentini", "Gas Valves & Regulators"],
  heroText: "The Pietro Fiorentini range on Valvenok for natural gas transmission and distribution: the Deltaflux trunnion mounted control ball valve, BF 31 and BF 32 gas butterfly valves and direct-operated gas pressure regulators, with hydrogen-ready versions on selected models.",
  heroTint: "#FFF7DD",
  categories: [
    { id: "ball", title: "Ball Valves", lead: "Trunnion mounted control ball valve to ANSI Class 2500.", href: "/valves/industrial-valves/ball-valves", icon: TripOriginOutlinedIcon },
    { id: "butterfly", title: "Butterfly Valves", lead: "Gas distribution butterfly valves, DN 50 to 600.", href: "/valves/industrial-valves/butterfly-valves", icon: WindPowerOutlinedIcon },
    { id: "regulators", title: "Regulators", lead: "Direct-operated gas pressure regulators.", href: "/instrumentation/gas-pressure-regulator", icon: SpeedOutlinedIcon },
  ],
  cards: [
    { key: "deltaflux", code: "DFX", name: "Deltaflux Control Ball Valve", kind: "Ball Valve", cat: "ball", tag: "DN 50–1200 · ANSI Class 150–2500", text: "Trunnion mounted control ball valve made by TIV Valves for Pietro Fiorentini. Modulates flow and pressure drop with a high Kv when fully open, in side entry, welded body and top entry versions. API 6D; 6A, 6DSS, SIL 2 and API 607 by version.", img: "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/ball-valves/deltaflux.jpg", href: "/valves/industrial-valves/ball-valves/pf-deltaflux" },
    { key: "bf31", code: "BF 31", name: "BF 31 Butterfly Valve", kind: "Butterfly Valve", cat: "butterfly", tag: "DN 300–600 · 16 bar PN16 / 19 bar ANSI 150", text: "Large bore butterfly valve for medium and low pressure gas distribution. Hermetic internal seal, 360° self-cleaning rotation, NBR or FKM seals.", img: "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/bf-31.jpg", href: "/valves/industrial-valves/butterfly-valves/pf-bf31" },
    { key: "bf32", code: "BF 32", name: "BF 32 Butterfly Valve", kind: "Butterfly Valve", cat: "butterfly", tag: "DN 50–250 · 16 bar PN16 / 19 bar ANSI 150", text: "Medium bore butterfly valve for medium and low pressure gas distribution, with dual sealing rings and an in-line seal check port. Viton standard, NBR on request.", img: "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/bf-32.jpg", href: "/valves/industrial-valves/butterfly-valves/pf-bf32" },
    { key: "regulators", code: "REG", name: "Direct-Operated Gas Pressure Regulators", kind: "Regulator", cat: "regulators", tag: "Up to 250 bar (Staflux 187)", text: "Dival 160 AP, Staflux 185, Staflux 187 and ATF 15. Fail open, ASME B16.5 Class 300 / 600 / 1500 ends, hydrogen-ready on selected models and biomethane compatible. Inlet pressure depends on the model.", img: "https://pblol2.blob.core.windows.net/valvenok-images/products/gas-regulator/staflux-187.jpg", href: "/instrumentation/gas-pressure-regulator" },
  ],
  stats: [
    { value: "250", unit: "bar", label: "Staflux 187 regulator inlet pressure" },
    { value: "CL 2500", unit: "", label: "Deltaflux pressure class (ANSI 150–2500)" },
    { value: "DN 1200", unit: "", label: "Largest Deltaflux size (48\")" },
    { value: "H₂", unit: "ready", label: "Hydrogen-ready versions on selected models" },
  ],
  intro: {
    title: "Valves And Regulators For Gas Networks",
    paragraphs: [
      "Pietro Fiorentini supplies equipment for natural gas transmission and distribution. Valvenok lists four of its ranges: a control ball valve, two butterfly valves and a family of direct-operated pressure regulators.",
      "The Deltaflux is a trunnion mounted control ball valve, made by TIV Valves for Pietro Fiorentini, from DN 50 to 1200 and ANSI Class 150 to 2500, built to API 6D with fire-safe and SIL 2 versions. It modulates flow and pressure drop as well as isolating. BF 31 (DN 300–600) and BF 32 (DN 50–250) are butterfly valves for medium and low pressure gas networks, rated 16 bar to UNI PN16 or 19 bar to ANSI 150 RF.",
      "The Dival 160 AP, Staflux 185, Staflux 187 and ATF 15 regulators hold downstream pressure steady. Inlet pressure depends on the model, up to 250 bar on the Staflux 187. Hydrogen-ready versions are available on selected models.",
    ],
  },
  which: [
    { job: "Flow and pressure control on a gas pipeline", pick: "Deltaflux control ball valve", href: "/valves/industrial-valves/ball-valves/pf-deltaflux" },
    { job: "Large bore gas distribution isolation, DN 300–600", pick: "BF 31 butterfly valve", href: "/valves/industrial-valves/butterfly-valves/pf-bf31" },
    { job: "Medium bore gas distribution, DN 50–250", pick: "BF 32 butterfly valve", href: "/valves/industrial-valves/butterfly-valves/pf-bf32" },
    { job: "Reducing and holding gas pressure", pick: "Dival, Staflux or ATF 15 regulator", href: "/instrumentation/gas-pressure-regulator" },
  ],
  docs: [{ label: "BF 31 Butterfly Valve Brochure", href: "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/pietro-florentini/butterfly-valves/bf31_brochure.pdf", kind: "Product brochure" }],
  docsNote: "Brochures we hold as PDFs. Ask us for data sheets on the other ranges.",
  guides: [
    { label: "Regulator Droop, Lock-Up & Freezing", href: "/news/gas-pressure-regulator-droop-lock-up-freezing" },
    { label: "Butterfly Valve Guide", href: "/news/butterfly-valve-guide" },
    { label: "Pietro Fiorentini Partnership", href: "/news/pietro-fiorentini-partnership" },
  ],
  faq: [
    { icon: StraightenOutlinedIcon, q: "What sizes and pressure classes does the Deltaflux cover?", a: "DN 50 to 1200 (2\" to 48\") in ANSI Class 150 to 2500, from −196 °C to +425 °C. It is built to API 6D, with API 6A, 6DSS, SIL 2 and API 607 fire-safe options depending on the version." },
    { icon: SpeedOutlinedIcon, q: "Which regulator handles the highest inlet pressure?", a: "The Staflux 187, rated up to 250 bar. Inlet pressure depends on the model, so tell us your inlet and outlet pressures and flow and we will pick the regulator." },
    { icon: BoltOutlinedIcon, q: "Are the valves and regulators suitable for hydrogen?", a: "Hydrogen-ready versions are available on selected models. Tell us the hydrogen blend and pressure, and we will confirm which versions apply." },
    { icon: VerifiedOutlinedIcon, q: "What is the difference between BF 31 and BF 32?", a: "Size and sealing. BF 31 covers DN 300–600 with a hermetic internal seal; BF 32 covers DN 50–250 with dual sealing rings and an in-line seal check port. Both are rated 16 bar (UNI PN16) or 19 bar (ANSI 150 RF)." },
    { icon: DescriptionOutlinedIcon, q: "Can I get data sheets?", a: "The BF 31 brochure is on this page. For the other ranges, ask us and we will send the data sheet with your quote." },
  ],
  cta: {
    title: "Need A Pietro Fiorentini Valve Or Regulator?",
    text: "Send the gas, line size, inlet and outlet pressure and flow, and we will pick the valve or regulator and quote it.",
    allHref: "/valves/industrial-valves",
    allLabel: "All industrial valves",
  },
  rangeTitle: "Pietro Fiorentini Ranges",
};

export default function PietroFiorentiniBrandView() {
  return <BrandView config={config} />;
}
