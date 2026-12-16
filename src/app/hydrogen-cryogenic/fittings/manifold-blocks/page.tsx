// Hiflux manifold blocks: type page (shared TypePage design). Models table: ../products?type=Manifold Block,
// a page per line at ../products/[id]. Lines and ratings come from hifluxFittingsData.ts.
import TypePage from "@/src/app/_type/TypePage";
import type { TypeItem } from "@/src/app/_type/types";
import { FIT_CFG, FIT_ROWS } from "../parts";

const M = `${FIT_CFG.base}?type=Manifold%20Block`;
const D = FIT_ROWS.filter((r) => r.type === "Manifold Block");
const to = (id: string) => `${FIT_CFG.base}/${id}`;
const COPY: Record<string, { name: string; note: string; side: string }> = {
  "mfb-pt-15k": { name: "PT female block", note: "PT is the JIS taper pipe thread, the same 55° taper as BSPT / Rc.", side: "PT female" },
  "mfb-npt-15k": { name: "NPT female block", note: "For lines with NPT pipe threads.", side: "NPT female" },
  "mfb-low-15k": { name: "Low pressure block", note: "Cone & thread ports for coned high pressure tube.", side: "Cone & thread (UNF)" },
  "mfb-med-20k": { name: "Medium pressure block", note: "Cone & thread ports for medium pressure tube.", side: "Cone & thread (UNF)" },
  "mfb-high-60k": { name: "High pressure block", note: "Cone & thread ports for the highest pressure in the range.", side: "Cone & thread (UNF)" },
};

export default function Page() {
  const max = Math.max(...D.map((r) => r.pressurePsi));
  const items: TypeItem[] = [...D].sort((a, b) => a.pressurePsi - b.pressurePsi).map((r) => ({
    key: r.id, name: COPY[r.id]?.name ?? r.name, brand: "Hiflux", note: COPY[r.id]?.note ?? r.description, img: r.image, href: to(r.id),
    figure: r.pressureLabel, side: COPY[r.id]?.side, bar: r.pressurePsi / max, tags: ["Multi-port"],
  }));
  return (
    <TypePage config={{
      kicker: "Hydrogen fittings", h1: ["High pressure", "manifold blocks"],
      lead: `One solid block with several ports, used to split one supply to several outlets with fewer joints than a row of tees. ${D.length} Hiflux product lines from 1,034 to 4,137 bar (15,000 to 60,000 psi).`,
      specs: [["Product lines", String(D.length)], ["Pressure", "1,034–4,137 bar (15,000–60,000 psi)"], ["Ports", "Multi-port"], ["Connections", "Cone & thread (UNF) · NPT · PT"], ["PT thread", "Same as BSPT / Rc"], ["Brand", "Hiflux"]],
      models: M, total: D.length, modelsLabel: `View all ${D.length} manifold blocks`, brands: ["Hiflux"],
      visual: { img: D[0].image, alt: "Hiflux high pressure multi-port manifold block" },
      series: { title: "Pick a block by pressure and port", lead: "Lowest to highest pressure. Each one opens its own product page.", items },
      which: {
        title: "Which block for which job",
        rows: [
          { job: "Connect NPT pipe threads", pick: "NPT female block, 1,034 bar (15,000 psi)", href: to("mfb-npt-15k") },
          { job: "Connect BSPT / Rc pipe threads", pick: "PT female block, 1,034 bar (15,000 psi)", href: to("mfb-pt-15k") },
          { job: "Split a medium pressure cone & thread line", pick: "Medium pressure block, 1,379 bar (20,000 psi)", href: to("mfb-med-20k") },
          { job: "Split a line up to 4,137 bar (60,000 psi)", pick: "High pressure block", href: to("mfb-high-60k") },
          { job: "Branch a line once", pick: "Tee or cross", href: "/high-pressure/fittings/products?type=Tee" },
        ],
      },
      points: { kicker: "Enquiry", title: "What to send us", items: [
        { icon: "hub", title: "Number of outlets", text: "How many lines leave the block, and where you want the supply." },
        { icon: "cable", title: "Port size and thread", text: "The tube or pipe size and thread on each port." },
        { icon: "speed", title: "Pressure", text: "Normal working pressure and the highest pressure the line can reach." },
      ] },
      faq: { title: "Manifold block questions", items: [
        { icon: "help", q: "Manifold block or 2-valve manifold?", a: "A manifold block only splits the flow: it has ports and no valves. A 2-valve manifold has an isolating valve and a vent valve for a pressure gauge." },
        { icon: "cable", q: "Is PT the same as BSPT?", a: "PT is the Japanese (JIS) taper pipe thread. It has the same 55° taper form as BSPT, also written Rc." },
        { icon: "shield", q: "Are they CE or UKCA marked?", a: "Small-bore piping parts (DN 25 and under) normally fall under sound engineering practice and are not marked. It depends on your fluid, pressure and system, so confirm it with your design engineer." },
        { icon: "verified", q: "Can I get certificates?", a: "Certificates are available on request and vary by product. Ask for the one you need with your quote." },
      ] },
      guides: [{ label: "Hydrogen fittings", href: "/hydrogen-cryogenic/fittings" }, { label: "High pressure fittings", href: "/high-pressure/fittings" }, { label: "2-valve manifolds", href: "/high-pressure/manifolds" }],
      cta: { title: "Need a block for your layout?", text: "Send the number of ports, sizes, threads and pressure and our UK team will match the block and quote it." },
    }} />
  );
}
