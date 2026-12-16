// 2-valve manifolds: part-page props, metadata and JSON-LD from HP_MANIFOLD_DATA only.
import type { Metadata } from "next";
import type { PartDetailProps } from "@/src/app/high-pressure/fittings/_shared/PartDetail";
import { barOnly, barPsi, partMetadata } from "@/src/app/high-pressure/fittings/_shared/partNames";
import { HP_MANIFOLD_DATA, type HPManifoldDTO } from "./hooks/hpManifoldData";

export const BASE = "/high-pressure/manifolds";
export const findManifold = (id: string) => HP_MANIFOLD_DATA.find((m) => m.partNumber === decodeURIComponent(id));

const conn = (m: HPManifoldDTO) => m.connectionType.replace(/Female$/, "female");
const label = (m: HPManifoldDTO) => `${m.partNumber} 2-Valve Manifold, ${m.connectionSize} ${m.connectionType.startsWith("NPT") ? "NPT" : "MP"}`;
const name = (m: HPManifoldDTO) => `${label(m)}, ${barPsi(m.pressurePsi)}`;
const specs = (m: HPManifoldDTO): [string, string][] => [
  ["Part number", m.partNumber], ["Brand", "Panam"], ["Type", "2-valve manifold"], ["Working pressure", barPsi(m.pressurePsi)],
  ["Body material", m.material], ["Connection size", m.connectionSize], ["Connection type", conn(m)],
];
const desc = (m: HPManifoldDTO) => `Panam 2-valve manifold ${m.partNumber}: ${m.connectionSize} ${conn(m)} connections, ${m.material}, rated to ${barPsi(m.pressurePsi)}, for gauges and pressure transmitters.`;

export const manifoldMetadata = (m: HPManifoldDTO): Metadata =>
  partMetadata({ path: `${BASE}/${m.partNumber}`, image: m.imageUrl, titles: [`${label(m)}, ${barOnly(m.pressurePsi)}`, label(m)], description: `${desc(m)} Quote from our UK team.` });

export const manifoldJsonLd = (m: HPManifoldDTO) => ({
  path: `${BASE}/${m.partNumber}`, name: name(m), partNumber: m.partNumber, brand: "Panam", image: m.imageUrl, description: desc(m), category: "High Pressure 2-Valve Manifolds", specs: specs(m),
});

export function manifoldProps(m: HPManifoldDTO): PartDetailProps {
  return {
    partNumber: m.partNumber, name: name(m), brand: "Panam", imageUrl: m.imageUrl, eyebrow: "2-valve manifold · Panam", badge: barOnly(m.pressurePsi),
    intro: `The ${m.partNumber} is a Panam high pressure 2-valve manifold in ${m.material} with ${m.connectionSize} ${conn(m)} connections, rated to ${barPsi(m.pressurePsi)}, for high pressure gauges and absolute pressure transmitters. Request a quote for price and lead time, or ask our UK team to check it against your line.`,
    keyFacts: [["Pressure", barOnly(m.pressurePsi)], ["Size", m.connectionSize], ["Connection", conn(m)], ["Valves", "2"]],
    specs: specs(m), specNote: "Panam 2VM high pressure series",
    material: [`${m.material} body`, `Rated to ${barPsi(m.pressurePsi)}`],
    back: { href: `${BASE}/products`, label: "All 2-valve manifold models" },
    guide: { k: "Hydrogen & high pressure valves", t: "Compare the valve types", d: "Needle, ball, check, double block & bleed and air-operated valves, Panam and Hiflux.", cta: "Valves overview", href: "/high-pressure/valves" },
    related: HP_MANIFOLD_DATA.filter((x) => x.partNumber !== m.partNumber).slice(0, 4).map((x) => ({ href: `${BASE}/${x.partNumber}`, code: x.partNumber, sub: `${x.connectionSize} ${conn(x)} · ${barOnly(x.pressurePsi)}`, imageUrl: x.imageUrl })),
    relatedTitle: "More 2-valve manifolds", relatedAll: { href: `${BASE}/products`, label: `All ${HP_MANIFOLD_DATA.length} models` },
    rfq: { category: "High Pressure 2-Valve Manifolds", categoryId: "hp-manifolds", subCategory: "2-Valve Manifold", size: m.connectionSize },
    path: `${BASE}/${m.partNumber}`,
  };
}
