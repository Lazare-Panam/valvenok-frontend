"use client";

// Control valves type page (new design, matches ball/globe/check). VSI Atlas
// severe service control valves. Detail pages live at ./[id] (vsi-atlas-15/21/32).

import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import WavesOutlinedIcon from "@mui/icons-material/WavesOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import type { TypeConfig } from "../_pv/TypeView";
import ValveTypePage from "../_pv/ValveTypePage";
import RangeTable from "../_pv/RangeTable";

const B = "https://pblol2.blob.core.windows.net";
const VSI_LOGO = `${B}/valvenok-images/brands/vsi.png`;
const IMG15 = `${B}/valvenok-images/products/valves/Atlas-15.png`;
const IMG21 = `${B}/valvenok-images/products/valves/Atlas-21.png`;
const IMG32 = `${B}/valvenok-images/compressed-images/vsi-32.webp`;
const H = "/valves/industrial-valves/control-valves";

const CONFIG: TypeConfig = {
  kicker: "Process valves",
  h1: ["VSI Atlas", "Control Valves"],
  lead: "VSI Atlas severe service control valves for high pressure drop, where noise and erosion wear out standard trims. Three bodies — Atlas 15, 21 and 32 — covering 2\", 3\" and 4\" NPS, with up to 300 Cv, 700:1 control range at ±3% accuracy and 2+ year maintenance cycles.",
  heroImg: IMG21,
  heroAlt: "VSI Atlas severe service control valve",
  tags: ["#severe-service", "#control-valves", "#Atlas", "#high-pressure-drop", "#low-noise"],
  stats: [
    { value: "3 models", label: "Atlas 15, 21 and 32" },
    { value: "Cv up to 300", label: "Atlas 32, 4\" body" },
    { value: "700:1", label: "Control range at ±3% accuracy" },
    { value: "< 60 dB", label: "Choked flow noise" },
  ],
  intro: {
    h2: "Precise control where the drop is severe",
    text: (
      <>
        A control valve positions itself from a control signal to hold a flow, pressure or level. In <strong>severe service</strong>{" "}— high pressure drop, flashing, cavitation or erosive media — a standard trim is quickly cut away and gets loud. The VSI Atlas series is engineered for exactly these conditions: a proprietary trim takes the pressure down in controlled stages, so it stays quiet (choked flow under 60&nbsp;dB) and holds its accuracy over a <strong>700:1 control range at ±3%</strong>. The range runs from the <strong>Atlas 15</strong>{" "}(2&quot;, up to 70&nbsp;Cv) through the <strong>Atlas 21</strong>{" "}(3&quot;, up to 130&nbsp;Cv) to the <strong>Atlas 32</strong>{" "}(4&quot;, up to 300&nbsp;Cv), all rated to 6,000&nbsp;psi differential (ANSI Class 2500; up to 10,000&nbsp;psi with reduced trim) and 2+ year maintenance cycles. Bodies come in carbon steel, stainless steel, Duplex, Alloy&nbsp;20 or Hastelloy, with Stellite, tungsten carbide or ceramic trim and RF/RTJ flanged or butt-weld ends, for service from 0&nbsp;°F to 450&nbsp;°F and built to NACE&nbsp;MR0175, API&nbsp;6D, API&nbsp;6A and ASME&nbsp;B16.34.
      </>
    ),
  },
  series: {
    title: "Atlas control valve range",
    lead: "Each card opens the product page with full specs and a quote.",
    items: [
      { key: "a15", title: "Atlas 15 Severe Service Control Valve", sub: "VSI · 2\" NPS", text: "Highest flow capacity in a 2\" severe service control valve: up to 70 Cv, 80:1 rangeability and 2+ year maintenance cycles for high-pressure precision control.", tags: ["2\" NPS", "Cv up to 70", "Up to 80:1", "< 60 dB"], img: IMG15, href: `${H}/vsi-atlas-15`, brand: "VSI", brandLogo: VSI_LOGO, badge: "2\" NPS" },
      { key: "a21", title: "Atlas 21 Severe Service Control Valve", sub: "VSI · 3\" NPS", text: "Engineered for pump testing, storage blowdown and severe service in a 3\" body: up to 130 Cv with ultra-low noise and 700:1 control range at ±3% accuracy.", tags: ["3\" NPS", "Cv up to 130", "Up to 58:1", "< 60 dB"], img: IMG21, href: `${H}/vsi-atlas-21`, brand: "VSI", brandLogo: VSI_LOGO, badge: "3\" NPS" },
      { key: "a32", title: "Atlas 32 Severe Service Control Valve", sub: "VSI · 4\" NPS", text: "Maximum capacity in the Atlas range: a 4\" body with up to 300 Cv for the most demanding high-flow severe service applications.", tags: ["4\" NPS", "Cv up to 300", "Up to 58:1", "< 60 dB"], img: IMG32, href: `${H}/vsi-atlas-32`, brand: "VSI", brandLogo: VSI_LOGO, badge: "4\" NPS" },
    ],
  },
  table: {
    title: "Atlas control valves compared",
    head: ["Model", "Brand", "Size", "Cv", "Differential pressure", "Rangeability"],
    rows: [
      [{ text: "Atlas 15", href: `${H}/vsi-atlas-15` }, "VSI", "2\" NPS", "Up to 70", "0–6,000 psi", "Up to 80:1"],
      [{ text: "Atlas 21", href: `${H}/vsi-atlas-21` }, "VSI", "3\" NPS", "Up to 130", "0–6,000 psi", "Up to 58:1"],
      [{ text: "Atlas 32", href: `${H}/vsi-atlas-32` }, "VSI", "4\" NPS", "Up to 300", "0–6,000 psi", "Up to 58:1"],
    ],
  },
  which: {
    title: "Which Atlas for which job",
    rows: [
      { need: "High pressure drop in a 2\" line, precise control", pick: "Atlas 15, up to 70 Cv, 80:1 rangeability", href: `${H}/vsi-atlas-15` },
      { need: "Pump testing or storage blowdown on a 3\" line", pick: "Atlas 21, up to 130 Cv, 700:1 control range", href: `${H}/vsi-atlas-21` },
      { need: "High-flow severe service on a 4\" line", pick: "Atlas 32, up to 300 Cv, maximum capacity", href: `${H}/vsi-atlas-32` },
    ],
  },
  notes: {
    title: "What to send with your enquiry",
    items: [
      { heading: "Size and ends", text: "Line size (NPS or DN) and the end connections. Atlas bodies cover 2\", 3\" and 4\" NPS." },
      { heading: "Pressure and differential", text: "Inlet pressure and the differential (ΔP) across the valve, which drives the trim and the noise. Atlas valves are rated to 6,000 psi DP (ANSI Class 2500)." },
      { heading: "Flow and media", text: "Required Cv or flow range, and the media including any flashing, cavitation, solids or erosive duty." },
      { heading: "Control signal and actuation", text: "The control signal (e.g. 4–20 mA) and the actuator and positioner, with the air supply and fail position." },
    ],
  },
  brands: {
    title: "The brand behind the range",
    items: [
      { name: "VSI – Valve Systems International", logo: VSI_LOGO, text: "Severe service control valves — the Atlas series", href: H },
    ],
  },
  faq: {
    title: "Control valve questions",
    items: [
      { icon: SpeedOutlinedIcon, q: "When do I need a control valve rather than a manual valve?", a: "When the valve has to position itself from a control signal to hold a flow, pressure or level, rather than just open or close. For high pressure drop, where noise and erosion wear out standard trims, use a severe service design such as the VSI Atlas series." },
      { icon: TuneOutlinedIcon, q: "What does rangeability mean?", a: "Rangeability is the ratio between the largest and smallest flow the valve can control accurately. The Atlas range reaches up to 80:1 on the Atlas 15 and a 700:1 control range at ±3% accuracy, so one valve covers both low turndown and full flow." },
      { icon: WavesOutlinedIcon, q: "How does the Atlas keep noise and erosion low?", a: "A proprietary trim takes the pressure down in controlled stages instead of one large drop, which avoids cavitation and keeps choked flow noise under 60 dB. That also protects the trim, giving 2+ year maintenance cycles." },
      { icon: BuildOutlinedIcon, q: "Which Atlas size do I choose?", a: "By body size and required capacity: Atlas 15 for 2\" lines (up to 70 Cv), Atlas 21 for 3\" (up to 130 Cv) and Atlas 32 for 4\" (up to 300 Cv). Send us the flow, pressure and differential and we'll size it." },
      { icon: VerifiedOutlinedIcon, q: "What certification do they carry?", a: "Selected models are built to severe service standards with SS316 (CF8M) bodies and API 607 fire-safe options. Certification varies by model, so check the product page or ask us for the certificate." },
    ],
  },
  guides: [
    { label: "Valvenok × VSI — Atlas SSCV partnership", href: "/news/valvenok-vsi-atlas-sscv-partnership" },
    { label: "Butterfly vs ball vs gate valve", href: "/news/butterfly-valve-vs-ball-valve-vs-gate-valve" },
    { label: "All process valves", href: "/valves/industrial-valves" },
  ],
  cta: {
    title: "Need help choosing a control valve?",
    text: "Send us the flow, inlet pressure, differential, media and control signal, and we'll size an Atlas control valve and quote it, with the actuator and positioner if you need them.",
  },
};

export default function ControlValvesView() {
  return (
    <ValveTypePage c={CONFIG} models="/valves/industrial-valves/control-valves/products" total={CONFIG.table!.rows.length} modelsLabel={`Compare all ${CONFIG.table!.rows.length} models`}
      specs={[["Models", "Atlas 15 · 21 · 32"], ["Highest Cv", "Up to 300"], ["Sizes", "2\"–4\" NPS"], ["Max ΔP", "6,000 psi · CL2500"], ["Rangeability", "Up to 80:1"], ["Operation", "Actuated / control signal"]]} />
  );
}

/** The table page at ./products: same rows, one source */
export function ControlValvesTable() {
  return <RangeTable table={CONFIG.table!} title="VSI Atlas control valve range" back={{ href: H, label: "Control valves overview" }} />;
}
