// Loads every Tubings & Fittings family as FitModel[] for the model lists and
// product pages. Instrumentation fittings and pneumatic A-series / tubing come
// from the Valvenok API (the same endpoints the old tables used), cached for an
// hour; the rest come from the data files already in this repo. Nothing here
// adds figures that are not in those sources.

import { unstable_cache } from "next/cache";
import axiosClient from "@/src/api/axiosClient";
import type { FamilyConf, FitModel } from "./types";
import { inch, tubeOD, thread, withIds, THREAD } from "./format";
import { ACCESSORY_DATA } from "../instrumentation-fittings/tube-fittings/accessories/accessoryData";
import { DIELECTRIC_DATA, GASKET_DATA } from "../instrumentation-fittings/tube-fittings/die-electric/dielectricGasketData";
import { PORT_CONNECTOR_DATA } from "../instrumentation-fittings/tube-fittings/port-connectors/portConnectorData";
import { WELD_GAUGE_DATA } from "../instrumentation-fittings/tube-fittings/weld-gauge/weldGaugeData";
import { SGA_DATA } from "../instrumentation-fittings/swivel-gauge-adaptors/components/data";
import { E_FITTINGS } from "../pneumatic-fittings/e-series/hooks/eFittingsData";
import { QUICK_COUPLING_DATA } from "@/src/app/quick-coupling-and-hoses/quick-coupling/components/data";

/* ───────────────────────── families ───────────────────────── */

const IF = "/fittings-tubing/instrumentation-fittings";
const PANAM_LOGO = "https://pblol2.blob.core.windows.net/valvenok-images/brands/panam-logo.png";
const SPAC_LOGO = "https://pblol2.blob.core.windows.net/spac-images/spac-logo.webp";
const SS316: [string, string][] = [["Material", "Stainless steel 316 (SS316)"]];

