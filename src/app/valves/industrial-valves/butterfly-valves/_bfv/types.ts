// Butterfly valve model row: the shared actuator Item plus an optional list price
// (VF-7 and VF-9A size-by-size models carry a GBP price and can go in the basket).
import type { Item } from "@/src/app/actuators/pneumatic/_series/modelTypes";
export type { Item, Cell } from "@/src/app/actuators/pneumatic/_series/modelTypes";

export type BItem = Item & {
  price?: number; // GBP, as listed on the old products page
  cartText?: string; // basket line description
  points?: string[]; // catalogue feature lines, shown under the spec table
};
