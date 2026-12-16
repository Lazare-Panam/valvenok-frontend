// All models table (level 4). The type page is one level up; part pages are at ../[id].
import { FittingList } from "@/src/app/high-pressure/fittings/_shared/fittingRoutes";
import { CFG } from "../config";

export default function Page() {
  return <FittingList cfg={CFG} />;
}
