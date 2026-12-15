// Builds the product page props, metadata and Product JSON-LD for one fitting row.
// Works for every fitting-shaped dataset in the group: HP fittings (Panam + Hiflux),
// HP pipe fittings, seals & glands. Only uses the values already in the row.
import type { Metadata } from "next";
import type { PartCard, PartDetailProps } from "./PartDetail";
import { barOnly, barPsi, endsShort, partMetadata, threadLong, threadShort } from "./partNames";

export type FittingRow = {
  partNumber: string;
  brand?: string;
  fittingType: string;
  p1Size: string;
  p1Thread: string;
  p2Size?: string;
  p2Thread?: string;
  pressurePsi: number;
  material: string;
  imageUrl: string;
};

const lc = (s: string) => s.toLowerCase();
const brandOf = (r: FittingRow) => r.brand ?? "Panam";

/** "PHN-9HM-16N-SS Hex Nipple, 9/16" HP × 1" NPT" */
export const fittingLabel = (r: FittingRow) => `${r.partNumber} ${r.fittingType}, ${endsShort(r.p1Size, r.p1Thread, r.p2Size, r.p2Thread)}`;
/** H1: label + "690 bar (10,000 psi)" */
export const fittingName = (r: FittingRow) => `${fittingLabel(r)}, ${barPsi(r.pressurePsi)}`;

function endsLong(r: FittingRow) {
  const a = `${r.p1Size} ${threadLong(r.p1Thread)}`;
  if (!r.p2Size || !r.p2Thread) return `${a} connection`;
  const b = `${r.p2Size} ${threadLong(r.p2Thread)}`;
  return a === b ? `${a} on both ends` : `${a} to ${b}`;
}

export function fittingSpecs(r: FittingRow): [string, string][] {
  const two = !!(r.p2Size && r.p2Thread);
  return [
    ["Part number", r.partNumber],
    ["Brand", brandOf(r)],
    ["Fitting type", r.fittingType],
    ["Working pressure", barPsi(r.pressurePsi)],
    ["Material", r.material],
    [two ? "End 1 size" : "Size", r.p1Size],
    [two ? "End 1 connection" : "Connection", threadLong(r.p1Thread)],
    ...(two ? ([["End 2 size", r.p2Size!], ["End 2 connection", threadLong(r.p2Thread!)]] as [string, string][]) : []),
  ];
}

export function fittingMetadata(r: FittingRow, path: string): Metadata {
  const label = fittingLabel(r);
  return partMetadata({
    path,
    image: r.imageUrl,
    titles: [`${label}, ${barOnly(r.pressurePsi)}`, label, `${r.partNumber} ${r.fittingType}`],
    description: `${brandOf(r)} ${lc(r.fittingType)} ${r.partNumber}: ${endsLong(r)}, ${r.material}, rated to ${barPsi(r.pressurePsi)}. Specifications and a quote from our UK team.`,
  });
}

export function fittingJsonLd(r: FittingRow, path: string, category: string) {
  return {
    path, name: fittingName(r), partNumber: r.partNumber, brand: brandOf(r), image: r.imageUrl, category,
    description: `${brandOf(r)} ${lc(r.fittingType)} ${r.partNumber}: ${endsLong(r)}, ${r.material}, rated to ${barPsi(r.pressurePsi)}.`,
    specs: fittingSpecs(r),
  };
}

type Opts = {
  path: string;
  back: PartDetailProps["back"];
  guide: PartDetailProps["guide"];
  /** Same-family rows to pick related parts from */
  pool: FittingRow[];
  hrefOf: (r: FittingRow) => string;
  relatedAll?: PartDetailProps["relatedAll"];
  category: string;
  categoryId: string;
};

// "HP × NPT", or one connection when both ends match
function conn(r: FittingRow) {
  const a = threadShort(r.p1Thread), b = r.p2Thread ? threadShort(r.p2Thread) : "";
  return b && b !== a ? `${a} × ${b}` : a;
}

export function fittingProps(r: FittingRow, o: Opts): PartDetailProps {
  const brand = brandOf(r);
  const same = o.pool.filter((x) => x.partNumber !== r.partNumber && x.fittingType === r.fittingType && brandOf(x) === brand);
  const related: PartCard[] = [...same.filter((x) => x.pressurePsi === r.pressurePsi), ...same.filter((x) => x.pressurePsi !== r.pressurePsi)]
    .slice(0, 4)
    .map((x) => ({ href: o.hrefOf(x), code: x.partNumber, sub: `${endsShort(x.p1Size, x.p1Thread, x.p2Size, x.p2Thread)} · ${barOnly(x.pressurePsi)}`, imageUrl: x.imageUrl }));
  return {
    partNumber: r.partNumber,
    name: fittingName(r),
    brand,
    imageUrl: r.imageUrl,
    eyebrow: `${r.fittingType} · ${brand}`,
    badge: barOnly(r.pressurePsi),
    intro: `The ${r.partNumber} is a ${brand} high pressure ${lc(r.fittingType)} in ${r.material}, rated to ${barPsi(r.pressurePsi)}, with ${endsLong(r)}. Request a quote for price and lead time, or ask our UK team to check it against your pressure, media and connections.`,
    keyFacts: [
      ["Pressure", barOnly(r.pressurePsi)],
      ["Size", r.p2Size && r.p2Size !== r.p1Size ? `${r.p1Size} × ${r.p2Size}` : r.p1Size],
      ["Connection", conn(r)],
      ["Material", r.material],
    ],
    specs: fittingSpecs(r),
    specNote: `${brand} ${lc(r.fittingType)}, ${r.material}`,
    material: [`${r.material} body`, `Rated to ${barPsi(r.pressurePsi)}`],
    back: o.back,
    guide: o.guide,
    related,
    relatedTitle: `More ${brand} ${lc(r.fittingType)} models`,
    relatedAll: o.relatedAll,
    rfq: { category: o.category, categoryId: o.categoryId, subCategory: r.fittingType, size: r.p1Size },
    path: o.path,
  };
}
