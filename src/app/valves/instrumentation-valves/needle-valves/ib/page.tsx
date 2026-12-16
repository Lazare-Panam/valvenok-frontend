// Type page (shared TypePage design through KitTypePage). Models table at ./products,
// a page per part number at ./[id]. Metadata in layout.tsx.
import KitTypePage, { type KitCopy } from "@/src/app/valves/instrumentation-valves/_kit/KitTypePage";
import { IB_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/needle";
import { NEEDLE_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/needle";

const END: Record<string, string> = {
  "Tube OD × tube OD": "Tube fittings at both ends, so no thread sealant is needed.",
  "Female × female": "Screws onto male threads on both sides.",
  "Male × female": "Screws into a port and takes a male thread on the other side.",
  "Male × male": "Screws into female ports on both sides.",
  "Male × tube OD": "Screws into a port and takes tube on the other side.",
};

const COPY: KitCopy = {
  kicker: "Instrumentation needle valves", h1: ["IB series", "needle valves"],
  lead: "Compact needle valves with a one-piece (integral) bonnet, for isolating gauges and setting small flows. 316 stainless steel, 414 bar (6,000 psi), straight or angle body.",
  specs: [["Pressure", "414 bar (6,000 psi)"], ["Body", "316 stainless steel"], ["Patterns", "Straight · angle"], ["Threads", "NPT · BSPT · BSPP · metric"], ["Sizes", "1/8\" to 3/4\" · 3 to 18 mm"]],
  visual: { draw: "needle", title: "How a needle valve works" },
  seriesKicker: "Ends", seriesTitle: "Pick an IB valve by its ends", seriesLead: "Each one opens the product table filtered to it.",
  by: ["end"], tags: "pattern",
  name: ([e]) => e,
  note: ([e]) => END[e] ?? "",
  which: { title: "Which IB valve for which job", rows: [{"job": "Fit into a tube run", "pick": "Tube OD × tube OD", "to": {"end": "Tube OD × tube OD"}}, {"job": "Screw into a port and connect tube", "pick": "Male × tube OD", "to": {"end": "Male × tube OD"}}, {"job": "Turn the line 90°", "pick": "Angle body", "to": {"pattern": "Angular"}}, {"job": "Vent before removing a gauge", "pick": "HB or SB block & bleed valve", "to": "/valves/instrumentation-valves/needle-valves/hb"}, {"job": "Work above 414 bar (6,000 psi)", "pick": "HP series", "to": "/valves/instrumentation-valves/needle-valves/hp"}] },
  guides: [{"label": "All needle valve series", "href": "/valves/instrumentation-valves/needle-valves"}, {"label": "Instrumentation ball valves", "href": "/valves/instrumentation-valves/ball-valves"}, {"label": "Instrument manifolds", "href": "/dbb-manifolds/manifolds"}],
  cta: { title: "Know the part number?", text: "Search every IB valve by size, ends and thread, or send us the line details and we’ll pick the model." },
};

export default function Page() {
  return <KitTypePage config={IB_LIST} models={NEEDLE_MODELS.IB} base="/valves/instrumentation-valves/needle-valves/ib" copy={COPY} />;
}
