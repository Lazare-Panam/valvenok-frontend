"use client";

// Youngdo hydrogen cylinder valves: type page (shared TypePage design). Models table at ./products. Every fact comes from
// hydrogenData.ts (the Youngdo catalogue rows); approvals are shown as listed by Youngdo.
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import CableOutlinedIcon from "@mui/icons-material/CableOutlined";
import TypePage from "@/src/app/_type/TypePage";
import type { TypeCfg } from "@/src/app/_type/types";

const IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic";
const L = "/hydrogen-cryogenic/hydrogen/products";

export default function HydrogenSection({ total }: { total: number }) {
  const config: TypeCfg = {
    kicker: "Gas & cryogenic",
    h1: ["Hydrogen", "cylinder valves"],
    lead: `${total} Youngdo hydrogen cylinder valves, from 30 bar (3 MPa) to 700 bar (70 MPa): cylinder valves with thermal relief, a quick-connect valve and an explosion-proof valve. Every model has its own page; listed approvals vary by model.`,
    specs: [["Models", String(total)], ["Working pressure", "Up to 700 bar (70 MPa)"], ["Series", "HC · HE · HK · HS · EP · DRV · YHT · YEX"], ["Relief", "Fuse metal · Glass bulb"], ["Main inlet", "1 1/2\"-12UNF"], ["Approvals listed", "By model"]],
    models: L, total, brands: ["Youngdo"],
    visual: { img: `${IMG}/HE-700.png`, alt: "Youngdo HE-700 hydrogen cylinder valve" },
    series: {
      kicker: "Series", title: "Pick a valve by pressure", lead: "Each one opens its product page with threads, relief temperatures, standards and listed approvals. The bar shows the highest working pressure.",
      items: [
        { key: "HC-700", name: "HC-700", brand: "Youngdo", note: "Fuse metal and glass bulb relief.", figure: "700 / 350 bar", bar: 1.000, href: `${L}/hc-700`, img: `${IMG}/HE-700.png`, tags: ["KGS", "R134", "CSEL", "KHK"] },
        { key: "HE-700", name: "HE-700", brand: "Youngdo", note: "Two outlet threads.", figure: "700 / 350 bar", bar: 1.000, href: `${L}/he-700`, img: `${IMG}/HE-700.png`, tags: ["KGS", "EC79", "R134", "CSEL"] },
        { key: "HK-700", name: "HK-700", brand: "Youngdo", note: "1 1/2\"-12UNF inlet.", figure: "700 / 350 bar", bar: 1.000, href: `${L}/hk-700`, img: `${IMG}/HK-700.png`, tags: ["KGS", "EC79"] },
        { key: "HS-700 & HSL-700", name: "HS-700 & HSL-700", brand: "Youngdo", note: "9/16\"-18UNF outlet.", figure: "700 / 350 bar", bar: 1.000, href: `${L}/hs-700`, img: `${IMG}/HS-700.png`, tags: ["EC79", "CSEL"] },
        { key: "EP series", name: "EP series", brand: "Youngdo", note: "EP-70PA, EP-70PQ and EP-700PB.", figure: "700 / 350 bar", bar: 1.000, href: `${L}/ep-70pq`, img: `${IMG}/EP-70PQ.png`, tags: ["KGS", "EC79", "R134"] },
        { key: "DRV-350", name: "DRV-350", brand: "Youngdo", note: "Quick-on-type outlet, M18x1.5P inlet.", figure: "350 bar", bar: 0.500, href: `${L}/drv-350`, img: `${IMG}/DRV-350.png`, tags: ["KGS"] },
        { key: "YHT series", name: "YHT series", brand: "Youngdo", note: "Glass bulb relief, KS B 6214 / KGS AA311.", figure: "450 bar", bar: 0.643, href: `${L}/yht-3516l`, img: `${IMG}/YHT-3516L.png`, tags: ["KGS"] },
        { key: "YEX-1100", name: "YEX-1100", brand: "Youngdo", note: "Explosion-proof, IEC 60079-0, 1, 18.", figure: "30 bar", bar: 0.043, href: `${L}/yex-1100`, img: `${IMG}/YEX-1100.png`, tags: ["IECEx"] },
      ],
    },
    about: {
      title: "Cylinder valves for hydrogen storage and distribution",
      paras: [
        "Youngdo hydrogen cylinder valves sit on the cylinder and control filling and discharge. The HC, HE, HK, HS, HSL and EP models are listed at 70.0 MPa / 35.0 MPa (700 / 350 bar), with a 1 1/2\"-12UNF inlet on all but the EP-700PB.",
        "Thermal relief is built in: a fuse metal and a glass bulb vent the gas at 110 °C ±5 °C on the HC, HE, HK, HS, HSL, EP and DRV models. The YHT models use a glass bulb only (105 °C ±5 °C) and the YEX-1100 has neither.",
        "The DRV-350 has a quick-on-type outlet at 350 bar (35 MPa). The YHT valves work at 450 bar (45 MPa) to KS B 6214 / KGS AA311, and the YEX-1100 is an explosion-proof valve to IEC 60079, listed with IECEx. Approvals such as KGS, EC79, R134, CSEL and KHK are listed by Youngdo model by model; UK conformity marking is confirmed on request.",
      ],
    },
    which: {
      title: "Which hydrogen valve for which job",
      lead: "Start from the pressure and the connection you need, then check the approvals listed for the model.",
      rows: [
        { job: "700 or 350 bar cylinder, 1 1/2\"-12UNF inlet", pick: "HC-700, HE-700, HK-700, HS-700, HSL-700, EP-70PA or EP-70PQ", href: L },
        { job: "EC79 / R134 listed for the application", pick: "HE-700 or the EP series (EC79 and R134 both listed)", href: `${L}/he-700` },
        { job: "9/16\"-18UNF inlet, 3/4\"-20UNEF outlet", pick: "EP-700PB", href: `${L}/ep-700pb` },
        { job: "Quick connection at 350 bar", pick: "DRV-350 (quick-on-type outlet)", href: `${L}/drv-350` },
        { job: "450 bar to KS B 6214 / KGS AA311", pick: "YHT-1514L, YHT-3516L or YHT-3516AL", href: `${L}/yht-3516l` },
        { job: "Hazardous-area installation", pick: "YEX-1100 (IECEx listed; UKEX / ATEX marking to confirm on request)", href: `${L}/yex-1100` },
      ],
    },
    faq: {
      title: "Hydrogen cylinder valve questions",
      items: [
        { icon: LocalFireDepartmentOutlinedIcon, q: "What do the fuse metal and glass bulb do?", a: "They are thermally activated pressure relief devices: if the valve is exposed to excessive heat they vent the gas. Youngdo lists 110 °C ±5 °C for both on the HC, HE, HK, HS, HSL, EP and DRV models, and 105 °C ±5 °C for the glass bulb on the YHT models." },
        { icon: SpeedOutlinedIcon, q: "What does 70.0 MPa / 35.0 MPa mean?", a: "It is the working pressure Youngdo lists for the HC, HE, HK, HS, HSL and EP models: 700 bar (70 MPa) and 350 bar (35 MPa). Tell us the cylinder pressure and we will confirm the model." },
        { icon: CableOutlinedIcon, q: "Which threads are available?", a: "Inlets are 1 1/2\"-12UNF on most models, with 9/16\"-18UNF, M18x1.5P, M35x2.0P and PT1/4 on others. Outlets include 9/16\"-18UNF, M12x1.5P, 3/4\"-20UNEF, 7/16\"-20 UNF, 9/16\"-20 UN and a quick-on-type outlet. Each model page lists its threads." },
        { icon: VerifiedOutlinedIcon, q: "Which approvals do the valves carry?", a: "Youngdo lists KGS, EC79, R134, CSEL, KHK or IECEx depending on the model; each model page shows its list. UK conformity marking and certificates are confirmed on request with your quote." },
      ],
    },
    guides: [
      { label: "All 13 models in one table", href: L },
      { label: "Leak-tight threads for hydrogen fittings", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
    ],
    cta: { title: "Need a hydrogen cylinder valve?", text: "Send the cylinder pressure, inlet thread, outlet connection and the approvals you need, and we’ll match the Youngdo model and quote it." },
  };
  return <TypePage config={config} />;
}
