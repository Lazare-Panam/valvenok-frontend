// Type page (shared TypePage design). All models table at ./products; each series has its own type page below.
// Metadata in layout.tsx.
import OverviewTypePage from "@/src/app/valves/instrumentation-valves/_kit/OverviewTypePage";
import { DBB_OVERVIEW } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { ROWS } from "./models";

export default function Page() {
  return (
    <OverviewTypePage c={DBB_OVERVIEW} h1={["Double block", "& bleed valves"]} models="/dbb-manifolds/double-block-and-bleed-valves/products" total={ROWS.length}
      specs={[["Classes", "150 to 2500 · PN6 to PN250"], ["Body", "316 stainless steel"], ["Connections", "Flanged · Threaded"], ["Construction", "Integral · Three piece"], ["Option", "NACE MR-0175"]]}
      visual={{ draw: "dbb", title: "How double block & bleed works" }}
      which={{
        title: "Which one for which job",
        rows: [
          { job: "Fit straight onto a process flange, instrument line after it", pick: "Flange to pipe", href: "/dbb-manifolds/double-block-and-bleed-valves/flange-to-pipe" },
          { job: "Isolate inline between two flanges", pick: "Flange to flange", href: "/dbb-manifolds/double-block-and-bleed-valves/flange-to-flange" },
          { job: "Isolate and bleed a small threaded line", pick: "Pipe to pipe", href: "/dbb-manifolds/double-block-and-bleed-valves/pipe-to-pipe" },
          { job: "Isolate a gauge or DP transmitter", pick: "2, 3 or 5-valve manifold", href: "/dbb-manifolds/manifolds" },
        ],
      }}
      guides={[{ label: "Instrument manifolds", href: "/dbb-manifolds/manifolds" }, { label: "High pressure DBB valves", href: "/high-pressure/valves/dbb-valves" }]}
    />
  );
}