export const FAMILIES = {
  tube: {
    key: "tube", name: "Tube fittings", noun: "tube fitting", brand: "Panam", brandLogo: PANAM_LOGO,
    typeHref: `${IF}/tube-fittings`, typeLabel: "Tube fittings", listHref: `${IF}/tube-fittings/all`,
    productBase: `${IF}/tube-fittings/products`, category: "Instrumentation Tube Fittings",
    facets: ["Type", "Tube OD", "Thread / end 2", "Units"],
    groups: [
      { slug: "connectors", label: "Connectors, elbows & tees", href: `${IF}/tube-fittings/connectors` },
      { slug: "adapters", label: "Adapters", href: `${IF}/tube-fittings/adapters` },
      { slug: "unions", label: "Unions", href: `${IF}/tube-fittings/unions` },
      { slug: "reducer", label: "Reducers", href: `${IF}/tube-fittings/reducer` },
      { slug: "port-connectors", label: "Port connectors", href: `${IF}/tube-fittings/port-connectors` },
      { slug: "weld-gauge", label: "Weld & gauge connectors", href: `${IF}/tube-fittings/weld-gauge` },
      { slug: "accessories", label: "Plugs, caps, nuts & ferrules", href: `${IF}/tube-fittings/accessories` },
      { slug: "die-electric", label: "Dielectric fittings & gaskets", href: `${IF}/tube-fittings/die-electric` },
    ],
    common: [...SS316, ["Brand", "Panam"]],
  },
  pipe: {
    key: "pipe", name: "Pipe fittings", noun: "pipe fitting", brand: "Panam", brandLogo: PANAM_LOGO,
    typeHref: `${IF}/pipe-fittings`, typeLabel: "Pipe fittings", listHref: `${IF}/pipe-fittings/all`,
    productBase: `${IF}/pipe-fittings/products`, category: "Instrumentation Pipe Fittings",
    facets: ["Type", "End 1", "End 2", "Length"],
    groups: [
      { slug: "nipples-couplings", label: "Nipples & couplings", href: `${IF}/pipe-fittings/nipples-couplings` },
      { slug: "adapters-plugs", label: "Adapters, bushings, plugs & caps", href: `${IF}/pipe-fittings/adapters-plugs` },
      { slug: "elbows", label: "Elbows", href: `${IF}/pipe-fittings/elbows` },
      { slug: "tees-cross", label: "Tees & crosses", href: `${IF}/pipe-fittings/tees-cross` },
      { slug: "unions-connectors", label: "Unions & connectors", href: `${IF}/pipe-fittings/unions-connectors` },
    ],
    common: [...SS316, ["Brand", "Panam"]],
  },
  jic: {
    key: "jic", name: "JIC flare fittings", noun: "JIC fitting", brand: "Panam", brandLogo: PANAM_LOGO,
    typeHref: `${IF}/jic-fittings`, typeLabel: "JIC fittings", listHref: `${IF}/jic-fittings/all`,
    productBase: `${IF}/jic-fittings/products`, category: "JIC 37° Flare Fittings",
    facets: ["Type", "End 1", "End 2"],
    groups: [
      { slug: "connectors", label: "Connectors", href: `${IF}/jic-fittings/connectors` },
      { slug: "unions-swivel", label: "Unions, swivel & bulkhead", href: `${IF}/jic-fittings/unions-swivel` },
      { slug: "adapters-reducers", label: "Reducing adapters & sleeves", href: `${IF}/jic-fittings/adapters-reducers` },
      { slug: "elbows", label: "Elbows", href: `${IF}/jic-fittings/elbows` },
      { slug: "tees", label: "Tees & crosses", href: `${IF}/jic-fittings/tees` },
      { slug: "plugs", label: "Nuts, caps & plugs", href: `${IF}/jic-fittings/plugs` },
    ],
    common: [...SS316, ["Flare angle", "37°"], ["Brand", "Panam"]],
  },
  weld: {
    key: "weld", name: "Weld fittings", noun: "weld fitting", brand: "Panam", brandLogo: PANAM_LOGO,
    typeHref: `${IF}/weld-fittings`, typeLabel: "Weld fittings", listHref: `${IF}/weld-fittings/all`,
    productBase: `${IF}/weld-fittings/products`, category: "Tube Socket Weld Fittings",
    facets: ["Type", "Tube OD", "Thread"],
    groups: [
      { slug: "connectors", label: "Connectors", href: `${IF}/weld-fittings/connectors` },
      { slug: "elbows", label: "Elbows", href: `${IF}/weld-fittings/elbows` },
      { slug: "tees", label: "Tees", href: `${IF}/weld-fittings/tees` },
    ],
    common: [...SS316, ["Brand", "Panam"]],
  },
  sga: {
    key: "sga", name: "Swivel gauge adaptors", noun: "swivel gauge adaptor", brand: "Panam", brandLogo: PANAM_LOGO,
    typeHref: `${IF}/swivel-gauge-adaptors`, typeLabel: "Swivel gauge adaptors", listHref: `${IF}/swivel-gauge-adaptors/products`,
    productBase: `${IF}/swivel-gauge-adaptors/products`, category: "Swivel Gauge Adaptors",
    facets: ["Type", "Inlet", "Outlet"],
    groups: [],
    common: [["Material", "Stainless steel 316"], ["Positioning", "360° swivel"], ["Threads", "Silver-plated, anti-gall"], ["Brand", "Panam"]],
  },
  ap: {
    key: "ap", name: "A-series push-in fittings", noun: "A-series fitting", brand: "SPAC", brandLogo: SPAC_LOGO,
    typeHref: "/fittings-tubing/pneumatic-fittings/a-series", typeLabel: "A-series push-in fittings", listHref: "/fittings-tubing/pneumatic-fittings/a-series/products",
    productBase: "/fittings-tubing/pneumatic-fittings/a-series/products", category: "Pneumatic Push-In Fittings",
    facets: ["Type", "Tube", "Thread"],
    groups: [],
    common: [["Series", "A-series (grey)"], ["Connection", "Push-in"], ["Brand", "SPAC"]],
  },
  ep: {
    key: "ep", name: "E-series push-in fittings", noun: "E-series fitting", brand: "SPAC", brandLogo: SPAC_LOGO,
    typeHref: "/fittings-tubing/pneumatic-fittings/e-series", typeLabel: "E-series push-in fittings", listHref: "/fittings-tubing/pneumatic-fittings/e-series/products",
    productBase: "/fittings-tubing/pneumatic-fittings/e-series/products", category: "Pneumatic Push-In Fittings",
    facets: ["Type", "Tube", "Thread"],
    groups: [],
    common: [["Series", "E-series"], ["Connection", "Push-in"], ["Brand", "SPAC"]],
  },
  ptube: {
    key: "ptube", name: "Pneumatic tubing", noun: "pneumatic tube", brand: "SPAC", brandLogo: SPAC_LOGO,
    typeHref: "/fittings-tubing/pneumatic-tubing", typeLabel: "Pneumatic tubing", listHref: "/fittings-tubing/pneumatic-tubing/products",
    productBase: "/fittings-tubing/pneumatic-tubing/products", category: "Pneumatic Tubing",
    facets: ["Type", "OD × ID", "Colour", "Length"],
    groups: [],
    common: [["Brand", "SPAC"]],
  },
  qc: {
    key: "qc", name: "Hydraulic quick couplings", noun: "quick coupling", brand: "Panam", brandLogo: PANAM_LOGO,
    typeHref: "/quick-coupling-and-hoses", typeLabel: "Quick couplings", listHref: "/quick-coupling-and-hoses/quick-coupling",
    productBase: "/quick-coupling-and-hoses/quick-coupling/products", category: "Hydraulic Quick Couplings",
    facets: ["Series", "Connection", "Type"],
    groups: [],
    common: [["Brand", "Panam"]],
  },
} satisfies Record<string, FamilyConf>;

