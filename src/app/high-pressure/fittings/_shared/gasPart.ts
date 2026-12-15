// Product page props, metadata and Product JSON-LD for one Youngdo gas / cylinder valve
// (hydrogen, LPG, industrial gas). Only the catalogue fields of the row are used, as printed;
// pressures lead with bar and keep the catalogue figure in brackets.
import type { Metadata } from "next";
import type { PartDetailProps } from "./PartDetail";
import { partMetadata } from "./partNames";
import { withBar } from "@/src/app/hydrogen-cryogenic/industrial-gas/units";

export type GasRow = {
  id: string;
  model: string;
  /** Series (hydrogen, LPG) or catalogue group (industrial gas) */
  group: string;
  inletThreads: string;
  outletThreads: string;
  workingPressure: string;
  fuseMetalTemp?: string;
  glassBulbTemp?: string;
  burstDiscPressure?: string;
  springWorkingPressure?: string;
  standard: string;
  certification: string;
  image: string;
};

export type GasCfg = {
  /** Model list path; part pages are `${base}/${id}` */
  base: string;
  /** Singular, e.g. "hydrogen cylinder valve" */
  noun: string;
  /** Label for `group` in the spec table, e.g. "Series" or "Category" */
  groupLabel: string;
  category: string;
  categoryId: string;
  guide: PartDetailProps["guide"];
  listLabel: string;
};

const NA = (v?: string) => !v || /^n\/?a$/i.test(v.trim()) || v.trim() === "-" || v.trim() === "—";
const KOREAN: Record<string, string> = { "국토교통부 고시": "Korean MOLIT notice (국토교통부 고시)" };
const std = (s: string) => Object.entries(KOREAN).reduce((a, [k, v]) => a.replace(k, v), s);
/** "70.0 MPa / 35.0 MPa" -> "700 bar (70.0 MPa) / 350 bar (35.0 MPa)" */
export const gasPressure = (raw: string) => raw.split(" / ").map((p) => withBar(p.trim())).join(" / ");
/** Short pressure for titles: "700 / 350 bar" */
const shortBar = (raw: string) => {
  const bars = raw.split(" / ").map((p) => withBar(p.trim()).match(/^([\d.,–\s]+) bar/)?.[1]?.trim()).filter(Boolean);
  return bars.length ? `${bars.join(" / ")} bar` : "";
};
const cap = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

export function gasSpecs(r: GasRow, c: GasCfg): [string, string][] {
  const rows: [string, string | undefined][] = [
    ["Model", r.model], ["Brand", "Youngdo"], [c.groupLabel, r.group], ["Working pressure", gasPressure(r.workingPressure)],
    ["Inlet thread", r.inletThreads], ["Outlet thread", r.outletThreads],
    ["Fuse metal temperature", r.fuseMetalTemp], ["Glass bulb temperature", r.glassBulbTemp],
    ["Burst disc pressure", r.burstDiscPressure && gasPressure(r.burstDiscPressure)], ["Spring working pressure", r.springWorkingPressure && gasPressure(r.springWorkingPressure)],
    ["Standard (as listed by Youngdo)", std(r.standard)], ["Approvals (as listed by Youngdo)", r.certification],
  ];
  return rows.filter(([, v]) => !NA(v)) as [string, string][];
}

const label = (r: GasRow, c: GasCfg) => `${r.model} ${cap(c.noun)}`;
const name = (r: GasRow, c: GasCfg) => { const b = shortBar(r.workingPressure); return b ? `${label(r, c)}, ${b}` : label(r, c); };
const desc = (r: GasRow, c: GasCfg) =>
  `Youngdo ${r.model} ${c.noun}: inlet ${r.inletThreads}, outlet ${r.outletThreads}, working pressure ${gasPressure(r.workingPressure)}.`;

export const gasMetadata = (r: GasRow, c: GasCfg): Metadata =>
  partMetadata({ path: `${c.base}/${r.id}`, image: r.image, titles: [name(r, c), label(r, c), `${r.model} Youngdo Valve`], description: `${desc(r, c)} Quote from our UK team.` });

export const gasJsonLd = (r: GasRow, c: GasCfg) => ({
  path: `${c.base}/${r.id}`, name: name(r, c), partNumber: r.model, brand: "Youngdo", image: r.image, description: desc(r, c), category: c.category, specs: gasSpecs(r, c),
});

export function gasProps(r: GasRow, c: GasCfg, pool: GasRow[]): PartDetailProps {
  const same = pool.filter((x) => x.id !== r.id && x.group === r.group);
  const others = pool.filter((x) => x.id !== r.id && x.group !== r.group);
  return {
    partNumber: r.model,
    name: name(r, c),
    brand: "Youngdo",
    imageUrl: r.image,
    eyebrow: `${r.group} · Youngdo`,
    badge: shortBar(r.workingPressure) || undefined,
    intro: `The ${r.model} is a Youngdo ${c.noun} with a ${r.inletThreads} inlet and ${r.outletThreads} outlet, for a working pressure of ${gasPressure(r.workingPressure)}. Figures are as printed in the Youngdo catalogue. Request a quote for price and lead time, or ask our UK team to confirm the approvals your application needs.`,
    keyFacts: [
      ["Pressure", shortBar(r.workingPressure) || r.workingPressure],
      ["Inlet", r.inletThreads],
      ["Outlet", r.outletThreads],
      [c.groupLabel, r.group],
    ],
    specs: gasSpecs(r, c),
    specNote: "As printed in the Youngdo catalogue",
    back: { href: c.base, label: c.listLabel },
    guide: c.guide,
    related: [...same, ...others].slice(0, 4).map((x) => ({ href: `${c.base}/${x.id}`, code: x.model, sub: `${x.group} · ${shortBar(x.workingPressure) || x.workingPressure}`, imageUrl: x.image })),
    relatedTitle: `More Youngdo ${c.noun}s`,
    relatedAll: { href: c.base, label: `All ${pool.length} models` },
    rfq: { category: c.category, categoryId: c.categoryId, subCategory: r.group },
    path: `${c.base}/${r.id}`,
  };
}
