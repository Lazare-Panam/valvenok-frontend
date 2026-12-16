// High pressure double block & bleed valves: type page (shared TypePage design). Models table at ./products,
// a page per model at ./products/[id]. Counts, sizes and ratings come from the models data. Metadata in layout.tsx.
import TypePage from "@/src/app/_type/TypePage";
import { hpItems, sizeRange, uniq } from "@/src/app/_type/derive";
import { HP_NEEDLE_VALVE_DATA as D } from "./hooks/hpNeedleValveData";

const M = "/high-pressure/valves/dbb-valves/products";

export default function Page() {
  const items = hpItems(D, {
    by: (r) => `${r.configuration}|${r.pressurePsi}|${r.connectionType}`,
    name: (k) => `${k.split("|")[0]}, ${k.split("|")[2].startsWith("NPT") ? "NPT" : "MP cone & thread"}`,
    href: (k) => `${M}?pattern=${encodeURIComponent(k.split("|")[0])}&pressure=${k.split("|")[1]}`,
    note: (k, rs) => `${k.startsWith("Ball") ? "Two quarter-turn ball valves with a needle bleed between them." : "Needle valves for the blocks and the bleed, for slow, fine closing."} ${sizeRange(rs.map((r) => r.connectionSize))}.`,
    side: (rs) => rs[0].connectionType.replace("Female", "female"),
    tags: (rs) => uniq(rs.map((r) => r.connectionSize)),
  });
  return (
    <TypePage config={{
      kicker: "Hydrogen valves", h1: ["High pressure", "DBB valves"],
      lead: `Double block & bleed valves put two isolation valves and a bleed valve in one body, so you can isolate a line and prove it before work starts. ${D.length} Panam models in SS 316, 1,034 and 1,379 bar (15,000 and 20,000 psi).`,
      specs: [["Models", String(D.length)], ["Pressure", "1,034 & 1,379 bar (15,000 & 20,000 psi)"], ["Body", "SS 316"], ["Connections", "NPT · MP cone & thread"], ["Arrangement", "Ball-needle-ball · needle-needle"], ["Sizes", sizeRange(D.map((r) => r.connectionSize))]],
      models: M, total: D.length, brands: ["Panam"],
      visual: { draw: "dbb", title: "How double block & bleed works" },
      series: { kicker: "Arrangements", title: "Pick by arrangement and connection", lead: "Each row opens the product table filtered to that arrangement and pressure.", items },
      which: {
        title: "Which DBB valve for which job",
        rows: [
          { job: "Isolate quickly with a quarter turn", pick: "Ball-needle-ball", href: `${M}?pattern=Ball-Needle-Ball` },
          { job: "Close slowly, with fine control", pick: "Needle-needle", href: `${M}?pattern=Needle-Needle` },
          { job: "Fit a flanged or lower pressure line", pick: "Panam PDBB flanged and threaded range", href: "/dbb-manifolds/double-block-and-bleed-valves" },
        ],
      },
      points: { kicker: "Choosing", title: "Before you order", items: [
        { icon: "speed", title: "Pressure", text: "1,034 bar (15,000 psi) or 1,379 bar (20,000 psi), depending on the arrangement." },
        { icon: "cable", title: "Connection", text: "NPT female for threaded lines, MP cone & thread female for coned tube." },
        { icon: "shield", title: "Where the bleed goes", text: "Pipe the bleed to a safe place: it carries whatever is trapped between the two blocks." },
      ] },
      faq: { title: "High pressure DBB valve questions", items: [
        { icon: "shield", q: "What is double block and bleed?", a: "Two closed valves hold back the line, and a bleed valve between them vents the gap. If the first valve leaks, the leak goes out through the bleed instead of reaching the work." },
        { icon: "compare", q: "Ball-needle-ball or needle-needle?", a: "Ball-needle-ball is faster to work and leaves a straighter flow path. Needle-needle closes slowly and gives finer control." },
        { icon: "swap", q: "Is this the same as your other DBB valves?", a: "No. These are the high pressure models for cone & thread and NPT lines. Flanged and threaded process DBB valves have their own page." },
        { icon: "verified", q: "Do you supply certificates?", a: "Yes. Ask for the material or test certificate you need when you request a quote." },
      ] },
      guides: [{ label: "Hydrogen valves", href: "/high-pressure/valves" }, { label: "Process DBB valves", href: "/dbb-manifolds/double-block-and-bleed-valves" }, { label: "2-valve manifolds", href: "/high-pressure/manifolds" }],
      cta: { title: "Know the part number?", text: `See all ${D.length} high pressure DBB valves, or send us your duty and we’ll pick the model.` },
    }} />
  );
}
