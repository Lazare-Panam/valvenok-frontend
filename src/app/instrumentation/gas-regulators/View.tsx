"use client";

// Gas regulators: category page in the shared CategoryPage layout. Facts from ../gas-pressure-regulator.
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import AcUnitRoundedIcon from "@mui/icons-material/AcUnitRounded";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import PropaneTankOutlinedIcon from "@mui/icons-material/PropaneTankOutlined";
import CategoryPage, { type Category } from "@/src/app/_category/CategoryPage";
import { RegulatorDrawing } from "@/src/app/_category/drawings";
import { GAS_REG, PF_LOGO, REGULATORS } from "../gas-pressure-regulator/regulators";

const P = GAS_REG.productBase;
const img = (slug: string) => REGULATORS.find((r) => r.slug === slug)?.image ?? "";
const CATS: Category[] = [
  { key: "dival", title: "Dival 160 AP", does: "Medium pressure distribution, low outlet pressure", text: "Diaphragm and regulating spring. Inlet 1.4 – 85 bar (20 – 1,233 psi), outlet 0.85 – 4.5 bar (12 – 65 psi). Slam shut option.", products: ["1\"", "Class 300 / 600", "H2 ready"], sub: ["Distribution", "85 bar"], tag: "85 bar (1,233 psi)", img: img("dival-160-ap"), href: `${P}/dival-160-ap` },
  { key: "s185", title: "Staflux 185", does: "Transmission or distribution in 1\" to 3\" lines", text: "Diaphragm and regulated counter pressure. Inlet 2 – 85 bar (29 – 1,233 psi), outlet 1 – 75 bar (15 – 1,088 psi). Slam shut option.", products: ["1\" – 3\"", "Class 300 / 600"], sub: ["1\" to 3\" lines", "to 100 bar"], tag: "Up to 100 bar (1,450 psi)", img: img("staflux-185"), href: `${P}/staflux-185` },
  { key: "s187", title: "Staflux 187", does: "High-pressure transmission", text: "For inlet pressures up to 250 bar (3,626 psi). Outlet 1 – 75 bar (15 – 1,088 psi). A 100% hydrogen version is available separately.", products: ["1\"", "Class 1500", "H2 ready"], sub: ["Transmission", "to 250 bar"], tag: "Up to 250 bar (3,626 psi)", img: img("staflux-187"), href: `${P}/staflux-187` },
  { key: "atf", title: "ATF 15", does: "Instrument gas, actuator and pilot feeds that may freeze", text: "Spring loaded, with an anti-freeze seat. For instrument gas, actuators and regulator pilot feeds.", products: ["1\" NPT", "Rp ¼\" outlet", "H2 ready"], sub: ["Instrument gas", "to 220 barg"], tag: "Up to 220 barg (3,191 psi)", img: img("atf-15"), href: `${P}/atf-15` },
];

