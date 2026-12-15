"use client";

// Youngdo brand page (Susin brand-page format). Cards are built from the Youngdo
// gas valve catalogue (GAS_VALVE_DATA) used by /high-pressure/valves/gas-valves:
// hydrogen valves by series, LPG and industrial gas valves by category.

import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import LocalGasStationOutlinedIcon from "@mui/icons-material/LocalGasStationOutlined";
import FactoryOutlinedIcon from "@mui/icons-material/FactoryOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import WhatshotOutlinedIcon from "@mui/icons-material/WhatshotOutlined";
import CableOutlinedIcon from "@mui/icons-material/CableOutlined";
import GppGoodOutlinedIcon from "@mui/icons-material/GppGoodOutlined";
import BrandView, { type BrandConfig } from "../_shared/BrandView";
import { GAS_VALVE_DATA, certTokens, type GasValve } from "@/src/app/high-pressure/valves/gas-valves/data";

// Working pressure string → bar (MPa × 10, psi × 0.0689476); highest number found
const toBar = (wp: string) => {
  const out: number[] = [];
  for (const m of wp.matchAll(/(\d[\d,.]*)\s*(?:–\s*(\d[\d,.]*)\s*)?(MPa|psi)/gi)) {
    const nums = [m[1], m[2]].filter(Boolean).map((n) => Number(n!.replace(/,/g, "")));
    for (const n of nums) out.push(m[3].toLowerCase() === "mpa" ? n * 10 : n * 0.0689476);
  }
  return out.length ? Math.max(...out) : 0;
};

const SECTIONS = [
  { id: "hydrogen", gas: "Hydrogen", href: "/hydrogen-cryogenic/hydrogen", by: (v: GasValve) => v.series },
  { id: "lpg", gas: "LPG", href: "/hydrogen-cryogenic/lpg", by: (v: GasValve) => v.category },
  { id: "industrial-gas", gas: "Industrial Gas", href: "/hydrogen-cryogenic/industrial-gas", by: (v: GasValve) => v.category },
] as const;

const NAME: Record<string, string> = {
  HC: "HC Hydrogen Cylinder Valve", HE: "HE Hydrogen Cylinder Valve", HK: "HK Hydrogen Cylinder Valve", HS: "HS Hydrogen Cylinder Valve", HSL: "HSL Hydrogen Cylinder Valve",
  EP: "EP Hydrogen Cylinder Valves", DRV: "DRV Hydrogen Cylinder Valve", YHT: "YHT Hydrogen Tube Trailer Valves", YEX: "YEX Explosion-Proof Valve",
  Cylinder: "LPG Cylinder Valves", OPD: "OPD Overfilling Prevention Devices", Piping: "LPG Piping Valves",
};

const CARDS: BrandConfig["cards"] = SECTIONS.flatMap((sec) => {
  const rows = GAS_VALVE_DATA.filter((v) => v.gasType === sec.gas);
  const keys = [...new Set(rows.map(sec.by))];
  return keys.map((k) => {
    const models = rows.filter((v) => sec.by(v) === k);
    const bar = Math.max(...models.map((v) => toBar(v.workingPressure)));
    const certs = [...new Set(models.flatMap((v) => certTokens(v.certification)))];
    const list = models.map((v) => v.model);
    return {
      key: `${sec.id}-${k}`,
      code: sec.id === "hydrogen" ? k : `${list.length}`,
      name: NAME[k] ?? `${k}${sec.gas === "Industrial Gas" ? " Valves" : ""}`,
      kind: sec.gas,
      cat: sec.id,
      text: `${list.length} model${list.length > 1 ? "s" : ""}: ${list.slice(0, 6).join(", ")}${list.length > 6 ? " and more" : ""}.${certs.length ? ` Approvals by model: ${certs.join(", ")}.` : ""}`,
      tag: bar ? `Up to ${Math.round(bar).toLocaleString("en-GB")} bar` : `${list.length} models`,
      img: models[0].image,
      href: sec.href,
    };
  });
});

const count = (gas: string) => GAS_VALVE_DATA.filter((v) => v.gasType === gas).length;

