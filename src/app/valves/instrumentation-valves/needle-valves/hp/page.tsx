// Type page (shared TypePage design through KitTypePage). Models table at ./products,
// a page per part number at ./[id]. Metadata in layout.tsx.
import KitTypePage, { type KitCopy } from "@/src/app/valves/instrumentation-valves/_kit/KitTypePage";
import { HP_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/needle";
import { NEEDLE_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/needle";

const PAT: Record<string, string> = {
  Straight: "Inlet and outlet in line.",
  Angular: "Turns the line 90° at the valve.",
  "3-Way 2 Inlets": "Picks between two supplies.",
  "3-Way 2 Outlets": "Feeds either of two lines.",
  "2-Way Manifold": "Two valves in one body, which saves fittings.",
};

const COPY: KitCopy = {
  kicker: "Instrumentation needle valves", h1: ["HP series", "needle valves"],
  lead: "Forged needle valves for the higher pressure end of the instrument range: hydraulic test rigs, gas panels and injection lines. 316 stainless steel, 689 or 1,379 bar (10,000 or 20,000 psi).",
  specs: [["Pressure", "689 & 1,379 bar (10,000 & 20,000 psi)"], ["Body", "Forged 316 stainless steel"], ["Patterns", "Straight · angle · 3-way · 2-way manifold"], ["Threads", "NPT · BSPT · BSPP · metric"], ["Sizes", "1/4\" to 1\""]],
  visual: { draw: "needle", title: "How a needle valve works" },
  seriesKicker: "Patterns", seriesTitle: "Pick an HP valve by pattern", seriesLead: "Each one opens the product table filtered to it.",
  by: ["pattern"], tags: "thread",
  name: ([p]) => ({ Angular: "Angle", "3-Way 2 Inlets": "3-way, two inlets", "3-Way 2 Outlets": "3-way, two outlets", "2-Way Manifold": "2-way manifold" })[p] ?? p,
  note: ([p]) => PAT[p] ?? "",
  which: { title: "Which HP valve for which job", rows: [{"job": "Isolate one line", "pick": "Straight pattern", "to": {"pattern": "Straight"}}, {"job": "Choose between two supplies", "pick": "3-way, two inlets", "to": {"pattern": "3-Way 2 Inlets"}}, {"job": "Feed either of two lines", "pick": "3-way, two outlets", "to": {"pattern": "3-Way 2 Outlets"}}, {"job": "Work up to 1,379 bar (20,000 psi)", "pick": "20,000 psi models", "to": {"pressure": "1,379 bar (20,000 psi)"}}, {"job": "Connect coned and threaded tube", "pick": "High pressure needle valves", "to": "/high-pressure/valves/needle-valves"}] },
  guides: [{"label": "All needle valve series", "href": "/valves/instrumentation-valves/needle-valves"}, {"label": "Instrumentation ball valves", "href": "/valves/instrumentation-valves/ball-valves"}, {"label": "Instrument manifolds", "href": "/dbb-manifolds/manifolds"}],
  cta: { title: "Know the part number?", text: "Search every HP valve by pattern, pressure, ends and size, or send us the line details and we’ll pick the model." },
};

export default function Page() {
  return <KitTypePage config={HP_LIST} models={NEEDLE_MODELS.HP} base="/valves/instrumentation-valves/needle-valves/hp" copy={COPY} />;
}
