// Double block & bleed type page (keeps the DBB definition and adds DBB vs DIB).
import Overview from "@/src/app/valves/instrumentation-valves/_kit/Overview";
import { DBB_OVERVIEW } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";

export default function Page() {
  return <Overview c={DBB_OVERVIEW} />;
}
