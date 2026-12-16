// Panam PDBB double block & bleed valves and 2/3/5-valve manifolds as product
// pages, built from the data files in /dbb-manifolds. Figures as printed there.

import { DBB_FXF_DATA } from "@/src/app/dbb-manifolds/double-block-and-bleed-valves/flange-to-flange/components/data";
import { DBB_FXP_DATA } from "@/src/app/dbb-manifolds/double-block-and-bleed-valves/flange-to-pipe/components/data";
import { DBB_PXP_DATA } from "@/src/app/dbb-manifolds/double-block-and-bleed-valves/pipe-to-pipe/components/data";
import { MANIFOLDS_DATA } from "@/src/app/dbb-manifolds/manifolds/2VM/hooks/manifoldData";
import { MANIFOLDS_3VM_DATA } from "@/src/app/dbb-manifolds/manifolds/3VM/hooks/manifold3vmData";
import { MANIFOLDS_5VM_DATA } from "@/src/app/dbb-manifolds/manifolds/5VM/hooks/Manifold5vmdata";
import type { Model } from "../types";
import { barPsi, psiOf, ON_REQUEST } from "../units";

const DBB = "/dbb-manifolds/double-block-and-bleed-valves";
const MAN = "/dbb-manifolds/manifolds";

// "150" → "Class 150"; PN classes stay as they are
const cls = (p: string) => (/^\d+$/.test(p) ? `Class ${p}` : p);
const lc = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();
const sentence = (s: string) => s.replace(/(?<=\S)\s+([A-Z][a-z]+)/g, (_, w: string) => ` ${w.toLowerCase()}`);

