// Instrumentation valves category page (shared CategoryPage layout). Metadata in layout.tsx.
import { ROWS as NEEDLE } from "./needle-valves/models";
import { ROWS as DBB } from "@/src/app/dbb-manifolds/double-block-and-bleed-valves/models";
import { ROWS as MANIFOLDS } from "@/src/app/dbb-manifolds/manifolds/models";
import InstrumentationValvesView from "./InstrumentationValvesView";

export default function Page() {
  return <InstrumentationValvesView needle={NEEDLE.length} dbb={DBB.length} manifolds={MANIFOLDS.length} />;
}
