// High pressure check valves: type page (shared TypePage design). Models table at ./products,
// a page per model at ./products/[id]. Counts, sizes and ratings come from the models data. Metadata in layout.tsx.
import TypePage from "@/src/app/_type/TypePage";
import { hpItems, sizeRange, uniq } from "@/src/app/_type/derive";
import { HP_NEEDLE_VALVE_DATA as D } from "./hooks/hpNeedleValveData";

const M = "/high-pressure/valves/check-valves/products";
const CLASS: Record<string, string> = { "10000": "10,000 psi class", "15000": "15,000 psi class", "20000": "20,000 psi class", "30000": "30,000 psi class", "60000": "60,000 psi class", "100000": "100,000 psi class" };

export default function Page() {
  const items = hpItems(D, {
    by: (r) => String(r.pressurePsi),
    name: (k) => CLASS[k],
    href: (k) => `${M}?pressure=${k}`,
    note: (_, rs) => `For ${sizeRange(rs.map((r) => r.connectionSize))} tube, ${uniq(rs.map((r) => r.configuration.replace(" Seal", "").replace("Ball", "ball").replace("O-Ring", "O-ring"))).join(" or ")} seal.`,
    side: () => "Cone & thread",
    tags: (rs) => uniq(rs.map((r) => r.configuration)),
  });
  return (
    <TypePage config={{
      kicker: "Hydrogen valves", h1: ["High pressure", "check valves"],
      lead: `A check valve lets flow pass one way and closes by itself when it tries to come back. ${D.length} Hiflux models in STS 316, from 690 to 6,895 bar (10,000 to 100,000 psi), with a ball or O-ring seal and cone & thread ends.`,
      specs: [["Models", String(D.length)], ["Pressure", "690–6,895 bar (10,000–100,000 psi)"], ["Body", "STS 316"], ["Connections", "Cone & thread"], ["Seals", "Ball · O-ring"], ["Sizes", sizeRange(D.map((r) => r.connectionSize))]],
      models: M, total: D.length, brands: ["Hiflux"],
      visual: { draw: "check", title: "How a check valve works" },
      series: { kicker: "Pressure classes", title: "Pick a check valve by pressure", lead: "Lowest to highest. Each one opens the product table filtered to that pressure.", items },
      which: {
        title: "Ball seal or O-ring seal?", lead: "Both stop reverse flow. The seal decides how tight it shuts and how hot it can run.",
        rows: [
          { job: "Seal metal to metal, with no soft seal in the flow", pick: "Ball seal check valve", href: `${M}?pattern=Ball%20Seal` },
          { job: "Shut off tightly at low back pressure", pick: "O-ring seal check valve", href: `${M}?pattern=O-Ring%20Seal` },
          { job: "Protect a pump or intensifier above 4,137 bar (60,000 psi)", pick: "100,000 psi class check valve", href: `${M}?pressure=100000` },
          { job: "Match a medium pressure cone & thread line", pick: "20,000 psi class check valve", href: `${M}?pressure=20000` },
        ],
      },
      points: { kicker: "Choosing", title: "Before you order", items: [
        { icon: "speed", title: "Pressure", text: "Match the class to the highest pressure the line will see, including test pressure." },
        { icon: "ruler", title: "Tube size", text: "The part number ends with the tube size, so order by the tube the valve connects to." },
        { icon: "swap", title: "Flow direction", text: "A check valve works one way round, so confirm the inlet and outlet before you fit it." },
        { icon: "lock", title: "Not a shut-off valve", text: "A check valve only stops reverse flow. Add a needle or ball valve where you need to isolate the line." },
      ] },
      faq: { title: "Check valve questions", items: [
        { icon: "compare", q: "Ball seal or O-ring seal?", a: "A ball seal closes metal to metal, so there is no elastomer in the flow. An O-ring seal uses a soft seal for tight shut-off at low back pressure. Tell us the fluid and temperature and we will confirm which one suits." },
        { icon: "speed", q: "What pressures are available?", a: "Six classes: 690, 1,034, 1,379, 2,068, 4,137 and 6,895 bar (10,000, 15,000, 20,000, 30,000, 60,000 and 100,000 psi). Not every tube size comes in every class; the models table shows what is listed." },
        { icon: "cable", q: "What connections do they have?", a: "Cone & thread, for coned and threaded high pressure tube from 1/8\" to 1\"." },
        { icon: "verified", q: "Do you supply certificates?", a: "Yes. Ask for the material or test certificate you need when you request a quote." },
      ] },
      guides: [{ label: "Hydrogen valves", href: "/high-pressure/valves" }, { label: "High pressure needle valves", href: "/high-pressure/valves/needle-valves" }, { label: "High pressure fittings", href: "/high-pressure/fittings" }],
      cta: { title: "Know the part number?", text: `Search all ${D.length} check valves by size, pressure and seal, or send us your duty and we’ll pick the model.` },
    }} />
  );
}
