// Every high pressure pipe fitting, for the type page and the ./products table.
import { toModelRows } from "@/src/app/high-pressure/fittings/_shared/fittingRoutes";
import { CFG as ADAPTERS } from "./adapters/config";
import { CFG as ELBOWS } from "./elbows/config";
import { CFG as ENDS } from "./end-connections/config";
import { CFG as COUPLINGS } from "./hex-coupling/config";
import { CFG as NIPPLES } from "./hex-nipples/config";
import { CFG as TEES } from "./tees-cross/config";

const CFGS = { "hex-nipples": NIPPLES, "hex-coupling": COUPLINGS, adapters: ADAPTERS, elbows: ELBOWS, "tees-cross": TEES, "end-connections": ENDS };
export type PipeKind = keyof typeof CFGS;
/** Rows by type folder */
export const BY_KIND = Object.fromEntries(Object.entries(CFGS).map(([k, c]) => [k, toModelRows(c.data)])) as Record<PipeKind, ReturnType<typeof toModelRows>>;
export const PIPE_ROWS = Object.values(BY_KIND).flat();
/** Part number -> its page (each type folder has its own) */
export const PIPE_LINKS: Record<string, string> = Object.fromEntries(Object.values(CFGS).flatMap((c) => c.data.map((r) => [r.partNumber, `${c.base}/${r.partNumber}`])));
