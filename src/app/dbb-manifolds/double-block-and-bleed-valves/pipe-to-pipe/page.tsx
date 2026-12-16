// Type page (shared TypePage design through KitTypePage). Models table at ./products,
// a page per part number at ./[id]. Metadata in layout.tsx.
import KitTypePage, { type KitCopy } from "@/src/app/valves/instrumentation-valves/_kit/KitTypePage";
import { PXP_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { DBB_PXP_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";

const ARR: Record<string, string> = {
  "Ball-Needle-Ball": "Quarter-turn blocks with a slow, controlled bleed.",
  "Ball-Ball-Ball": "Quarter-turn on every valve, quick to work.",
  "Needle-Needle-Needle": "Every valve opens and closes slowly.",
  "Needle-Needle-Needle (Soft Seat)": "All needle valves, with soft seats.",
  "Ball-Needle": "One ball block valve with a needle bleed.",
};

const COPY: KitCopy = {
  kicker: "Double block & bleed valves", h1: ["Pipe to pipe", "DBB valves"],
  lead: "Compact double block & bleed valves with threaded ends for small bore lines, where flanges would be too big. Panam PDBB series in 316 stainless steel.",
  specs: [["Pressure", "Confirmed on request"], ["Body", "316 stainless steel"], ["Threads", "NPT · BSPP · BSPT"], ["Bore", "10 to 36 mm"], ["Inlet", "1/4\" to 1\""]],
  visual: { draw: "dbb", title: "How double block & bleed works" },
  seriesKicker: "Arrangements", seriesTitle: "Pick by valve arrangement", seriesLead: "The first and last names are the block valves, the middle one is the bleed. Each row opens the product table filtered to it.",
  by: ["configuration"], tags: "bore",
  name: ([c]) => c, note: ([c]) => ARR[c] ?? "",
  which: { title: "Which one for which job", rows: [{"job": "Isolate with a quarter turn and bleed slowly", "pick": "Ball-needle-ball", "to": {"configuration": "Ball-Needle-Ball"}}, {"job": "Open and close every valve slowly", "pick": "Needle-needle-needle", "to": {"configuration": "Needle-Needle-Needle"}}, {"job": "Work with sour gas", "pick": "NACE MR-0175 option", "to": {"option": "NACE MR-0175"}}, {"job": "Meet a fire safe specification", "pick": "Fire safe option", "to": {"option": "Fire Safe"}}, {"job": "Bolt to a process flange", "pick": "Flange to pipe DBB valve", "to": "/dbb-manifolds/double-block-and-bleed-valves/flange-to-pipe"}] },
  guides: [{"label": "DBB valves and how they work", "href": "/dbb-manifolds/double-block-and-bleed-valves"}, {"label": "Instrument manifolds", "href": "/dbb-manifolds/manifolds"}, {"label": "High pressure DBB valves", "href": "/high-pressure/valves/dbb-valves"}],
  cta: { title: "Know the line details?", text: "Send the size, threads and working pressure, and any sour service or fire safe needs, and we’ll confirm the PDBB part number." },
};

export default function Page() {
  return <KitTypePage config={PXP_LIST} models={DBB_PXP_MODELS} base="/dbb-manifolds/double-block-and-bleed-valves/pipe-to-pipe" copy={COPY} />;
}
