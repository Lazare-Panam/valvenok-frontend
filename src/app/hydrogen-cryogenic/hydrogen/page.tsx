// Youngdo hydrogen cylinder valves: type page. Metadata lives in layout.tsx.
import HydrogenSection from "./HydrogenSection";
import { HYDROGEN_VALVES } from "./hydrogenData";

export default function HydrogenValvesPage() {
  return <HydrogenSection total={HYDROGEN_VALVES.length} />;
}