export type FamilyKey = keyof typeof FAMILIES;

/* ───────────────────────── API fetch (cached) ───────────────────────── */

async function post<T>(path: string): Promise<T[]> {
  try {
    const r = await axiosClient.post(path, {});
    return Array.isArray(r.data) ? (r.data as T[]) : [];
  } catch {
    return [];
  }
}
const cached = <T,>(path: string) =>
  unstable_cache(() => post<T>(path), ["fit-kit", path], { revalidate: 3600, tags: ["fittings"] });

/* ───────────────────────── tube fittings ───────────────────────── */

type ConnRow = { partNumber: string; fittingType: string; tubeOD: string; tubeODUnit: string; threadDimension: string; threadType: string; isPositionable: boolean; hasORingSeal: boolean; imageUrl: string };
type AdapterRow = { partNumber: string; fittingType: string; tubeOD: string; tubeODUnit: string; threadSize: string; threadType: string; imageUrl: string };
type ReducerRow = { partNumber: string; fittingType: string; tubeOD: string; tubeODUnit: string; tubeOD2: string; tubeOD2Unit: string; imageUrl: string };
type UnionRow = { partNumber: string; fittingType: string; tubeOD: string; tubeODUnit: string; tubeOD2: string | null; tubeOD3: string | null; imageUrl: string };

type Raw = Omit<FitModel, "id">;
const units = (u: string) => (u?.toLowerCase().startsWith("metric") ? "Metric" : "Imperial");

