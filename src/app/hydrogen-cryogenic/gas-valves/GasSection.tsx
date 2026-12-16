"use client";

// Gas & cryogenic valves: section page (shared SectionPage). Counts come from the server page.
import PropaneTankOutlinedIcon from "@mui/icons-material/PropaneTankOutlined";
import AcUnitOutlinedIcon from "@mui/icons-material/AcUnitOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SectionPage, { type SectionConfig } from "@/src/app/high-pressure/fittings/_shared/SectionPage";
import { GROUPS } from "../components/HydrogenHub";

const IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic";
const BF = "/valves/industrial-valves/butterfly-valves";
// Cryogenic butterfly cards as on the Hydrogen & High Pressure page
const CRYO = GROUPS.find((g) => g.key === "gas")!.ranges.filter((r) => r.href.startsWith(BF));

export default function GasSection({ total, h2, lpg, ig }: { total: number; h2: number; lpg: number; ig: number }) {
  const config: SectionConfig = {
    kicker: "Hydrogen & High Pressure · Gas & cryogenic",
    h1: ["Gas cylinder", "& cryogenic valves"],
    lead: `${total} Youngdo valves for hydrogen, LPG and industrial gas cylinders, and Value Valves butterfly valves for cold and liquefied gas lines. Start with the gas, then compare the models.`,
    types: [
      { title: "Hydrogen cylinder valves", brands: "Youngdo", text: `${h2} models with thermal relief, for storage, vehicles and trailers.`, pressure: "30–700 bar", href: "/hydrogen-cryogenic/hydrogen", img: `${IMG}/HE-700.png` },
      { title: "LPG cylinder valves", brands: "Youngdo", text: `${lpg} cylinder, overfilling prevention and piping valves.`, pressure: "Up to 23.5 bar", href: "/hydrogen-cryogenic/lpg", img: `${IMG}/YLC-2821.png` },
      { title: "Industrial gas valves", brands: "Youngdo", text: `${ig} valves for oxygen, nitrogen, argon, acetylene, chlorine and more.`, pressure: "Up to 250 bar", href: "/hydrogen-cryogenic/industrial-gas", img: `${IMG}/YOC-2820.png` },
      ...CRYO.map(({ title, brands, text, pressure, href, img }) => ({ title, brands, text, pressure, href, img })),
    ],
    stats: [
      { value: String(total), unit: "models", label: "Youngdo gas and cylinder valves" },
      { value: "700", unit: "bar", label: "Highest rating, hydrogen (70 MPa)" },
      { value: "3", unit: "gas groups", label: "Hydrogen, LPG, industrial gases" },
      { value: "−196", unit: "°C", label: "Butt-welded cryogenic butterfly valves" },
    ],
    intro: {
      kicker: "Overview",
      h2: "Two kinds of gas valve",
      paras: [
        "A cylinder valve is the shut-off on top of a gas cylinder. It screws into the cylinder neck, gives the outlet for the regulator or filling equipment and, in many designs, carries a pressure relief device. The inlet and outlet threads change with the gas and the country, so the valve is chosen by gas first.",
        "A cryogenic valve sits in the pipework and is built for very cold liquefied gas such as LNG. Value Valves butterfly valves cover this side, in butt-welded, triple offset and anti-condensation designs.",
        "Approvals vary by model. Tell us the gas, the cylinder and the country it will be used in and we will check the model before you order.",
      ],
      img: `${IMG}/HE-700.png`,
      imgAlt: "Youngdo HE-700 hydrogen cylinder valve",
    },
    which: {
      title: "Which gas valve for which job",
      lead: "Start from the gas and where the valve goes.",
      rows: [
        { job: "Hydrogen cylinders, vehicles or tube trailers", pick: "Youngdo hydrogen cylinder valve, 350 or 700 bar", href: "/hydrogen-cryogenic/hydrogen" },
        { job: "LPG or propane cylinders", pick: "Youngdo LPG cylinder valve or OPD", href: "/hydrogen-cryogenic/lpg" },
        { job: "Oxygen, nitrogen, argon, acetylene or chlorine", pick: "Youngdo industrial gas valve", href: "/hydrogen-cryogenic/industrial-gas" },
        { job: "LNG or liquid nitrogen pipework", pick: "Butt-welded cryogenic butterfly valve", href: `${BF}/butt-welded-butterfly-valve` },
        { job: "Cold lines that drip or ice up", pick: "Anti-condensation butterfly valve", href: `${BF}/anti-condensation-butterfly-valve` },
      ],
    },
    typesTitle: { kicker: "Product types", h2: "Every gas and cryogenic valve", lead: "Open a type to see its models, threads and pressures." },
    faq: {
      title: "Gas and cryogenic valve questions",
      items: [
        { icon: PropaneTankOutlinedIcon, q: "Can one cylinder valve be used for different gases?", a: "Usually not. Outlets differ between gases on purpose, so equipment for one gas cannot be connected to another. Tell us the gas and the market and we will match the outlet." },
        { icon: SpeedOutlinedIcon, q: "What pressure should the valve be rated for?", a: "At least the service pressure of the cylinder. Hydrogen models run to 700 bar (70 MPa), industrial gas models to 250 bar (25 MPa) and LPG models to 23.5 bar (2.35 MPa)." },
        { icon: AcUnitOutlinedIcon, q: "What makes a valve cryogenic?", a: "Its materials and design are suited to very low temperatures. The Value Valves butt-welded range goes down to −196 °C and the triple offset cryogenic version to −100 °C." },
        { icon: VerifiedOutlinedIcon, q: "Which approvals do the valves have?", a: "They vary by model: KGS, KS, EC79, R134 and others are listed by Youngdo. UK and EU conformity is confirmed on request before you order." },
      ],
    },
    guides: [
      { label: "About Youngdo", href: "/brands/youngdo" },
      { label: "Gas pressure regulators", href: "/instrumentation/gas-pressure-regulator" },
    ],
    cta: { title: "Need a gas valve matched?", text: "Send the gas, pressure, cylinder thread, outlet and country, and we’ll match the model and quote it." },
  };
  return <SectionPage config={config} />;
}
