// Type page (shared TypePage design). All models table at ./products; each series has its own type page below.
// Metadata in layout.tsx.
import OverviewTypePage from "@/src/app/valves/instrumentation-valves/_kit/OverviewTypePage";
import { NEEDLE_OVERVIEW } from "@/src/app/valves/instrumentation-valves/_kit/config/needle";
import { ROWS } from "./models";

export default function Page() {
  return (
    <OverviewTypePage c={NEEDLE_OVERVIEW} h1={["Instrumentation", "needle valves"]} models="/valves/instrumentation-valves/needle-valves/products" total={ROWS.length}
      specs={[["Pressure", "Up to 1,379 bar (20,000 psi)"], ["Body", "316 stainless steel"], ["Series", "IB · HB · HP · SB"], ["Versions", "Needle · Block & bleed"], ["Ends", "Threaded · Tube OD"]]}
      visual={{ draw: "needle", title: "How a needle valve works" }}
      which={{
        title: "Which one for which job",
        rows: [
          { job: "Isolate a gauge or sample line", pick: "IB series, compact integral bonnet", href: "/valves/instrumentation-valves/needle-valves/ib" },
          { job: "Isolate and vent before removing a gauge", pick: "HB or SB series block & bleed valve", href: "/valves/instrumentation-valves/needle-valves/hb" },
          { job: "Work above 414 bar (6,000 psi)", pick: "HP series, up to 1,379 bar (20,000 psi)", href: "/valves/instrumentation-valves/needle-valves/hp" },
          { job: "Split one line into two", pick: "HP series 3-way valve", href: "/valves/instrumentation-valves/needle-valves/hp" },
          { job: "Clamp or mount the valve on a panel", pick: "SB series square body", href: "/valves/instrumentation-valves/needle-valves/sb" },
        ],
      }}
      guides={[{ label: "Instrumentation ball valves", href: "/valves/instrumentation-valves/ball-valves" }, { label: "Instrument manifolds", href: "/dbb-manifolds/manifolds" }, { label: "High pressure needle valves", href: "/high-pressure/valves/needle-valves" }]}
    />
  );
}
