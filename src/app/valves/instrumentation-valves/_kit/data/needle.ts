// Panam needle valve models (IB, HB, HP, SB) as product pages, built from the
// series data files already in this folder. Figures as printed there; the IB
// working pressure (not in the IB data file) is Panam's published 6,000 psig.

import { NEEDLE_VALVE_IB_DATA } from "../../needle-valves/ib/data/needleValveIBData";
import { NEEDLE_VALVE_HB_DATA } from "../../needle-valves/hb/components/needleValveHBData";
import { NEEDLE_VALVE_HP_DATA } from "../../needle-valves/hp/data/needleValveHPData";
import { NEEDLE_VALVE_SB_DATA } from "../../needle-valves/sb/data/needleValveSBData";
import type { Model } from "../types";
import { barPsi, psiOf, ON_REQUEST } from "../units";

const BASE = "/valves/instrumentation-valves/needle-valves";
const CATEGORY = "Instrumentation Needle Valves";

export const END: Record<string, string> = {
  FF: "Female × female",
  MF: "Male × female",
  MM: "Male × male",
  OD: "Tube OD × tube OD",
  MOD: "Male × tube OD",
};
const TYPE: Record<string, string> = { PNV: "Needle valve", PBB: "Block & bleed" };
const SEAT: Record<string, string> = { H: "Hard seat", S: "Soft seat (Delrin)" };
const material = (m: string) => (m === "SS316" ? "316 stainless steel" : m);
const pressure = (s?: string) => { const p = psiOf(s); return p ? barPsi(p) : ON_REQUEST; };
const thread = (t?: string) => (t === "ISO Tapered" ? "ISO tapered (BSPT)" : t === "ISO Parallel" ? "ISO parallel (BSPP)" : t ?? "");

export type NeedleSeries = "IB" | "HB" | "HP" | "SB";
export const NEEDLE_SERIES: Record<NeedleSeries, { name: string; body: string; image: string; href: string }> = {
  IB: { name: "IB series", body: "Integral bonnet", image: "https://pblol2.blob.core.windows.net/panam-images/products/needle-valves/ib.jpg", href: `${BASE}/ib` },
  HB: { name: "HB series", body: "Hex body", image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/hb.webp", href: `${BASE}/hb` },
  HP: { name: "HP series", body: "High pressure, forged body", image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/hp.webp", href: `${BASE}/hp` },
  SB: { name: "SB series", body: "Square body", image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/sb.webp", href: `${BASE}/sb` },
};

function make(series: NeedleSeries, r: {
  partNumber: string; image: string; type?: string; seat?: string; thread?: string; end: string; size: string; pattern?: string; psi: string; material: string;
  extra?: [string, string][];
}): Model {
  const s = NEEDLE_SERIES[series];
  const type = r.type ? TYPE[r.type] ?? r.type : "Needle valve";
  const noun = type === "Block & bleed" ? "block & bleed needle valve" : "needle valve";
  const end = END[r.end] ?? r.end;
  const conn = [r.size, r.thread && r.end !== "OD" ? thread(r.thread) : "", end.toLowerCase().replace(/\bod\b/g, "OD")].filter(Boolean).join(" ");
  const name = `Panam ${s.name} ${noun}, ${conn}${r.pattern ? `, ${r.pattern.toLowerCase()}` : ""}`;
  const specs: [string, string][] = [
    ["Part number", r.partNumber],
    ["Series", `${s.name} (${s.body.toLowerCase()})`],
    ["Valve type", type],
    ...(r.pattern ? [["Pattern", r.pattern] as [string, string]] : []),
    ...(r.seat ? [["Seat", SEAT[r.seat] ?? r.seat] as [string, string]] : []),
    ["Connection size", r.size],
    ["End connections", end],
    ...(r.thread ? [["Thread", thread(r.thread)] as [string, string]] : []),
    ["Working pressure", r.psi],
    ["Body material", material(r.material)],
    ...(r.extra ?? []),
  ];
  return {
    id: r.partNumber, partNumber: r.partNumber, series: s.name, href: `${s.href}/${encodeURIComponent(r.partNumber)}`,
    listHref: `${s.href}/products`, listLabel: `All ${s.name} needle valves`, name,
    summary: `${/^[aeiou]/i.test(s.body) ? "An" : "A"} ${s.body.toLowerCase()} ${noun} in ${material(r.material)}, rated to ${r.psi}${r.psi === ON_REQUEST ? "" : " working pressure"}. Request a quote for price and lead time, or ask our UK team to confirm the right model for your line.`.replace("rated to Confirm on request", "with the working pressure confirmed on request"),
    image: r.image, badge: r.psi, category: CATEGORY, noun,
    cols: [r.size, end, ...(series === "HB" ? [] : [r.thread ? thread(r.thread) : "—"]), r.pattern ?? type, ...(r.seat ? [SEAT[r.seat] ?? r.seat] : []), r.psi],
    filters: { type, pattern: r.pattern ?? "", seat: r.seat ? SEAT[r.seat] ?? r.seat : "", size: r.size, end, thread: r.thread ? thread(r.thread) : "", pressure: r.psi },
    facts: [["Pressure", r.psi], ["Size", r.size], ["Ends", end], [r.pattern ? "Pattern" : "Type", r.pattern ?? type]],
    specs,
  };
}

export const IB_MODELS: Model[] = NEEDLE_VALVE_IB_DATA.map((r) =>
  make("IB", {
    partNumber: r.partNumber, image: r.imageUrl, thread: r.threadType, end: r.endConnection, size: r.connectionSize, pattern: r.configuration, psi: barPsi(6000), material: r.bodyMaterial,
    extra: [["Stem seal", r.stemSeal], ["Stem tip", r.stepTip], ["Handle", r.handle]],
  }),
);
export const HB_MODELS: Model[] = NEEDLE_VALVE_HB_DATA.map((r) =>
  make("HB", { partNumber: r.partNumber, image: r.imageUrl, type: r.valveType, seat: r.seat, end: r.endConnection, size: r.connectionSize, psi: pressure(r.workingPressure), material: r.bodyMaterial }),
);
export const HP_MODELS: Model[] = NEEDLE_VALVE_HP_DATA.map((r) =>
  make("HP", { partNumber: r.partNumber, image: r.imageUrl, thread: r.threadType, end: r.endConnection, size: r.connectionSize, pattern: r.configuration, psi: pressure(r.workingPressure), material: r.bodyMaterial }),
);
export const SB_MODELS: Model[] = NEEDLE_VALVE_SB_DATA.map((r) =>
  make("SB", { partNumber: r.partNumber, image: r.imageUrl, type: r.valveType, seat: r.seat, thread: r.threadType, end: r.endConnection, size: r.connectionSize, psi: pressure(r.workingPressure), material: r.bodyMaterial }),
);

export const NEEDLE_MODELS: Record<NeedleSeries, Model[]> = { IB: IB_MODELS, HB: HB_MODELS, HP: HP_MODELS, SB: SB_MODELS };
