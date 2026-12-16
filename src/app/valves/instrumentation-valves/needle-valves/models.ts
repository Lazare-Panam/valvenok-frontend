// Every model of this range in one list, for the type page count and the ./products table.
import { combineRows, type Part } from "@/src/app/valves/instrumentation-valves/_kit/combine";
import type { ListConfig } from "@/src/app/valves/instrumentation-valves/_kit/types";
import { IB_LIST, HB_LIST, HP_LIST, SB_LIST } from "@/src/app/valves/instrumentation-valves/_kit/config/needle";
import { NEEDLE_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/needle";
import { NEEDLE_OVERVIEW } from "@/src/app/valves/instrumentation-valves/_kit/config/needle";

const PARTS: Part[] = [
  { name: "IB series", list: IB_LIST, models: NEEDLE_MODELS.IB },
  { name: "HB series", list: HB_LIST, models: NEEDLE_MODELS.HB },
  { name: "HP series", list: HP_LIST, models: NEEDLE_MODELS.HP },
  { name: "SB series", list: SB_LIST, models: NEEDLE_MODELS.SB },
];
const COLUMNS = ["Size", "Ends", "Thread", "Pattern|Type", "Pressure"];
export const ROWS = combineRows(PARTS, COLUMNS, ["size", "end", "thread", "pattern", "type"]);
export const LIST: ListConfig = {
  title: "Instrumentation needle valves", intro: "", back: { href: "/valves/instrumentation-valves/needle-valves", label: "Overview" },
  image: NEEDLE_OVERVIEW.image, imageAlt: NEEDLE_OVERVIEW.imageAlt, chips: NEEDLE_OVERVIEW.chips.slice(0, 4),
  columns: ["Series", ...COLUMNS.map((c) => c.split("|")[0])],
  facets: [{ key: "series", title: "Series" }, { key: "size", title: "Size" }, { key: "end", title: "Ends" }, { key: "thread", title: "Thread" }, { key: "pattern", title: "Pattern" }, { key: "type", title: "Type" }],
  placeholder: "Search part number, e.g. PNV-IB-S-04-FF",
};
