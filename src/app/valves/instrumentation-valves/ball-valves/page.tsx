// Type page (shared TypePage design through KitTypePage). API data, refreshed hourly. Models table at ./products,
// a page per part number at ./[id]. Metadata in layout.tsx.
import KitTypePage, { type KitCopy } from "@/src/app/valves/instrumentation-valves/_kit/KitTypePage";
import { BALL_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/valves";
import { getBallModels } from "@/src/app/valves/instrumentation-valves/_kit/data/api";

const COPY: KitCopy = {
  kicker: "Instrumentation valves", h1: ["Instrumentation", "ball valves"],
  lead: "Quarter-turn valves for fast on/off isolation in instrument and process lines, with little pressure drop. Panam floating ball valves in 316 stainless steel: 2-way, 3-way and high bore.",
  specs: [["Pressure", "Up to 689 bar (10,000 psi)"], ["Body", "316 stainless steel"], ["Seat", "Delrin"], ["Ends", "Tube · NPT · BSPT · BSPP · metric"], ["Sizes", "1/16\" to 1\" · 3 to 25 mm"]],
  visual: { draw: "ball", title: "How a ball valve works" },
  seriesKicker: "Series", seriesTitle: "Pick a ball valve by series and body", seriesLead: "Each one opens the product table filtered to it.",
  by: ["series", "pattern"], tags: "ends",
  name: ([s, p]) => `${s}, ${p === "Angular" ? "angle" : "straight"} body`,
  note: ([s, p]) => `${s === "2-way" ? "On/off isolation of a single line." : s === "3-way" ? "Sends one supply to either of two lines, or picks between two sources." : "Wider bore for drains, sampling and bypass lines."}${p === "Angular" ? " Turns the line 90°." : ""}`,
  which: { title: "Which ball valve for which job", rows: [
    { job: "Open and close one line", pick: "2-way ball valve", to: { series: "2-way" } },
    { job: "Switch one supply between two lines", pick: "3-way ball valve", to: { series: "3-way" } },
    { job: "Drain, sample or bypass with more flow", pick: "High bore ball valve", to: { series: "High bore" } },
    { job: "Mark service lines by colour", pick: "Coloured handles: blue, green, red or yellow", to: { handle: "Blue" } },
    { job: "Throttle or meter the flow", pick: "Needle valve", to: "/valves/instrumentation-valves/needle-valves" },
  ] },
  guides: [{"label": "Instrumentation valves", "href": "/valves/instrumentation-valves"}, {"label": "L-port vs T-port 3-way ball valves", "href": "/news/l-port-vs-t-port-3-way-ball-valve"}, {"label": "Needle valves", "href": "/valves/instrumentation-valves/needle-valves"}],
  cta: { title: "Know the part number?", text: "Search every ball valve by size, ends and pressure, or send us the line details and we’ll pick the model." },
};

export const revalidate = 3600;

export default async function Page() {
  return <KitTypePage config={BALL_LIST} models={await getBallModels()} base="/valves/instrumentation-valves/ball-valves" copy={COPY} />;
}
