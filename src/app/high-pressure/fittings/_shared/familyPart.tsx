// Hiflux product lines without part numbers (tube, nipples, tooling, supports, fittings,
// accessories, manifold blocks): page props, metadata, JSON-LD and the [id] route.
// Only the catalogue fields of the row are used; the pressure label is already bar first.
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PartDetail, { type PartDetailProps } from "./PartDetail";
import { barOnly, partMetadata } from "./partNames";

export type FamilyRow = { id: string; name: string; type: string; pressurePsi: number; pressureLabel: string; description: string; image: string; connectionType?: string };
export type FamilyCfg = {
  base: string; category: string; categoryId: string; listLabel: string; guide: PartDetailProps["guide"];
  /** Cross-domain canonical (Option C, 30 Nov 2026: hiflux.uk.com owns Hiflux product searches) */
  canonical?: string;
};

const hasP = (r: FamilyRow) => r.pressurePsi > 0;
const fullName = (r: FamilyRow) => `Hiflux ${r.name}${hasP(r) && !r.name.includes(r.pressureLabel) ? `, ${r.pressureLabel}` : ""}`;
const hp = (s: string) => s.replace(/^High Pressure /, "HP ");
const specs = (r: FamilyRow): [string, string][] => [
  ["Product line", r.name], ["Brand", "Hiflux"], ["Type", r.type],
  ...(hasP(r) ? ([["Working pressure", r.pressureLabel]] as [string, string][]) : []),
  ...(r.connectionType ? ([["Connection", r.connectionType]] as [string, string][]) : []),
];
const desc = (r: FamilyRow) => `Hiflux ${r.name.toLowerCase()}${hasP(r) ? `, ${r.pressureLabel}` : ""}. ${r.description}`;

// Product JSON-LD without sku / mpn: these lines have no manufacturer part number. No offers (quote only).
function jsonLd(r: FamilyRow, c: FamilyCfg) {
  const url = `https://www.valvenok.com${c.base}/${r.id}`;
  const data = {
    "@context": "https://schema.org", "@type": "Product", "@id": `${url}#product`, url, name: fullName(r),
    brand: { "@type": "Brand", name: "Hiflux" }, image: [r.image], description: desc(r), category: c.category,
    additionalProperty: specs(r).map(([n, v]) => ({ "@type": "PropertyValue", name: n, value: v })),
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const familyMetadata = (r: FamilyRow, c: FamilyCfg): Metadata => {
  const b = hasP(r) ? `, ${barOnly(r.pressurePsi)}` : "";
  const m = partMetadata({ path: `${c.base}/${r.id}`, image: r.image, titles: [`Hiflux ${r.name}${b}`, `${r.name}${b}`, `Hiflux ${hp(r.name)}${b}`, `${hp(r.name)}${b}`], description: `${desc(r)} Quote from our UK team.` });
  return c.canonical ? { ...m, alternates: { canonical: c.canonical } } : m;
};

export function familyProps(r: FamilyRow, c: FamilyCfg, pool: FamilyRow[]): PartDetailProps {
  const same = pool.filter((x) => x.id !== r.id && x.type === r.type);
  return {
    codeless: true,
    partNumber: r.name,
    name: fullName(r),
    brand: "Hiflux",
    imageUrl: r.image,
    eyebrow: `${r.type} · Hiflux`,
    badge: hasP(r) ? barOnly(r.pressurePsi) : undefined,
    intro: `${r.description} Listed in the Hiflux UK catalogue${hasP(r) ? ` at ${r.pressureLabel}` : ""}. Sizes and part numbers in this line are confirmed with your quote; send us the tube size and working pressure and our UK team will match the part.`,
    keyFacts: [["Type", r.type], ...(hasP(r) ? ([["Pressure", barOnly(r.pressurePsi)]] as [string, string][]) : []), ...(r.connectionType ? ([["Connection", r.connectionType]] as [string, string][]) : []), ["Brand", "Hiflux"]],
    specs: specs(r),
    specNote: "As listed in the Hiflux UK catalogue",
    back: { href: c.base, label: c.listLabel },
    guide: c.guide,
    related: [...same, ...pool.filter((x) => x.id !== r.id && x.type !== r.type)].slice(0, 4).map((x) => ({ href: `${c.base}/${x.id}`, code: x.name, sub: `${x.type}${hasP(x) ? ` · ${barOnly(x.pressurePsi)}` : ""}`, imageUrl: x.image })),
    relatedTitle: `More Hiflux ${r.type.toLowerCase()} lines`,
    relatedAll: { href: c.base, label: `All ${pool.length} lines` },
    rfq: { category: c.category, categoryId: c.categoryId, subCategory: r.type },
    path: `${c.base}/${r.id}`,
  };
}

export function familyPartRoute(c: FamilyCfg, rows: FamilyRow[]) {
  const find = (id: string) => rows.find((r) => r.id === decodeURIComponent(id));
  async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const r = find((await params).id);
    return r ? familyMetadata(r, c) : {};
  }
  async function Page({ params }: { params: Promise<{ id: string }> }) {
    const r = find((await params).id);
    if (!r) notFound();
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(r, c) }} />
        <PartDetail {...familyProps(r, c, rows)} />
      </>
    );
  }
  return { generateMetadata, Page };
}
