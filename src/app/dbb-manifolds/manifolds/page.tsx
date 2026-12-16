// Type page (shared TypePage design). All models table at ./products; each series has its own type page below.
// Metadata in layout.tsx.
import OverviewTypePage from "@/src/app/valves/instrumentation-valves/_kit/OverviewTypePage";
import { MAN_OVERVIEW } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { ROWS } from "./models";

export default function Page() {
  return (
    <OverviewTypePage c={MAN_OVERVIEW} h1={["Instrument", "manifolds"]} models="/dbb-manifolds/manifolds/products" total={ROWS.length}
      specs={[["Types", "2, 3 and 5-valve"], ["Pressure", "Up to 689 bar (10,000 psi)"], ["Body", "316 stainless steel as standard"], ["Mounting", "Pipe · Flange · Direct"], ["Option", "NACE sour gas"]]}
      which={{
        title: "Which one for which job",
        rows: [
          { job: "Isolate and vent a pressure gauge", pick: "2-valve manifold", href: "/dbb-manifolds/manifolds/2VM" },
          { job: "Isolate and equalise a DP transmitter", pick: "3-valve manifold", href: "/dbb-manifolds/manifolds/3VM" },
          { job: "Calibrate a DP transmitter in place", pick: "5-valve manifold", href: "/dbb-manifolds/manifolds/5VM" },
          { job: "Isolate straight at the process flange", pick: "Double block & bleed valve", href: "/dbb-manifolds/double-block-and-bleed-valves" },
        ],
      }}
      guides={[{ label: "Double block & bleed valves", href: "/dbb-manifolds/double-block-and-bleed-valves" }, { label: "High pressure 2-valve manifolds", href: "/high-pressure/manifolds" }]}
    />
  );
}