async function loadTube(): Promise<FitModel[]> {
  const [conn, adp, red, uni] = await Promise.all([
    cached<ConnRow>("/api/connectors-elbows/filter")(),
    cached<AdapterRow>("/api/adapters/filter")(),
    cached<ReducerRow>("/api/reducers/filter")(),
    cached<UnionRow>("/api/unions/filter")(),
  ]);
  const rows: Raw[] = [];
  for (const r of conn) {
    const od = tubeOD(r.tubeOD, r.tubeODUnit), th = thread(r.threadDimension, r.threadType);
    const extras: [string, string][] = [];
    if (r.isPositionable) extras.push(["Positionable", "Yes"]);
    if (r.hasORingSeal) extras.push(["O-ring seal", "Yes"]);
    rows.push({
      pn: r.partNumber, kind: r.fittingType, group: "connectors", img: r.imageUrl,
      summary: `${r.fittingType}, ${od} tube × ${th}`,
      facets: { Type: r.fittingType, "Tube OD": od, "Thread / end 2": th, Units: units(r.tubeODUnit) },
      specs: [["Fitting type", r.fittingType], ["Tube OD", od], ["Thread", th], ["Thread type", r.threadType === "Flare37" ? "37° flare" : r.threadType], ...extras],
    });
  }
  for (const r of adp) {
    const od = tubeOD(r.tubeOD, r.tubeODUnit), th = thread(r.threadSize, r.threadType);
    rows.push({
      pn: r.partNumber, kind: r.fittingType, group: "adapters", img: r.imageUrl,
      summary: `${r.fittingType}, ${od} tube × ${th}`,
      facets: { Type: r.fittingType, "Tube OD": od, "Thread / end 2": th, Units: units(r.tubeODUnit) },
      specs: [["Fitting type", r.fittingType], ["Tube OD", od], ["Thread", th], ["Thread type", r.threadType]],
    });
  }
  for (const r of red) {
    const a = tubeOD(r.tubeOD, r.tubeODUnit), b = tubeOD(r.tubeOD2, r.tubeOD2Unit);
    rows.push({
      pn: r.partNumber, kind: r.fittingType, group: "reducer", img: r.imageUrl,
      summary: `${r.fittingType}, ${a} × ${b} tube`,
      facets: { Type: r.fittingType, "Tube OD": a, "Thread / end 2": `${b} tube`, Units: units(r.tubeODUnit) },
      specs: [["Fitting type", r.fittingType], ["Tube OD (end 1)", a], ["Tube OD (end 2)", b]],
    });
  }
  for (const r of uni) {
    const a = tubeOD(r.tubeOD, r.tubeODUnit);
    const b = r.tubeOD2 ? tubeOD(r.tubeOD2, r.tubeODUnit) : "";
    const c = r.tubeOD3 ? tubeOD(r.tubeOD3, r.tubeODUnit) : "";
    const sizes = [a, b, c].filter(Boolean).join(" × ");
    rows.push({
      pn: r.partNumber, kind: r.fittingType, group: "unions", img: r.imageUrl,
      summary: `${r.fittingType}, ${sizes} tube`,
      facets: { Type: r.fittingType, "Tube OD": a, "Thread / end 2": b ? `${b} tube` : "Same size", Units: units(r.tubeODUnit) },
      specs: [["Fitting type", r.fittingType], ["Tube OD", a], ...(b ? [["Tube OD (end 2)", b] as [string, string]] : []), ...(c ? [["Tube OD (end 3)", c] as [string, string]] : [])],
    });
  }
  for (const r of PORT_CONNECTOR_DATA) {
    const a = tubeOD(r.tubeOD, r.tubeODUnit), b = r.tubeOD2 ? tubeOD(r.tubeOD2, r.tubeODUnit) : "";
    rows.push({
      pn: r.partNumber, kind: r.fittingType, group: "port-connectors", img: r.imageUrl ?? "",
      summary: `${r.fittingType}, ${b ? `${a} × ${b}` : a} tube`,
      facets: { Type: r.fittingType, "Tube OD": a, "Thread / end 2": b ? `${b} tube` : "Same size", Units: units(r.tubeODUnit) },
      specs: [["Fitting type", r.fittingType], ["Tube OD", a], ...(b ? [["Tube OD (end 2)", b] as [string, string]] : [])],
    });
  }
  for (const r of WELD_GAUGE_DATA) {
    const a = tubeOD(r.tubeOD, r.tubeODUnit);
    const end = r.pipeSize ? `${inch(r.pipeSize)} pipe` : r.threadSize ? thread(r.threadSize, r.threadType) : "";
    rows.push({
      pn: r.partNumber, kind: r.fittingType, group: "weld-gauge", img: r.imageUrl ?? "",
      summary: `${r.fittingType}, ${a} tube${end ? ` × ${end}` : ""}`,
      facets: { Type: r.fittingType, "Tube OD": a, "Thread / end 2": end || "–", Units: units(r.tubeODUnit) },
      specs: [["Fitting type", r.fittingType], ["Tube OD", a], ...(r.pipeSize ? [["Pipe size", inch(r.pipeSize)] as [string, string]] : []), ...(r.threadSize ? [["Thread", thread(r.threadSize, r.threadType)] as [string, string]] : [])],
    });
  }
  for (const r of ACCESSORY_DATA) {
    const a = tubeOD(r.tubeOD, r.tubeODUnit);
    rows.push({
      pn: r.partNumber, kind: r.fittingType, group: "accessories", img: r.imageUrl,
      summary: `${r.fittingType}, ${a} tube`,
      facets: { Type: r.fittingType, "Tube OD": a, "Thread / end 2": "–", Units: units(r.tubeODUnit) },
      specs: [["Fitting type", r.fittingType], ["Tube OD", a], ...(r.tubeID ? [["Tube ID", tubeOD(r.tubeID, r.tubeODUnit)] as [string, string]] : [])],
    });
  }
  for (const r of DIELECTRIC_DATA) {
    const a = tubeOD(r.tubeOD, r.tubeODUnit);
    const kind = `Dielectric ${r.fittingType.toLowerCase()}`;
    rows.push({
      pn: r.partNumber, kind, group: "die-electric", img: r.imageUrl,
      summary: `${kind}, ${a} tube${r.pipeNPT ? ` × ${r.pipeNPT} NPT` : ""}`,
      facets: { Type: kind, "Tube OD": a, "Thread / end 2": r.pipeNPT ? `${r.pipeNPT} NPT` : "Same size", Units: units(r.tubeODUnit) },
      specs: [["Fitting type", kind], ["Tube OD", a], ...(r.pipeNPT ? [["Thread", `${r.pipeNPT} NPT`] as [string, string]] : [])],
    });
  }
  for (const r of GASKET_DATA) {
    const s = r.threadUnit === "Metric" ? r.threadSize : inch(r.threadSize);
    rows.push({
      pn: r.partNumber, kind: "Gasket", group: "die-electric", img: r.imageUrl,
      summary: `${r.gasketType} gasket, ${s} thread`,
      facets: { Type: "Gasket", "Tube OD": "–", "Thread / end 2": s, Units: r.threadUnit },
      specs: [["Gasket type", r.gasketType], ["Thread size", s], ...(r.carbonSteelPN ? [["Carbon steel part number", r.carbonSteelPN] as [string, string]] : [])],
    });
  }
  return withIds(rows, (r) => JSON.stringify([r.kind, r.facets, r.specs]));
}

