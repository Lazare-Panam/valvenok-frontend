// Type page (shared TypePage design through KitTypePage). Models table at ./products,
// a page per part number at ./[id]. Metadata in layout.tsx.
import KitTypePage, { type KitCopy } from "@/src/app/valves/instrumentation-valves/_kit/KitTypePage";
import { HB_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/needle";
import { NEEDLE_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/needle";

const COPY: KitCopy = {
  kicker: "Instrumentation needle valves", h1: ["HB series", "needle valves"],
  lead: "Needle valves and block & bleed valves with a hex body. The flats let you hold it with a spanner while you make up the joints. 316 stainless steel, 414 bar (6,000 psi), with a hard or soft seat.",
  specs: [["Pressure", "414 bar (6,000 psi)"], ["Body", "316 stainless steel"], ["Types", "Needle · block & bleed"], ["Seats", "Hard · soft (Delrin)"], ["Sizes", "1/8\" to 1\" · M20"]],
  visual: { draw: "needle", title: "How a needle valve works" },
  seriesKicker: "Types", seriesTitle: "Pick an HB valve by type and seat", seriesLead: "Each one opens the product table filtered to it.",
  by: ["type", "seat"], tags: "end",
  name: ([t, s]) => `${t}, ${s.startsWith("Soft") ? "soft seat" : "hard seat"}`,
  note: ([t, s]) => `${t.startsWith("Block") ? "A second small valve vents the line after it is closed." : "Isolates and controls flow."} ${s.startsWith("Soft") ? "Delrin seat for tight shut-off at lower temperatures." : "Metal seat for general and hotter duty."}`,
  which: { title: "Which HB valve for which job", rows: [{"job": "Isolate a gauge or set a small flow", "pick": "Needle valve", "to": {"type": "Needle valve"}}, {"job": "Vent trapped pressure before removing a gauge", "pick": "Block & bleed valve", "to": {"type": "Block & bleed"}}, {"job": "Shut off tightly at lower temperatures", "pick": "Soft seat (Delrin)", "to": {"seat": "Soft seat (Delrin)"}}, {"job": "Work with hotter fluids", "pick": "Hard seat", "to": {"seat": "Hard seat"}}, {"job": "Work above 414 bar (6,000 psi)", "pick": "HP series", "to": "/valves/instrumentation-valves/needle-valves/hp"}] },
  guides: [{"label": "All needle valve series", "href": "/valves/instrumentation-valves/needle-valves"}, {"label": "Instrumentation ball valves", "href": "/valves/instrumentation-valves/ball-valves"}, {"label": "Instrument manifolds", "href": "/dbb-manifolds/manifolds"}],
  cta: { title: "Know the part number?", text: "Search every HB valve by type, seat, ends and size, or send us the line details and we’ll pick the model." },
};

export default function Page() {
  return <KitTypePage config={HB_LIST} models={NEEDLE_MODELS.HB} base="/valves/instrumentation-valves/needle-valves/hb" copy={COPY} />;
}
