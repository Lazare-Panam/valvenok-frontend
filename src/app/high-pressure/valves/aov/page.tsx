// Air operated valves: type page (shared TypePage design). Models table at ./products,
// a page per model at ./products/[id]. Counts, sizes and ratings come from the models data. Metadata in layout.tsx.
import TypePage from "@/src/app/_type/TypePage";
import { hpItems, sizeRange, uniq } from "@/src/app/_type/derive";
import { HP_NEEDLE_VALVE_DATA as D } from "./hooks/hpNeedleValveData";

const M = "/high-pressure/valves/aov/products";

export default function Page() {
  const items = hpItems(D, {
    by: (r) => `${r.series}|${r.pressurePsi}`,
    name: (k) => `${k.startsWith("Normal Closed") ? "Normally closed" : "Normally open"}, ${Number(k.split("|")[1]).toLocaleString("en-GB")} psi`,
    href: (k) => `${M}?series=${encodeURIComponent(k.split("|")[0])}&pressure=${k.split("|")[1]}`,
    note: (k, rs) => `${k.startsWith("Normal Closed") ? "Shut until air is applied." : "Open until air is applied."} For ${sizeRange(rs.map((r) => r.connectionSize))} tube.`,
    side: () => "Cone & thread",
    tags: (rs) => uniq(rs.map((r) => r.configuration)),
  });
  return (
    <TypePage config={{
      kicker: "Hydrogen valves", h1: ["Air operated", "valves"],
      lead: `High pressure valves opened and closed by compressed air instead of a handle, so they can be worked from a panel or a control system. ${D.length} Hiflux models in STS 316, 690 to 4,137 bar (10,000 to 60,000 psi), normally open or normally closed.`,
      specs: [["Models", String(D.length)], ["Pressure", "690–4,137 bar (10,000–60,000 psi)"], ["Body", "STS 316"], ["Connections", "Cone & thread"], ["Action", "Normally open · normally closed"], ["Patterns", "Straight · angle · 3-way"]],
      models: M, total: D.length, brands: ["Hiflux"],
      visual: { draw: "aov", title: "How a normally closed air valve works" },
      series: { kicker: "Action and pressure", title: "Pick by action, then pressure", lead: "Choose what the valve should do when the air supply fails. Each row opens the product table filtered to it.", items },
      which: {
        title: "Normally open or normally closed?", lead: "The spring decides where the valve goes when the air is lost, so start from what is safe for your system.",
        rows: [
          { job: "Shut the line if the air supply fails", pick: "Normally closed valve", href: `${M}?series=Normal%20Closed` },
          { job: "Keep flow or vent if the air supply fails", pick: "Normally open valve", href: `${M}?series=Normal%20Open` },
          { job: "Turn the line 90° at the valve", pick: "Angle pattern", href: `${M}?pattern=Angle` },
          { job: "Join or split three lines at one valve", pick: "3-way pattern, 1-on or 2-on pressure", href: `${M}?pattern=${encodeURIComponent("3-Way (2-on)")}` },
        ],
      },
      points: { kicker: "Choosing", title: "Before you order", items: [
        { icon: "shield", title: "Fail position", text: "Normally closed shuts and normally open opens when the air is removed." },
        { icon: "speed", title: "Line pressure", text: "Pick the class at or above your highest working pressure, including test pressure." },
        { icon: "air", title: "Air supply", text: "Tell us the air pressure you have at the valve and we will confirm the model against it." },
        { icon: "ruler", title: "Tube size", text: "1/8\" to 9/16\" cone & thread, depending on the pressure class." },
      ] },
      faq: { title: "Air operated valve questions", items: [
        { icon: "air", q: "What does an air operated valve do?", a: "Compressed air pushes a piston that moves the valve stem, so the valve opens or closes without anyone at the handle. A spring moves it back when the air is released." },
        { icon: "shield", q: "Which action do I need?", a: "Decide what should happen if the air fails. If the line must shut, use normally closed. If it must stay open or vent, use normally open." },
        { icon: "hub", q: "What do 1-on and 2-on mean on the 3-way valves?", a: "They say how many of the three connections are on pressure: one or two. Send us a sketch of the line and we will confirm the pattern." },
        { icon: "verified", q: "Do you supply certificates?", a: "Yes. Ask for the material or test certificate you need when you request a quote." },
      ] },
      guides: [{ label: "Hydrogen valves", href: "/high-pressure/valves" }, { label: "High pressure needle valves", href: "/high-pressure/valves/needle-valves" }, { label: "High pressure tubing", href: "/high-pressure/tubing" }],
      cta: { title: "Know the part number?", text: `Search all ${D.length} air operated valves by action, size and pattern, or send us your duty and we’ll pick the model.` },
    }} />
  );
}
