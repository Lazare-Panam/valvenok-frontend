// DBB & manifolds hub.
import Overview from "@/src/app/valves/instrumentation-valves/_kit/Overview";
import { HUB_OVERVIEW } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";

export default function Page() {
  return <Overview c={HUB_OVERVIEW} />;
}
