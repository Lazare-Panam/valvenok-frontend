// Hiflux special valves: type page (shared TypePage design). Models table: ../products?type=Special Valve,
// a page per line at ../products/[id]. Lines and ratings come from hifluxValves.ts.
import TypePage from "@/src/app/_type/TypePage";
import { psiRange } from "@/src/app/_type/derive";
import type { TypeItem } from "@/src/app/_type/types";
import { HIFLUX_VALVES } from "../products/hifluxValves";
import { VALVE_LINKS } from "../products/parts";

const M = "/hydrogen-cryogenic/valves/products?type=Special%20Valve";
const D = HIFLUX_VALVES.filter((v) => v.type === "Special Valve");
const to = (id: string) => VALVE_LINKS[id];
const COPY: Record<string, { name: string; note: string; tags: string[] }> = {
  "spc-ctrl-3k": { name: "Control valve, 3,000 psi", note: "For regulating flow on a low pressure line.", tags: ["Flow control"] },
  "spc-ctrl-75k": { name: "Control valve, 7,500 psi", note: "For regulating flow where 3,000 psi is not enough.", tags: ["Flow control"] },
  "spc-dbb-20k": { name: "Double block and bleed valve", note: "Isolates a line and vents the space between the two blocks.", tags: ["Isolation", "Bleed"] },
  "spc-temp-20k": { name: "High temperature valve", note: "For lines that run hot. Send us the temperature with your enquiry.", tags: ["High temperature"] },
  "spc-bleed-30k": { name: "Bleed valve", note: "Vents and isolates a pressurised line.", tags: ["Venting", "Isolation"] },
  "spc-gauge-30k": { name: "Wellhead gauge valve", note: "Connects a pressure gauge at the wellhead.", tags: ["Pressure gauge", "Wellhead"] },
};

export default function Page() {
  const max = Math.max(...D.map((v) => v.pressurePsi));
  const items: TypeItem[] = [...D].sort((a, b) => a.pressurePsi - b.pressurePsi).map((v) => {
    // "20,000~30,000 psi" lines cover a range; "~20,000 psi" lines are rated up to the figure
    const range = v.pressureLabel.match(/^([\d,]+)~/);
    return {
      key: v.id, name: COPY[v.id]?.name ?? v.name, brand: "Hiflux", note: COPY[v.id]?.note ?? v.description, img: v.image, href: to(v.id),
      figure: range ? psiRange([Number(range[1].replace(/,/g, "")), v.pressurePsi]) : `Up to ${psiRange([v.pressurePsi])}`,
      side: v.connectionType, bar: v.pressurePsi / max, tags: COPY[v.id]?.tags,
    };
  });
  return (
    <TypePage config={{
      kicker: "Hydrogen valves", h1: ["Special", "valves"],
      lead: `High pressure valves for jobs a standard needle or ball valve does not cover: flow control, bleeding, wellhead gauges, hot lines and double isolation. ${D.length} Hiflux product lines, up to 2,068 bar (30,000 psi).`,
      specs: [["Product lines", String(D.length)], ["Pressure", "Up to 2,068 bar (30,000 psi)"], ["Connection", "UNF"], ["Control valves", "3,000 & 7,500 psi"], ["Bleed & gauge valves", "20,000–30,000 psi"], ["Brand", "Hiflux"]],
      models: M, total: D.length, modelsLabel: `View all ${D.length} special valves`, brands: ["Hiflux"],
      visual: { img: D[0].image, alt: "Hiflux high pressure special valve" },
      series: { title: "Pick a special valve by job", lead: "Lowest to highest pressure. Each one opens its own product page.", items },
      which: {
        title: "Which special valve for which job", lead: "If your job is not here, a standard needle, ball or check valve is usually the better place to start.",
        rows: [
          { job: "Regulate flow rather than just open and close", pick: "Control valve, 3,000 or 7,500 psi", href: to("spc-ctrl-75k") },
          { job: "Vent a line before work", pick: "Bleed valve, 20,000 to 30,000 psi", href: to("spc-bleed-30k") },
          { job: "Fit a pressure gauge at a wellhead", pick: "Wellhead gauge valve", href: to("spc-gauge-30k") },
          { job: "Isolate a line twice and bleed between", pick: "Double block and bleed valve, 20,000 psi", href: to("spc-dbb-20k") },
          { job: "Run above normal valve temperatures", pick: "High temperature valve, 20,000 psi", href: to("spc-temp-20k") },
        ],
      },
      points: { kicker: "Enquiry", title: "What to send us", lead: "These valves are quoted to your duty, so the more you tell us the quicker we can confirm the model.", items: [
        { icon: "speed", title: "Pressure", text: "Normal working pressure and the highest pressure the line can reach." },
        { icon: "thermo", title: "Temperature", text: "Lowest and highest fluid temperature." },
        { icon: "water", title: "Fluid", text: "What is in the line, including anything corrosive." },
        { icon: "cable", title: "Connection", text: "Tube size and thread on each side." },
      ] },
      faq: { title: "Special valve questions", items: [
        { icon: "tune", q: "Control valve or regulating needle valve?", a: "A regulating needle valve is set by hand and left. Tell us if the flow has to be adjusted often or by a control system and we will advise which one fits." },
        { icon: "shield", q: "Do you have other double block and bleed valves?", a: "Yes. Panam makes high pressure DBB valves at 15,000 and 20,000 psi, and flanged and threaded DBB valves for process lines." },
        { icon: "cable", q: "What connections do they have?", a: "Hiflux lists these valves with UNF connections. Send us the tube size and we will confirm the thread." },
        { icon: "verified", q: "Can I get certificates?", a: "Ask for the certificate you need when you request a quote. Certification varies by model." },
      ] },
      guides: [{ label: "Hydrogen valves", href: "/high-pressure/valves" }, { label: "High pressure DBB valves", href: "/high-pressure/valves/dbb-valves" }, { label: "Safety valves & rupture discs", href: "/hydrogen-cryogenic/valves/safety-valves" }],
      cta: { title: "Not sure which valve fits?", text: "Send the fluid, pressure, temperature and connection and our UK team will match the valve and quote it." },
    }} />
  );
}
