// High pressure 2-valve manifolds: type page (shared TypePage design). Models table at ./products,
// a page per part number at ./[id]. Metadata in layout.tsx.
import TypePage from "@/src/app/_type/TypePage";
import { hpItems, uniq } from "@/src/app/_type/derive";
import { HP_MANIFOLD_DATA } from "./hooks/hpManifoldData";

const M = "/high-pressure/manifolds/products";
const D = HP_MANIFOLD_DATA.map((m) => ({ ...m, brand: "Panam", series: "2VM", configuration: "2-valve manifold" }));

export default function Page() {
  const items = hpItems(D, {
    by: (r) => r.connectionType,
    name: (k) => (k.startsWith("NPT") ? "NPT female manifolds" : "MP cone & thread manifolds"),
    href: (_, rs) => `${M}?pressure=${rs[0].pressurePsi}`,
    note: (k) => (k.startsWith("NPT") ? "For threaded gauge and transmitter lines." : "For medium pressure coned and threaded tube."),
    side: (rs) => rs[0].connectionType.replace("Female", "female"),
    tags: (rs) => uniq(rs.map((r) => r.connectionSize)),
  });
  return (
    <TypePage config={{
      kicker: "Hydrogen valves", h1: ["High pressure", "2-valve manifolds"],
      lead: `One valve isolates the gauge and the other vents it, so an instrument can be taken off without shutting the line down. ${D.length} Panam models in SS 316, 1,034 and 1,379 bar (15,000 and 20,000 psi).`,
      specs: [["Models", String(D.length)], ["Pressure", "1,034 & 1,379 bar (15,000 & 20,000 psi)"], ["Body", "SS 316"], ["Connections", "NPT · MP cone & thread"], ["Sizes", "1/4\" · 3/8\" · 1/2\""], ["For", "Gauges & pressure transmitters"]],
      models: M, total: D.length, brands: ["Panam"],
      visual: { img: D[0].imageUrl, alt: "Panam high pressure 2-valve manifold" },
      series: { kicker: "Connections", title: "Pick by connection and pressure", lead: "Each one opens the product table filtered to it.", items },
      which: {
        title: "Which manifold for which job",
        rows: [
          { job: "Connect a gauge with NPT threads, up to 1,034 bar (15,000 psi)", pick: "NPT female 2-valve manifold", href: `${M}?pressure=15000` },
          { job: "Work up to 1,379 bar (20,000 psi)", pick: "MP cone & thread 2-valve manifold", href: `${M}?pressure=20000` },
          { job: "Connect a differential pressure transmitter", pick: "3 or 5-valve instrument manifold", href: "/dbb-manifolds/manifolds" },
          { job: "Isolate a process line twice", pick: "High pressure DBB valve", href: "/high-pressure/valves/dbb-valves" },
        ],
      },
      points: { kicker: "How it works", title: "Two valves, one block", items: [
        { icon: "lock", title: "Isolate", text: "Close the block valve to cut the instrument off from the line." },
        { icon: "air", title: "Vent", text: "Open the second valve to release the pressure trapped at the instrument." },
        { icon: "build", title: "Swap or check", text: "Remove, replace or check the gauge, then close the vent and reopen the block." },
      ] },
      faq: { title: "2-valve manifold questions", items: [
        { icon: "hub", q: "What is a 2-valve manifold for?", a: "It connects one pressure gauge or absolute pressure transmitter, with a valve to isolate it and a valve to vent it." },
        { icon: "compare", q: "2, 3 or 5 valves?", a: "Use 2 valves for one gauge or pressure transmitter. Differential pressure transmitters have two pressure lines, so they need a 3 or 5-valve manifold." },
        { icon: "cable", q: "NPT or cone & thread?", a: "Match your line. NPT female models are rated to 1,034 bar (15,000 psi) and MP cone & thread models to 1,379 bar (20,000 psi)." },
        { icon: "verified", q: "Do you supply certificates?", a: "Yes. Ask for the material or test certificate you need when you request a quote." },
      ] },
      guides: [{ label: "Hydrogen valves", href: "/high-pressure/valves" }, { label: "Instrument manifolds (2, 3 & 5-valve)", href: "/dbb-manifolds/manifolds" }],
      cta: { title: "Know the part number?", text: `See all ${D.length} models, or send us the gauge connection and pressure and we’ll pick the manifold.` },
    }} />
  );
}