/* ───────────────────────── pipe / JIC / weld ───────────────────────── */

const PIPE_LABEL: Record<string, string> = {
  HN: "Hex nipple", BHU: "Bulkhead union", SC: "Swivel connector", SU: "Swivel union", HRN: "Hex reducing nipple", HLN: "Hex long nipple",
  CN: "Close nipple", LPN: "Long pipe nipple", HC: "Hex coupling", RHC: "Reducing hex coupling", A: "Adapter", RA: "Reducing adapter",
  RB: "Reducing bushing", HP: "Hex plug", HHP: "Hollow hex plug", PC: "Pipe cap", U: "Union", FE: "Female elbow", ME: "Male elbow",
  UE: "Union elbow", SE: "Street elbow", FT: "Female tee", MT: "Male tee", FBT: "Female branch tee", FRT: "Female run tee",
  ST: "Street tee", BT: "Branch tee", RT: "Run tee", UT: "Union tee", C: "Cross",
};
const PIPE_GROUP: Record<string, string[]> = {
  "nipples-couplings": ["HN", "HLN", "HRN", "CN", "LPN", "HC", "RHC"],
  "adapters-plugs": ["A", "RA", "RB", "HP", "HHP", "PC"],
  elbows: ["FE", "ME", "SE"],
  "tees-cross": ["FT", "MT", "FBT", "FRT", "ST", "BT", "RT", "UT", "C"],
  "unions-connectors": ["U", "BHU", "SU", "SC", "UE"],
};
const JIC_LABEL: Record<string, string> = {
  MC: "Male connector", FC: "Female connector", U: "Union", UL: "Large hex union", SU: "Swivel union", RA: "Reducing adapter", S: "Sleeve",
  BU: "Bulkhead union", BLN: "Bulkhead lock nut", N: "Nut", TC: "Tube cap", TCA: "Tube cap assembly", TP: "Tube plug", ME: "Male elbow",
  AME: "Adjustable male elbow", LME: "45° male elbow", FE: "Female elbow", UE: "Union elbow", MBT: "Male branch tee", AMBT: "Adjustable male branch tee",
  MRT: "Male run tee", FBT: "Female branch tee", FRT: "Female run tee", UT: "Union tee", SRT: "Swivel run tee", SBT: "Swivel branch tee", UC: "Union cross",
};
const JIC_GROUP: Record<string, string[]> = {
  connectors: ["MC", "FC"],
  "unions-swivel": ["U", "UL", "SU", "BU", "BLN"],
  "adapters-reducers": ["RA", "S"],
  elbows: ["ME", "AME", "LME", "FE", "UE"],
  tees: ["MBT", "AMBT", "MRT", "FBT", "FRT", "UT", "SRT", "SBT", "UC"],
  plugs: ["N", "TC", "TCA", "TP"],
};
const WELD_LABEL: Record<string, string> = { MC: "Male connector", FC: "Female connector", ME: "Male elbow", FE: "Female elbow", PMRT: "Male run tee", PMBT: "Male branch tee" };
const WELD_GROUP: Record<string, string[]> = { connectors: ["MC", "FC"], elbows: ["ME", "FE"], tees: ["PMRT", "PMBT"] };

