import { QUICK_COUPLING_DATA } from "./quick-coupling/components/data";
import QuickCouplingsView from "./QuickCouplingsView";

// Quick couplings type page. Metadata is in layout.tsx.
export default function Page() {
  const bySeries: Record<string, number> = {};
  for (const q of QUICK_COUPLING_DATA) bySeries[q.series] = (bySeries[q.series] ?? 0) + 1;
  return <QuickCouplingsView total={QUICK_COUPLING_DATA.length} bySeries={bySeries} />;
}