export const DBB_TYPES = {
  fxf: { name: "Flange to flange", href: `${DBB}/flange-to-flange`, image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/dbb-fxf.webp" },
  fxp: { name: "Flange to pipe", href: `${DBB}/flange-to-pipe`, image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/dbb-fxp.webp" },
  pxp: { name: "Pipe to pipe", href: `${DBB}/pipe-to-pipe`, image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/dbb-pxp.webp" },
} as const;

type Flanged = (typeof DBB_FXF_DATA)[number] | (typeof DBB_FXP_DATA)[number];

function flanged(kind: "fxf" | "fxp", r: Flanged): Model {
  const t = DBB_TYPES[kind];
  const pressure = cls(r.pressureClass);
  const inlet = `${r.inletSize} ${pressure} ${r.flangeType}`;
  const outlet = kind === "fxf" ? `${r.outlet === "Same as Inlet" ? "Flange, as inlet" : sentence(r.outlet)}` : sentence(r.outlet);
  const opts = r.options.length ? r.options.join(", ") : "Standard";
  return {
    id: r.partNumber, partNumber: r.partNumber, series: `DBB ${t.name.toLowerCase()}`, href: `${t.href}/${encodeURIComponent(r.partNumber)}`,
    listHref: `${t.href}/products`, listLabel: `All ${t.name.toLowerCase()} DBB valves`,
    name: `Panam PDBB double block & bleed valve, ${t.name.toLowerCase()}, ${r.configuration.toLowerCase()}, ${r.inletSize.toLowerCase()} ${pressure} ${r.flangeType}`,
    summary: `${r.constructionType === "Integral" ? "An" : "A"} ${r.constructionType.toLowerCase()} ${r.configuration.toLowerCase()} double block and bleed valve in 316 stainless steel with a ${r.boreSize} bore, ${inlet} inlet and ${r.vent} vent. The final rating depends on the configuration, so it is confirmed on your quote.`,
    image: r.imageUrl ?? t.image, badge: pressure, category: "Double Block & Bleed Valves", noun: "double block & bleed valve",
    cols: [r.constructionType, r.configuration, r.boreSize, r.inletSize, pressure, r.flangeType, sentence(r.outlet)],
    filters: { construction: r.constructionType, configuration: r.configuration, bore: r.boreSize, inlet: r.inletSize, pressure, face: r.flangeType, option: r.options[0] ?? "Standard" },
    facts: [["Class", pressure], ["Bore", r.boreSize], ["Inlet", r.inletSize], ["Valves", r.configuration]],
    specs: [
      ["Part number", r.partNumber], ["Connection", t.name], ["Construction", r.constructionType], ["Valve arrangement", r.configuration],
      ["Bore", r.boreSize], ["Inlet", inlet], ["Pressure class", pressure], ["Flange face", r.flangeType], ["Outlet", outlet], ["Vent", r.vent],
      ["Seal", r.sealMaterial], ["Seat", r.seatMaterial], ["Body material", "316 stainless steel"], ["Options", opts],
    ],
    note: "Pressure class is the flange class. The valve's own rating depends on the configuration and seat material, so it is confirmed at quotation.",
  };
}

export const DBB_FXF_MODELS: Model[] = DBB_FXF_DATA.map((r) => flanged("fxf", r));
export const DBB_FXP_MODELS: Model[] = DBB_FXP_DATA.map((r) => flanged("fxp", r));

export const DBB_PXP_MODELS: Model[] = DBB_PXP_DATA.map((r) => {
  const t = DBB_TYPES.pxp;
  const inlet = `${r.inletSize.replace(" Thread", "")} ${r.inletType}`;
  const opts = r.options.length ? r.options.join(", ") : "Standard";
  return {
    id: r.partNumber, partNumber: r.partNumber, series: "DBB pipe to pipe", href: `${t.href}/${encodeURIComponent(r.partNumber)}`,
    listHref: `${t.href}/products`, listLabel: "All pipe to pipe DBB valves",
    name: `Panam PDBB double block & bleed valve, pipe to pipe, ${r.configuration.toLowerCase()}, ${inlet}`,
    summary: `A threaded ${r.configuration.toLowerCase()} double block and bleed valve in 316 stainless steel with a ${r.boreSize} bore, ${inlet} inlet, ${sentence(r.outlet)} outlet and ${r.vent} vent. Threaded DBB valves are rated on request, so the working pressure is confirmed on your quote.`,
    image: r.imageUrl ?? t.image, badge: "Threaded ends", category: "Double Block & Bleed Valves", noun: "double block & bleed valve",
    cols: [r.configuration, r.boreSize, inlet, sentence(r.outlet), r.vent, ON_REQUEST],
    filters: { configuration: r.configuration, bore: r.boreSize, inlet, outlet: sentence(r.outlet), option: r.options[0] ?? "Standard" },
    facts: [["Pressure", ON_REQUEST], ["Bore", r.boreSize], ["Inlet", inlet], ["Valves", r.configuration]],
    specs: [
      ["Part number", r.partNumber], ["Connection", "Pipe to pipe (threaded)"], ["Valve arrangement", r.configuration], ["Bore", r.boreSize],
      ["Inlet", inlet], ["Outlet", sentence(r.outlet)], ["Vent", r.vent], ["Seal", r.sealMaterial], ["Seat", r.seatMaterial],
      ["Working pressure", ON_REQUEST], ["Body material", "316 stainless steel"], ["Options", opts],
    ],
  };
});

/* ── Manifolds ───────────────────────────────────────────── */

export const MANIFOLD_TYPES = {
  "2VM": { name: "2-valve manifold", href: `${MAN}/2VM`, image: "https://pblol2.blob.core.windows.net/panam-images/products/valve-manifolds/2VM/2VM-1.jpg" },
  "3VM": { name: "3-valve manifold", href: `${MAN}/3VM`, image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/3vm-cover.webp" },
  "5VM": { name: "5-valve manifold", href: `${MAN}/5VM`, image: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/5vm-cover.webp" },
} as const;

const MATERIAL: Record<string, string> = {
  SS: "316 stainless steel", CS: "Carbon steel", MO: "Monel 400", HC: "Hastelloy C-276", DSS: "Duplex S32205",
  SDSS: "Super duplex S32750", "6MO": "Super duplex S31254" /* as printed in the 2VM data; S31254 is usually called 6Mo, see report */, INC625: "Inconel 625", INC825: "Inconel 825",
};

type AnyManifold = {
  partNumber: string; connectionSize: string; connectionType: string; mounting: string; maxPressure: string; specialService: string[]; imageUrl?: string;
  material?: string; configuration?: string; drainHoleSize?: string;
};

function manifold(kind: keyof typeof MANIFOLD_TYPES, r: AnyManifold): Model {
  const t = MANIFOLD_TYPES[kind];
  const p = psiOf(r.maxPressure);
  const psi = p ? barPsi(p) : ON_REQUEST;
  const mat = MATERIAL[r.material ?? "SS"] ?? r.material ?? "316 stainless steel";
  const mount = lc(r.mounting.replace(/-/g, " "));
  const opts = r.specialService.length ? r.specialService.join(", ") : "Standard";
  const third = kind === "2VM" ? (r.configuration ?? "—") : (r.drainHoleSize ?? "—");
  return {
    id: r.partNumber, partNumber: r.partNumber, series: t.name, href: `${t.href}/${encodeURIComponent(r.partNumber)}`,
    listHref: `${t.href}/products`, listLabel: `All ${t.name}s`,
    name: `Panam ${t.name}, ${r.connectionSize} ${r.connectionType.toLowerCase()}, ${mount.toLowerCase()}${kind === "2VM" && r.configuration ? `, ${r.configuration}` : ""}`,
    summary: `A ${t.name} in ${mat} for instrument isolation${kind === "2VM" ? " and venting" : kind === "3VM" ? ", equalising and venting on differential pressure transmitters" : ", equalising, venting and calibration on differential pressure transmitters"}, rated to ${psi}. ${mount} mounting with ${r.connectionSize} ${r.connectionType.toLowerCase()} connections.`,
    image: r.imageUrl ?? t.image, badge: psi, category: "Instrument Manifolds", noun: t.name,
    cols: [mat, r.connectionSize, r.connectionType, mount, third, psi],
    filters: { material: mat, size: r.connectionSize, type: r.connectionType, mounting: mount, ...(kind === "2VM" ? { config: r.configuration ?? "" } : { drain: r.drainHoleSize ?? "" }), pressure: psi },
    facts: [["Pressure", psi], ["Size", r.connectionSize], ["Mounting", mount], ["Material", mat]],
    specs: [
      ["Part number", r.partNumber], ["Type", t.name], ["Body material", mat], ["Connection size", r.connectionSize], ["Connection type", r.connectionType],
      ["Mounting", mount], ...(kind === "2VM" ? [["Configuration", r.configuration ?? "—"] as [string, string]] : [["Drain / vent", r.drainHoleSize ?? "—"] as [string, string]]),
      ["Maximum working pressure", psi], ["Options", opts],
    ],
  };
}

export const M2_MODELS: Model[] = MANIFOLDS_DATA.map((r) => manifold("2VM", r));
export const M3_MODELS: Model[] = MANIFOLDS_3VM_DATA.map((r) => manifold("3VM", r));
// The 5VM data file lists two part numbers twice; the first entry is used
const firstOnly = <T extends { partNumber: string }>(rows: T[]) => rows.filter((r, i) => rows.findIndex((x) => x.partNumber === r.partNumber) === i);
export const M5_MODELS: Model[] = firstOnly(MANIFOLDS_5VM_DATA).map((r) => manifold("5VM", r));