const groupOf = (map: Record<string, string[]>, code: string) => Object.keys(map).find((g) => map[g].includes(code)) ?? "other";

type PipeRow = { partNo: string; fittingType: string; p1Size: string; p1Type: string; p2Size: string | null; p2Type: string | null; lengthVariant: string | null; imageUrl: string };
type JicRow = { partNo: string; fittingType: string; p1Size: string; p1Type: string; p2Size: string | null; p2Type: string | null; imageUrl: string };
type WeldRow = { partNo: string; fittingType: string; p1Size: string; p1Type: string; p1Unit: string; p2Size: string; p2Type: string; imageUrl: string };

async function loadPipe(): Promise<FitModel[]> {
  const data = await cached<PipeRow>("/api/fittings/pipe-fittings/filter")();
  const rows: Raw[] = data.map((r) => {
    const kind = PIPE_LABEL[r.fittingType] ?? r.fittingType;
    const e1 = thread(r.p1Size, r.p1Type), e2 = r.p2Size ? thread(r.p2Size, r.p2Type) : "";
    return {
      pn: r.partNo, kind, group: groupOf(PIPE_GROUP, r.fittingType), img: r.imageUrl,
      summary: `${kind}, ${e1}${e2 ? ` × ${e2}` : ""}${r.lengthVariant ? `, length ${r.lengthVariant}` : ""}`,
      facets: { Type: kind, "End 1": e1, "End 2": e2 || "–", Length: r.lengthVariant ?? "–" },
      specs: [["Fitting type", `${kind} (${r.fittingType})`], ["End 1", e1], ...(e2 ? [["End 2", e2] as [string, string]] : []), ...(r.lengthVariant ? [["Length variant", r.lengthVariant] as [string, string]] : [])],
    };
  });
  return withIds(rows, (r) => JSON.stringify([r.kind, r.facets]));
}