export default function View() {
  return (
    <CategoryPage config={{
      kicker: "Instrumentation", h1: ["Gas", "regulators"],
      lead: "Regulators bring gas down from line pressure and hold it steady at the outlet. Four direct-operated Pietro Fiorentini models cover transmission, distribution and instrument gas.",
      second: { label: "Compare all four", href: GAS_REG.overview },
      brands: [{ name: "Pietro Fiorentini", logo: PF_LOGO, scale: 1.5 }], cats: CATS,
      stats: [
        { value: String(REGULATORS.length), unit: "models", label: "Direct operated, each with its own page" },
        { value: "250", unit: "bar", label: "Highest design pressure (3,626 psi), Staflux 187" },
        { value: "3", unit: "H2 ready", label: "For hydrogen blended into natural gas" },
        { value: "-20 to +60", unit: "°C", label: "Design temperature, all four models" },
      ],
      finder: {
        kicker: "Regulator finder", title: "Not sure which regulator?", lead: "Start from the inlet pressure and what the regulator feeds.", ask: "What does it feed?", need: "You’ll need",
        jobs: [
          { label: "A low pressure distribution line", parts: "Inlet up to 85 bar (1,233 psi), outlet 0.85 – 4.5 bar (12 – 65 psi).", picks: ["dival"] },
          { label: "A 2\" or 3\" line", parts: "The only model in 1\", 2\" and 3\", with design up to 100 bar (1,450 psi).", picks: ["s185"] },
          { label: "A line above 100 bar", parts: "Inlet up to 250 bar (3,626 psi), Class 1500 RF / RTJ flanges.", picks: ["s187"] },
          { label: "Instruments, actuators or pilots", parts: "A small threaded regulator with an anti-freeze seat, outlet 1.5 – 60 barg (22 – 870 psi).", picks: ["atf"] },
          { label: "Hydrogen blends", parts: "Any of the three hydrogen ready models. Tell us the hydrogen content.", picks: ["dival", "s187", "atf"] },
        ],
      },
      types: { title: "Every gas regulator we supply", lead: "Four models from Pietro Fiorentini. Each one opens its own page, with the full specification and a quote button." },
      how: {
        title: "How a direct-operated regulator works",
        steps: [["A spring", "or a counter pressure pushes the valve open, and gas flows."], ["Outlet pressure", "acts under the diaphragm. As it rises to the set point, it closes the valve."], ["If the diaphragm fails", "the regulator fails open, so a monitor or slam shut is normally fitted as well."]],
        drawing: <RegulatorDrawing />,
      },
      quality: {
        kicker: "Sizing", title: "What we need to size it", lead: "Send what you have and we’ll confirm the model and version with Pietro Fiorentini.",
        list: {
          title: "Send these with your enquiry",
          items: [
            { icon: PropaneTankOutlinedIcon, title: "Gas", text: "natural gas, or the hydrogen content of the blend" },
            { icon: SpeedOutlinedIcon, title: "Inlet and outlet pressure", text: "the lowest and highest inlet, and the outlet you need" },
            { icon: StraightenOutlinedIcon, title: "Maximum flow and line size", text: "with the flange class or thread" },
            { icon: ShieldOutlinedIcon, title: "Protection", text: "slam shut is an option on the Dival 160 AP and Staflux 185" },
          ],
        },
        panel: {
          title: "Performance",
          figures: [{ value: "AC 5", label: "Accuracy class, up to" }, { value: "SG 10", label: "Lock-up class, up to" }, { value: "0.85–75", unit: "bar", label: "Outlet pressure across the range (12 to 1,088 psi)" }],
          chipsTitle: "Connections", chips: ["ASME B16.5 Class 300", "Class 600", "Class 1500 RF / RTJ", "1\" NPT"],
        },
      },
      uses: { title: "Guides and related pages", links: [["Droop, lock-up and freezing in gas regulators", "/news/gas-pressure-regulator-droop-lock-up-freezing"], ["Gas pressure regulators compared", GAS_REG.overview], ["All models in one table", GAS_REG.list], ["About Pietro Fiorentini", "/brands/pietro-fiorentini"], ["Instrumentation range", "/instrumentation"]] },
      faq: { title: "Choosing a gas regulator", items: [
        { icon: CompareArrowsOutlinedIcon, q: "Staflux 185 or Staflux 187?", a: "The Staflux 185 comes in 1\", 2\" and 3\" with a design pressure up to 100 bar (1,450 psi). The Staflux 187 is a 1\" regulator for inlet pressures up to 250 bar (3,626 psi), with Class 1500 flanges." },
        { icon: ShieldOutlinedIcon, q: "Do I need a slam shut valve as well?", a: "These regulators fail open, so the downstream line is normally protected by a monitor regulator, a slam shut valve or a relief valve. The Dival 160 AP and Staflux 185 can be supplied with a slam shut device." },
        { icon: ScienceOutlinedIcon, q: "Which models are hydrogen ready?", a: "The Dival 160 AP, Staflux 187 and ATF 15, for hydrogen blended into natural gas. A 100% hydrogen version of the Staflux 187 is available separately." },
        { icon: AcUnitRoundedIcon, q: "Which regulator suits gas that may freeze?", a: "The ATF 15. It uses the main gas flow to warm the seat as the pressure drops, which suits instrument gas and pilot feeds taken from high-pressure lines." },
      ] },
      cta: { title: "Need a regulator sized?", text: "Send the gas, inlet and outlet pressure, maximum flow and line size, and we’ll recommend a Pietro Fiorentini model and quote it with the lead time." },
    }} />
  );
}
