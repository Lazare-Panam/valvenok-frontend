// Type page (shared TypePage design through KitTypePage). Models table at ./products,
// a page per part number at ./[id]. Metadata in layout.tsx.
import KitTypePage, { type KitCopy } from "@/src/app/valves/instrumentation-valves/_kit/KitTypePage";
import { FXF_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { DBB_FXF_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";

const ARR: Record<string, string> = {
  "Ball-Needle-Ball": "Quarter-turn blocks with a slow, controlled bleed.",
  "Ball-Ball-Ball": "Quarter-turn on every valve, quick to work.",
  "Needle-Needle-Needle": "Every valve opens and closes slowly.",
  "Needle-Needle-Needle (Soft Seat)": "All needle valves, with soft seats.",
  "Ball-Needle": "One ball block valve with a needle bleed.",
};

const COPY: KitCopy = {
  kicker: "Double block & bleed valves", h1: ["Flange to flange", "DBB valves"],
  lead: "Two isolation valves and a bleed in one body, flanged at both ends so it bolts straight into the line in place of three separate valves. Panam PDBB series in 316 stainless steel.",
  specs: [["Pressure class", "Class 150 to 2500 · PN40 to PN160"], ["Body", "316 stainless steel"], ["Construction", "Integral · three piece"], ["Flange faces", "RF · RTJ · BS"], ["Bore", "10 to 50 mm"]],
  visual: { draw: "dbb", title: "How double block & bleed works" },
  seriesKicker: "Arrangements", seriesTitle: "Pick by valve arrangement", seriesLead: "The first and last names are the block valves, the middle one is the bleed. Each row opens the product table filtered to it.",
  by: ["configuration"], tags: "construction",
  name: ([c]) => c, note: ([c]) => ARR[c] ?? "",
  which: { title: "Which one for which job", rows: [{"job": "Isolate with a quarter turn and bleed slowly", "pick": "Ball-needle-ball", "to": {"configuration": "Ball-Needle-Ball"}}, {"job": "Open and close every valve slowly", "pick": "Needle-needle-needle", "to": {"configuration": "Needle-Needle-Needle"}}, {"job": "Work with sour gas", "pick": "NACE MR-0175 option", "to": {"option": "NACE MR-0175"}}, {"job": "Meet a fire safe specification", "pick": "Fire safe option", "to": {"option": "Fire Safe"}}, {"job": "Connect the outlet to threaded pipe or tube", "pick": "Flange to pipe DBB valve", "to": "/dbb-manifolds/double-block-and-bleed-valves/flange-to-pipe"}] },
  guides: [{"label": "DBB valves and how they work", "href": "/dbb-manifolds/double-block-and-bleed-valves"}, {"label": "Instrument manifolds", "href": "/dbb-manifolds/manifolds"}, {"label": "High pressure DBB valves", "href": "/high-pressure/valves/dbb-valves"}],
  cta: { title: "Know the line details?", text: "Send the size, pressure class and flange face, and any sour service or fire safe needs, and we’ll confirm the PDBB part number." },
};

export default function Page() {
  return <KitTypePage config={FXF_LIST} models={DBB_FXF_MODELS} base="/dbb-manifolds/double-block-and-bleed-valves/flange-to-flange" copy={COPY} />;
}
