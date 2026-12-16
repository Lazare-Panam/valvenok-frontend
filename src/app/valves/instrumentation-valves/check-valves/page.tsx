// Type page (shared TypePage design through KitTypePage). API data, refreshed hourly. Models table at ./products,
// a page per part number at ./[id]. Metadata in layout.tsx.
import KitTypePage, { type KitCopy } from "@/src/app/valves/instrumentation-valves/_kit/KitTypePage";
import { CHECK_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/valves";
import { getCheckModels } from "@/src/app/valves/instrumentation-valves/_kit/data/api";

const COPY: KitCopy = {
  kicker: "Instrumentation valves", h1: ["Instrumentation", "check valves"],
  lead: "Inline valves that let flow pass one way and close by themselves when it tries to come back. Panam PCV check valves in 316 stainless steel, rated to 414 bar (6,000 psi).",
  specs: [["Pressure", "414 bar (6,000 psi)"], ["Body", "316 stainless steel"], ["Ends", "Tube OD · female NPT · male NPT"], ["Sizes", "1/8\" to 1\" · 6 to 25 mm"], ["Cracking pressure", "Specify when ordering"]],
  visual: { draw: "check", title: "How a check valve works" },
  seriesKicker: "Ends", seriesTitle: "Pick a check valve by its ends", seriesLead: "Inlet first, then outlet. Each one opens the product table filtered to it.",
  by: ["inlet", "outlet"], tags: "size",
  name: ([i, o]) => (i === o ? `${i} both ends` : `${i} in, ${o} out`),
  note: ([i, o]) => (i === o ? (i === "Tube OD" ? "Fits straight into a tube run." : `${i} connections on both sides.`) : "Changes the connection at the valve, so you save an adapter."),
  which: { title: "Which check valve for which job", rows: [
    { job: "Fit into a tube run", pick: "Tube OD ends", to: { inlet: "Tube OD", outlet: "Tube OD" } },
    { job: "Fit between male threads", pick: "Female NPT ends", to: { inlet: "Female NPT", outlet: "Female NPT" } },
    { job: "Work above 414 bar (6,000 psi)", pick: "High pressure check valves, to 6,895 bar", to: "/high-pressure/valves/check-valves" },
    { job: "Protect the line from overpressure", pick: "Relief valve", to: "/valves/instrumentation-valves/relief-valves" },
  ] },
  guides: [{"label": "Instrumentation valves", "href": "/valves/instrumentation-valves"}, {"label": "High pressure check valves", "href": "/high-pressure/valves/check-valves"}, {"label": "Relief valves", "href": "/valves/instrumentation-valves/relief-valves"}],
  cta: { title: "Know the part number?", text: "See every PCV check valve, or send us the ends, size and cracking pressure and we’ll confirm the part number." },
};

export const revalidate = 3600;

export default async function Page() {
  return <KitTypePage config={CHECK_LIST} models={await getCheckModels()} base="/valves/instrumentation-valves/check-valves" copy={COPY} />;
}
