// Every model of this range in one list, for the type page count and the ./products table.
import { combineRows, type Part } from "@/src/app/valves/instrumentation-valves/_kit/combine";
import type { ListConfig } from "@/src/app/valves/instrumentation-valves/_kit/types";
import { M2_LIST, M3_LIST, M5_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";
import { M2_MODELS, M3_MODELS, M5_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";
import { MAN_OVERVIEW } from "@/src/app/valves/instrumentation-valves/_kit/config/dbb";

const PARTS: Part[] = [
  { name: "2-valve", list: M2_LIST, models: M2_MODELS },
  { name: "3-valve", list: M3_LIST, models: M3_MODELS },
  { name: "5-valve", list: M5_LIST, models: M5_MODELS },
];
const COLUMNS = ["Material", "Size", "Connection", "Mounting", "Pressure"];
export const ROWS = combineRows(PARTS, COLUMNS, ["size", "type", "mounting", "pressure"]);
export const LIST: ListConfig = {
  title: "Instrument manifolds", intro: "", back: { href: "/dbb-manifolds/manifolds", label: "Overview" },
  image: MAN_OVERVIEW.image, imageAlt: MAN_OVERVIEW.imageAlt, chips: MAN_OVERVIEW.chips.slice(0, 4),
  columns: ["Valves", ...COLUMNS],
  facets: [{ key: "series", title: "Valves" }, { key: "size", title: "Size" }, { key: "type", title: "Connection" }, { key: "mounting", title: "Mounting" }, { key: "pressure", title: "Pressure" }],
  placeholder: "Search part number",
};
