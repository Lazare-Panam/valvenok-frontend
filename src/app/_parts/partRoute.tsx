// One product page per model for the families that only had a table (16 Dec 2026): pneumatic cylinders,
// valves and air guns, S301E butterfly valves.
// Same page as the high pressure parts (PartDetail). Every value comes from the family's own data.
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PartDetail, { type PartDetailProps, type PartVariants } from "@/src/app/high-pressure/fittings/_shared/PartDetail";
import { partMetadata } from "@/src/app/high-pressure/fittings/_shared/partNames";
import type { CartItem } from "@/src/app/cart/hooks/useCartStore";

export type Part = {
  id: string; code: string;
  /** Descriptive name without the code, e.g. "Hot Water Pump" */
  name: string;
  /** Shorter browser titles, tried in order when brand + code + name does not fit */
  titles?: string[];
  brand: string; group: string; image: string; intro: string;
  facts: [string, string][]; specs: [string, string][];
  /** Short line on related cards */
  sub: string;
  variants?: PartVariants; cart?: CartItem;
};
export type PartCfg = { base: string; category: string; categoryId: string; listLabel: string; guide: PartDetailProps["guide"]; load: () => Part[] | Promise<Part[]> };

/** Fields with one value across all versions go to the spec table; fields that differ become version columns. */
export function splitFields<T>(rows: T[], fields: [string, (r: T) => string | undefined][]) {
  const used = fields.filter(([, f]) => rows.some((r) => f(r)));
  const differs = ([, f]: (typeof fields)[number]) => new Set(rows.map((r) => f(r) ?? "")).size > 1;
  const cols = used.filter(differs);
  return {
    specs: used.filter((x) => !differs(x)).map(([k, f]) => [k, f(rows[0])!] as [string, string]),
    variants: rows.length > 1 && cols.length ? { columns: cols.map(([k]) => k), rows: rows.map((r) => ({ cells: cols.map(([, f]) => f(r) ?? "–") })) } : undefined,
  };
}
export const groupBy = <T,>(rows: T[], key: (r: T) => string): T[][] => {
  const m = new Map<string, T[]>();
  for (const r of rows) m.set(key(r), [...(m.get(key(r)) ?? []), r]);
  return [...m.values()];
};
/** Distinct values in order: "32 / 38" */
export const distinct = (v: string[]) => [...new Set(v)].join(" / ");

export const partTitles = (p: Part) => [...(p.brand === "Valvenok" ? [] : [`${p.brand} ${p.code} ${p.name}`]), `${p.code} ${p.name}`, ...(p.titles ?? []), `${p.brand} ${p.code}`];

export function partRoute(c: PartCfg) {
  type P = { params: Promise<{ id: string }> };
  const find = async ({ params }: P) => {
    const id = decodeURIComponent((await params).id);
    const all = await c.load();
    return { all, part: all.find((x) => x.id === id) };
  };
  async function generateMetadata(props: P): Promise<Metadata> {
    const { part: p } = await find(props);
    if (!p) return {};
    return partMetadata({ path: `${c.base}/${p.id}`, image: p.image, titles: partTitles(p), description: `${p.intro} Order or ask our UK team.` });
  }
  async function Page(props: P) {
    const { all, part: p } = await find(props);
    if (!p) notFound();
    // nearest neighbours in the same group first
    const same = all.filter((x) => x.group === p.group);
    const at = same.indexOf(p);
    const near = same.map((x, i) => ({ x, d: Math.abs(i - at) })).filter(({ x }) => x !== p).sort((a, b) => a.d - b.d).map(({ x }) => x);
    const related = [...near, ...all.filter((x) => x.group !== p.group)].slice(0, 4);
    return (
      <PartDetail
        partNumber={p.code} name={`${p.code} ${p.name}`} brand={p.brand} imageUrl={p.image} eyebrow={`${p.group} · ${p.brand}`}
        intro={p.intro} keyFacts={p.facts.slice(0, 4)} specs={p.specs} variants={p.variants} cart={p.cart}
        back={{ href: c.base, label: c.listLabel }} guide={c.guide}
        related={related.map((x) => ({ href: `${c.base}/${x.id}`, code: x.code, sub: x.sub, imageUrl: x.image }))}
        relatedTitle="Similar models" relatedAll={{ href: c.base, label: c.listLabel }}
        rfq={{ category: c.category, categoryId: c.categoryId, subCategory: p.group }} path={`${c.base}/${p.id}`}
      />
    );
  }
  return { generateMetadata, Page };
}
