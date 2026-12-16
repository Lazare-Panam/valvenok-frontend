// Type page (shared TypePage design through KitTypePage). Models table at ./products,
// a page per part number at ./[id]. Metadata in layout.tsx.
import KitTypePage, { type KitCopy } from "@/src/app/valves/instrumentation-valves/_kit/KitTypePage";
import { M3_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { M3_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";

const MOUNT: Record<string, string> = {
  "Pipe to pipe": "Threaded on the process side and the instrument side.",
  "Pipe to flange": "Threaded process side, flanged instrument side.",
  "Flange to flange": "Flanged on both sides.",
  "Direct mount": "Bolts straight onto the transmitter.",
  "Base mount": "Process connections in the base of the manifold.",
  "Base vent": "Vent connection in the base of the manifold.",
};

const COPY: KitCopy = {
  kicker: "Instrument manifolds", h1: ["3-valve", "manifolds"],
  lead: "Two valves isolate the high and low pressure sides and a third equalises them, so a differential pressure transmitter can be zeroed safely. Panam manifolds in 316 stainless steel.",
  specs: [["Pressure", "414 & 689 bar (6,000 & 10,000 psi)"], ["Valves", "2 blocks · 1 equalising"], ["Body", "316 stainless steel"], ["Connections", "NPT · BSPT · BSPP · M20 · tube"], ["For", "DP transmitters"]],
  seriesKicker: "Mounting", seriesTitle: "Pick a manifold by mounting", seriesLead: "Start from how it connects to the process and the instrument. Each row opens the product table filtered to it.",
  by: ["mounting"], tags: "type",
  name: ([m]) => m, note: ([m]) => MOUNT[m] ?? "",
  which: { title: "Which manifold for which job", rows: [{"job": "Connect a DP transmitter with impulse tubing", "pick": "Pipe to pipe", "to": {"mounting": "Pipe to pipe"}}, {"job": "Bolt straight onto the transmitter", "pick": "Direct mount", "to": {"mounting": "Direct mount"}}, {"job": "Work up to 689 bar (10,000 psi)", "pick": "10,000 psi models", "to": {"pressure": "689 bar (10,000 psi)"}}, {"job": "Vent and calibrate in place", "pick": "5-valve manifold", "to": "/dbb-manifolds/manifolds/5VM"}, {"job": "Connect a single gauge", "pick": "2-valve manifold", "to": "/dbb-manifolds/manifolds/2VM"}] },
  guides: [{"label": "2, 3 or 5 valves?", "href": "/dbb-manifolds/manifolds"}, {"label": "Double block & bleed valves", "href": "/dbb-manifolds/double-block-and-bleed-valves"}, {"label": "High pressure 2-valve manifolds", "href": "/high-pressure/manifolds"}],
  cta: { title: "Know the instrument?", text: "Send the transmitter or gauge, its connection and the line pressure, and we’ll confirm the manifold part number." },
};

export default function Page() {
  return <KitTypePage config={M3_LIST} models={M3_MODELS} base="/dbb-manifolds/manifolds/3VM" copy={COPY} />;
}
