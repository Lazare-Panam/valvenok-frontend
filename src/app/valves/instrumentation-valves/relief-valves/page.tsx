// Type page (shared TypePage design through KitTypePage). API data, refreshed hourly. Models table at ./products,
// a page per part number at ./[id]. Metadata in layout.tsx.
import KitTypePage, { type KitCopy } from "@/src/app/valves/instrumentation-valves/_kit/KitTypePage";
import { RELIEF_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/valves";
import { getReliefModels } from "@/src/app/valves/instrumentation-valves/_kit/data/api";

const COPY: KitCopy = {
  kicker: "Instrumentation valves", h1: ["Instrumentation", "relief valves"],
  lead: "Spring-loaded valves that open when pressure reaches the set point and close again when it falls. Panam RVL, RVH and PRVH series in 316 stainless steel, for instrument, sampling and hydraulic lines.",
  specs: [["Set pressure", "3.4–1,034 bar (50–15,000 psi)"], ["Body", "316 stainless steel"], ["Seals", "FKM as standard"], ["Ends", "NPT · BSPT · BSPP · M20 · tube"], ["Sizes", "1/4\" to 1/2\" · 6 to 12 mm"]],
  visual: { draw: "relief", title: "How a relief valve works" },
  seriesKicker: "Springs", seriesTitle: "Pick a relief valve by set pressure", seriesLead: "Find the range your set pressure falls in. The spring colour shows which range is fitted.",
  by: ["series", "spring"], tags: "ends",
  name: ([s, k]) => `${s}, spring ${k.split(" · ")[0]}`,
  note: ([s, k]) => `${k.split(" · ")[1]} spring. ${s === "RVL" ? "Low pressure series." : s === "RVH" ? "High pressure series." : "Highest pressure series."}`,
  side: () => "Set range",
  which: { title: "Which relief valve for which job", rows: [
    { job: "Protect a low pressure instrument line", pick: "RVL series, set 3.4 to 24.1 bar (50 to 350 psi)", to: { series: "RVL" } },
    { job: "Protect a hydraulic or gas line up to 414 bar", pick: "RVH series", to: { series: "RVH" } },
    { job: "Set above 414 bar (6,000 psi)", pick: "PRVH-10K or PRVH-15K", to: { series: "PRVH-10K" } },
    { job: "Protect a boiler or pressure vessel", pick: "Certified safety valve", to: "/valves/safety-relief-valves" },
    { job: "Relieve very high pressure hydrogen or test lines", pick: "Hiflux safety valves and rupture discs", to: "/hydrogen-cryogenic/valves/safety-valves" },
  ] },
  guides: [{"label": "Instrumentation valves", "href": "/valves/instrumentation-valves"}, {"label": "Safety & relief valves", "href": "/valves/safety-relief-valves"}, {"label": "Check valves", "href": "/valves/instrumentation-valves/check-valves"}],
  cta: { title: "Know the set pressure?", text: "Send the set pressure, fluid, size and ends and we’ll confirm the series, spring and part number." },
};

export const revalidate = 3600;

export default async function Page() {
  return <KitTypePage config={RELIEF_LIST} models={await getReliefModels()} base="/valves/instrumentation-valves/relief-valves" copy={COPY} />;
}