async function loadJic(): Promise<FitModel[]> {
  const data = await cached<JicRow>("/api/jic-products/filter")();
  const rows: Raw[] = data.map((r) => {
    const kind = JIC_LABEL[r.fittingType] ?? r.fittingType;
    const e1 = thread(r.p1Size, r.p1Type), e2 = r.p2Size ? thread(r.p2Size, r.p2Type) : "";
    return {
      pn: r.partNo, kind, group: groupOf(JIC_GROUP, r.fittingType), img: r.imageUrl,
      summary: `${kind}, ${e1}${e2 ? ` × ${e2}` : ""}`,
      facets: { Type: kind, "End 1": e1, "End 2": e2 || "–" },
      specs: [["Fitting type", `${kind} (${r.fittingType})`], ["End 1", e1], ...(e2 ? [["End 2", e2] as [string, string]] : [])],
    };
  });
  return withIds(rows, (r) => JSON.stringify([r.kind, r.facets]));
}

async function loadWeld(): Promise<FitModel[]> {
  const data = await cached<WeldRow>("/api/weld-fittings/filter")();
  const rows: Raw[] = data.map((r) => {
    const kind = WELD_LABEL[r.fittingType] ?? r.fittingType;
    const od = r.p1Unit === "mm" ? `${r.p1Size} mm` : inch(r.p1Size);
    const weld = THREAD[r.p1Type] ?? r.p1Type;
    const th = thread(r.p2Size, r.p2Type);
    return {
      pn: r.partNo, kind, group: groupOf(WELD_GROUP, r.fittingType), img: r.imageUrl,
      summary: `${kind}, ${od} ${weld.toLowerCase()} × ${th}`,
      facets: { Type: kind, "Tube OD": od, Thread: th },
      specs: [["Fitting type", kind], ["Weld end", `${od} ${weld.toLowerCase()}`], ["Thread end", th]],
    };
  });
  return withIds(rows, (r) => JSON.stringify([r.kind, r.facets]));
}

/* ───────────────────────── swivel gauge adaptors ───────────────────────── */

function loadSga(): FitModel[] {
  const rows: Raw[] = SGA_DATA.map((r) => {
    const kind = r.type.startsWith("Type M") ? "Type M, metal-to-metal" : "Type S, soft sealing";
    return {
      pn: r.partNumber, kind, group: "", img: r.imageUrl ?? "",
      summary: `Swivel gauge adaptor, ${kind.toLowerCase()}, ${r.inlet} × ${r.outlet}`,
      facets: { Type: kind, Inlet: r.inlet, Outlet: r.outlet },
      specs: [["Type", r.type], ["Inlet", r.inlet], ["Outlet", r.outlet], ["Length L", `${r.length} mm`], ["Width W", r.width], ["Nut across flats", r.nutAcrossFlats], ["Cap across flats", r.capAcrossFlats]],
    };
  });
  return withIds(rows, (r) => r.summary);
}

/* ───────────────────────── pneumatic ───────────────────────── */

type ApRow = { partNumber: string; description: string; fittingType: string; fittingTypeDescription: string; tubeSize: number; threadSize: string; threadSizeDescription: string; imageUrl: string; price: number };
type PTubeRow = { partNumber: string; description: string; tubingType: string; od: number; innerDiameter: number; color: string; rollLength: number; hasConnector: boolean; connectorSpec: string | null; price: number; imageUrl: string };

const E_IMG = "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/e-series.webp";
const TUBE_TYPE: Record<string, string> = { POLYURETHANE: "Polyurethane tube", RECOIL: "Recoil hose", ANTI_SPARK: "Anti-spark tube", ANTI_SPARK_RECOIL: "Anti-spark recoil hose", ACCESSORY: "Accessory" };
const COLOUR: Record<string, string> = { BLU: "Blue", YEL: "Yellow", BLK: "Black", GRN: "Green", RED: "Red", TRP: "Transparent", TBU: "Transparent blue", MWH: "Metallic white", TRD: "Transparent red" };