const config: BrandConfig = {
  name: "Youngdo",
  logo: "https://pblol2.blob.core.windows.net/valvenok-images/brands/youngdo-logo.png",
  logoHeight: 44,
  h1: ["Youngdo", "Cylinder Valves"],
  heroText: `Youngdo hydrogen, LPG and industrial gas cylinder valves on Valvenok: ${GAS_VALVE_DATA.length} models, from LPG cylinder valves and overfill devices to hydrogen cylinder valves rated to 700 bar (70 MPa).`,
  heroTint: "#F3EEFF",
  categories: [
    { id: "hydrogen", title: "Hydrogen", lead: `${count("Hydrogen")} cylinder, tube trailer and explosion-proof valves.`, href: "/hydrogen-cryogenic/hydrogen", icon: BoltOutlinedIcon },
    { id: "lpg", title: "LPG", lead: `${count("LPG")} cylinder, OPD and piping valves.`, href: "/hydrogen-cryogenic/lpg", icon: LocalGasStationOutlinedIcon },
    { id: "industrial-gas", title: "Industrial Gas", lead: `${count("Industrial Gas")} tapered, unified, non-return, acetylene, chlorine and tube trailer valves.`, href: "/hydrogen-cryogenic/industrial-gas", icon: FactoryOutlinedIcon },
  ],
  cards: CARDS,
  stats: [
    { value: "700", unit: "bar", label: "Hydrogen cylinder valves (70 MPa)" },
    { value: String(GAS_VALVE_DATA.length), unit: "models", label: "Youngdo valves listed on Valvenok" },
    { value: "3", unit: "gases", label: "Hydrogen, LPG and industrial gas" },
    { value: "KGS", unit: "", label: "Plus KS, EC79, R134, CGA V-1 and UL by model" },
  ],
  intro: {
    title: "Valves For Gas Cylinders, Tube Trailers And Gas Piping",
    paragraphs: [
      "Youngdo makes the valves that sit on top of gas cylinders and on the piping around them. Valvenok lists the hydrogen, LPG and industrial gas ranges, with inlet and outlet threads, working pressure and approvals for every model.",
      `The hydrogen range covers ${count("Hydrogen")} models: HC, HE, HK, HS, HSL and EP valves for 350 and 700 bar (35 and 70 MPa) storage and vehicles, DRV and YHT valves for 350 to 450 bar (35 to 45 MPa) tube trailers and cylinders, and the YEX-1100 explosion-proof valve with IECEx. The LPG range has cylinder valves, overfilling prevention devices (OPD) and piping valves.`,
      "The industrial gas range covers tapered and unified inlet threads (including CGA, BS 341, DIN 477 and UNI 11144 outlets), non-return valves, and valves for acetylene, chlorine and ammonia, tube trailers and gas piping. Approvals vary by model: KGS, KS, EC79, R134, CGA V-1 and UL.",
    ],
  },
  which: [
    { job: "Hydrogen vehicle or storage cylinders, 350 or 700 bar", pick: "HC, HE, HK, HS or EP hydrogen cylinder valves", href: "/hydrogen-cryogenic/hydrogen" },
    { job: "Hydrogen tube trailers", pick: "YHT and DRV valves to 450 bar (45 MPa)", href: "/hydrogen-cryogenic/hydrogen" },
    { job: "Hazardous-area hydrogen service", pick: "YEX-1100 explosion-proof valve (IECEx)", href: "/hydrogen-cryogenic/hydrogen" },
    { job: "LPG cylinders and stopping overfilling", pick: "LPG cylinder valves and OPD devices", href: "/hydrogen-cryogenic/lpg" },
    { job: "General industrial gas cylinders", pick: "Tapered or unified inlet industrial gas valves", href: "/hydrogen-cryogenic/industrial-gas" },
    { job: "Acetylene, chlorine or ammonia", pick: "Acetylene and chlorine / ammonia valves", href: "/hydrogen-cryogenic/industrial-gas" },
  ],
  guides: [
    { label: "All Gas & Cylinder Valves (Filter)", href: "/high-pressure/valves/gas-valves" },
    { label: "Hydrogen & High Pressure Hub", href: "/hydrogen-cryogenic" },
    { label: "Leak-Tight Threads For Hydrogen", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
  ],
  faq: [
    { icon: SpeedOutlinedIcon, q: "What pressure are Youngdo hydrogen valves rated to?", a: "The HC, HE, HK, HS, HSL and EP series are rated 700 / 350 bar (70 / 35 MPa). DRV is 350 bar (35 MPa), the YHT tube trailer valves 450 bar (45 MPa) and the YEX-1100 30 bar (3 MPa)." },
    { icon: VerifiedOutlinedIcon, q: "Which approvals do Youngdo valves carry?", a: "It depends on the model. Hydrogen valves carry KGS, EC79, R134, CSEL or KHK (IECEx on the YEX-1100); LPG valves KGS, KS, CGA V-1 or UL; industrial gas valves KGS or KS on selected models. Each product table lists the approval model by model." },
    { icon: GppGoodOutlinedIcon, q: "What is an OPD?", a: "An overfilling prevention device stops an LPG cylinder being filled past its safe level. Youngdo OPD-3000, Y2700 and Y1800 are listed in the LPG range." },
    { icon: CableOutlinedIcon, q: "How do I pick the right connection?", a: "Match the inlet thread to the cylinder neck and the outlet to the regulator or filling connection, for example CGA, BS 341 or DIN 477. Every model's inlet and outlet threads are in the product tables." },
    { icon: WhatshotOutlinedIcon, q: "Do you have valves for acetylene and chlorine?", a: "Yes. The industrial gas range includes acetylene valves and chlorine / ammonia valves, with their own outlets and pressure ratings." },
  ],
  cta: {
    title: "Need A Youngdo Cylinder Valve?",
    text: "Send the gas, cylinder neck thread, outlet connection, working pressure and the approval you need, and we will match the Youngdo model and quote it.",
    allHref: "/high-pressure/valves/gas-valves",
    allLabel: "Filter all gas valves",
  },
  rangeTitle: "Youngdo Valve Ranges",
};

export default function YoungdoBrandView() {
  return <BrandView config={config} />;
}
