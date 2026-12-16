// Every model of this range in one list, for the type page count and the ./products table.
import { combineRows, type Part } from "@/src/app/valves/instrumentation-valves/_kit/combine";
import type { ListConfig } from "@/src/app/valves/instrumentation-valves/_kit/types";
import { FXP_LIST, FXF_LIST, PXP_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { DBB_FXP_MODELS, DBB_FXF_MODELS, DBB_PXP_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";
import { DBB_OVERVIEW } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";

const PARTS: Part[] = [
  { name: "Flange to pipe", list: FXP_LIST, models: DBB_FXP_MODELS },
  { name: "Flange to flange", list: FXF_LIST, models: DBB_FXF_MODELS },
  { name: "Pipe to pipe", list: PXP_LIST, models: DBB_PXP_MODELS },
];
const COLUMNS = ["Valves", "Inlet", "Outlet", "Class|Pressure"];
export const ROWS = combineRows(PARTS, COLUMNS, ["configuration", "bore", "inlet", "outlet"]);
export const LIST: ListConfig = {
  title: "Double block & bleed valves", intro: "", back: { href: "/dbb-manifolds/double-block-and-bleed-valves", label: "Overview" },
  image: DBB_OVERVIEW.image, imageAlt: DBB_OVERVIEW.imageAlt, chips: DBB_OVERVIEW.chips.slice(0, 4),
  columns: ["Connection", ...COLUMNS.map((c) => c.split("|")[0])],
  facets: [{ key: "series", title: "Connection" }, { key: "configuration", title: "Valves" }, { key: "bore", title: "Bore" }, { key: "inlet", title: "Inlet" }, { key: "outlet", title: "Outlet" }],
  placeholder: "Search part number, e.g. PDBB-1-A-SS",
};
