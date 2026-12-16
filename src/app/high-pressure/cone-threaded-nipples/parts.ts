// Cone & threaded nipples: model-list rows and part-page props, from HP_NIPPLE_DATA only.
import type { Metadata } from "next";
import type { HPNeedleValveDTO } from "@/src/app/high-pressure/valves/needle-valves/hooks/hpNeedleValveData";
import type { PartDetailProps } from "@/src/app/high-pressure/fittings/_shared/PartDetail";
import { barOnly, barPsi, partMetadata } from "@/src/app/high-pressure/fittings/_shared/partNames";
import { HP_NIPPLE_DATA, type HPNippleDTO } from "./hooks/hpNippleData";

export const BASE = "/high-pressure/cone-threaded-nipples";
export const findNipple = (id: string) => HP_NIPPLE_DATA.find((n) => n.partNumber === decodeURIComponent(id));

// "MP Cone & Thread (4MF)" -> "MP"; '2.75" (69.85)' -> '2.75" (69.85 mm)'
const cls = (n: HPNippleDTO) => n.connectionType.slice(0, 2);
const mm = (s: string) => s.replace(/\(([\d.]+)\)/, "($1 mm)");
const inch = (s: string) => s.split(" ")[0];
const label = (n: HPNippleDTO) => `${n.partNumber} ${cls(n)} Cone & Thread Nipple, ${n.tubeOD} × ${inch(n.length)}`;
export const nippleName = (n: HPNippleDTO) => `${label(n)}, ${barPsi(n.pressurePsi)}`;

export const nippleRows = (): HPNeedleValveDTO[] =>
  HP_NIPPLE_DATA.map((n) => ({
    id: n.partNumber, partNumber: n.partNumber, brand: "Panam", series: `${cls(n)} cone & thread`, pressureRating: barPsi(n.pressurePsi), pressurePsi: n.pressurePsi,
    material: n.material, connectionSize: n.tubeOD, connectionType: n.connectionType, configuration: mm(n.length), imageUrl: n.imageUrl,
    description: `Panam ${cls(n)} cone & thread nipple ${n.partNumber}, ${n.tubeOD} OD, ${mm(n.length)} long, ${n.material}, ${barPsi(n.pressurePsi)}.`,
  }));

export const nippleSpecs = (n: HPNippleDTO): [string, string][] => [
  ["Part number", n.partNumber], ["Brand", "Panam"], ["Type", `${cls(n)} cone & threaded nipple`], ["Working pressure", barPsi(n.pressurePsi)],
  ["Material", n.material], ["Connection (both ends)", n.connectionType], ["Tube OD", n.tubeOD], ["Tube ID", mm(n.tubeID)], ["Length", mm(n.length)],
];

const desc = (n: HPNippleDTO) => `Panam ${cls(n)} cone & threaded nipple ${n.partNumber}: ${n.tubeOD} OD, ${mm(n.tubeID)} ID, ${mm(n.length)} long, ${n.material}, rated to ${barPsi(n.pressurePsi)}.`;

export const nippleMetadata = (n: HPNippleDTO): Metadata =>
  partMetadata({ path: `${BASE}/${n.partNumber}`, image: n.imageUrl, titles: [`${label(n)}, ${barOnly(n.pressurePsi)}`, label(n), `${n.partNumber} Cone & Thread Nipple`], description: `${desc(n)} Quote from our UK team.` });

export const nippleJsonLd = (n: HPNippleDTO) => ({
  path: `${BASE}/${n.partNumber}`, name: nippleName(n), partNumber: n.partNumber, brand: "Panam", image: n.imageUrl, description: desc(n), category: "High Pressure Cone & Threaded Nipples", specs: nippleSpecs(n),
});

export function nippleProps(n: HPNippleDTO): PartDetailProps {
  const same = HP_NIPPLE_DATA.filter((x) => x.partNumber !== n.partNumber && x.connectionType === n.connectionType);
  return {
    partNumber: n.partNumber, name: nippleName(n), brand: "Panam", imageUrl: n.imageUrl,
    eyebrow: `${cls(n)} cone & threaded nipple · Panam`, badge: barOnly(n.pressurePsi),
    intro: `The ${n.partNumber} is a Panam ${cls(n)} cone & threaded nipple in ${n.material}: ${n.tubeOD} OD, ${mm(n.tubeID)} bore and ${mm(n.length)} long, cone and threaded at both ends (${n.connectionType}), rated to ${barPsi(n.pressurePsi)}. Request a quote for price and lead time, or ask our UK team to check it against your fittings.`,
    keyFacts: [["Pressure", barOnly(n.pressurePsi)], ["Tube OD", n.tubeOD], ["Length", inch(n.length)], ["Connection", `${cls(n)} cone & thread`]],
    specs: nippleSpecs(n), specNote: "Inch sizes as printed in the Panam catalogue, millimetres in brackets",
    material: [`${n.material} body`, `Rated to ${barPsi(n.pressurePsi)}`],
    back: { href: `${BASE}/products`, label: "All cone & threaded nipples" },
    guide: { k: "Matching fittings", t: "High pressure fittings", d: "Glands, collars, elbows, tees and adapters for the same cone & thread connections.", cta: "Fittings overview", href: "/high-pressure/fittings" },
    related: same.slice(0, 4).map((x) => ({ href: `${BASE}/${x.partNumber}`, code: x.partNumber, sub: `${x.tubeOD} OD · ${inch(x.length)} long`, imageUrl: x.imageUrl })),
    relatedTitle: `More ${n.connectionType} nipples`, relatedAll: { href: `${BASE}/products`, label: `All ${HP_NIPPLE_DATA.length} nipples` },
    rfq: { category: "High Pressure Cone & Threaded Nipples", categoryId: "hp-nipples", subCategory: n.connectionType, size: n.tubeOD },
    path: `${BASE}/${n.partNumber}`,
  };
}