async function loadAp(): Promise<FitModel[]> {
  const data = await cached<ApRow>("/api/pneumatics/fittings/ap/filter")();
  const rows: Raw[] = data.map((r) => {
    const th = r.threadSizeDescription === "N/A" ? "" : r.threadSizeDescription;
    return {
      pn: r.partNumber, kind: r.fittingTypeDescription, group: "", img: r.imageUrl,
      summary: `${r.fittingTypeDescription}, ${r.tubeSize} mm tube${th ? ` × ${th}` : ""}`,
      facets: { Type: r.fittingTypeDescription, Tube: `${r.tubeSize} mm`, Thread: th || "–" },
      specs: [["Fitting type", r.fittingTypeDescription], ["Tube OD", `${r.tubeSize} mm`], ...(th ? [["Thread", th] as [string, string]] : []), ["Catalogue description", r.description]],
      price: Number(r.price) || undefined,
    };
  });
  return withIds(rows, (r) => r.summary);
}

function loadEp(): FitModel[] {
  const rows: Raw[] = E_FITTINGS.map((r) => {
    const tube = r.tubeSize ? `${r.tubeSize} mm` : "";
    return {
      pn: r.partNumber, kind: r.fittingType, group: "", img: E_IMG,
      summary: r.description,
      facets: { Type: r.fittingType, Tube: tube || "–", Thread: r.threadSize ?? "–" },
      specs: [["Fitting type", r.fittingType], ...(tube ? [["Tube OD", tube] as [string, string]] : []), ...(r.threadSize ? [["Thread", r.threadSize] as [string, string]] : []), ["Catalogue description", r.description]],
      price: r.price || undefined,
    };
  });
  return withIds(rows, (r) => r.summary);
}

async function loadPTube(): Promise<FitModel[]> {
  const data = await cached<PTubeRow>("/api/pneumatics/tubing/filter")();
  const rows: Raw[] = data.map((r) => {
    const kind = TUBE_TYPE[r.tubingType] ?? r.tubingType;
    const acc = r.tubingType === "ACCESSORY";
    const size = acc ? "–" : `${r.od} × ${r.innerDiameter} mm`;
    const colour = COLOUR[r.color] ?? r.color;
    const len = acc ? "–" : `${r.rollLength} m`;
    return {
      pn: r.partNumber, kind, group: "", img: r.imageUrl,
      summary: r.description,
      facets: { Type: kind, "OD × ID": size, Colour: acc ? "–" : colour, Length: len },
      specs: acc
        ? [["Type", kind], ["Catalogue description", r.description]]
        : [["Type", kind], ["Outside diameter", `${r.od} mm`], ["Inside diameter", `${r.innerDiameter} mm`], ["Colour", colour], ["Length", `${r.rollLength} m`], ...(r.connectorSpec ? [["Connector", r.connectorSpec] as [string, string]] : []), ["Catalogue description", r.description]],
      price: Number(r.price) || undefined,
    };
  });
  return withIds(rows, (r) => r.summary);
}

/* ───────────────────────── quick couplings ───────────────────────── */

function loadQc(): FitModel[] {
  const rows: Raw[] = QUICK_COUPLING_DATA.map((r) => ({
    pn: r.partNumber, kind: r.type, group: "", img: r.imageUrl ?? "",
    summary: `${r.series} quick coupling ${r.type.toLowerCase()}, ${r.bodyMaterial.toLowerCase()}, ${r.connectionType}`,
    facets: { Series: r.series, Connection: r.connectionType, Type: r.type },
    specs: [["Series", r.series], ["Type", r.type], ["Connection", r.connectionType], ["Body material", r.bodyMaterial]],
  }));
  return withIds(rows, (r) => r.summary);
}

/* ───────────────────────── entry points ───────────────────────── */

const LOADERS: Record<FamilyKey, () => Promise<FitModel[]> | FitModel[]> = {
  tube: loadTube, pipe: loadPipe, jic: loadJic, weld: loadWeld, sga: loadSga, ap: loadAp, ep: loadEp, ptube: loadPTube, qc: loadQc,
};

export async function loadFamily(key: FamilyKey): Promise<FitModel[]> {
  return LOADERS[key]();
}

/** Families whose data lives in this repo, so every product page can be built ahead */
export const STATIC_FAMILIES: FamilyKey[] = ["sga", "ep", "qc"];
