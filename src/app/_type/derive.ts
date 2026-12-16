// Builds the "pick a type" rows of a type page from the range's own rows, so counts, sizes and
// pressures can never drift from the models list.
import type { TypeItem } from "./types";
import { barPsi } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const uniq = <T,>(a: T[]) => Array.from(new Set(a));

/** '1 1/2"' -> 1.5, '10 mm' -> 10 / 25.4, so inch and metric sizes sort together */
export const sizeValue = (s: string) => {
  const t = s.split("×")[0].replace(/["”]/g, "").trim();
  const mm = /mm/i.test(t);
  const n = t.replace(/mm/i, "").replace(/(\d)-(\d+\/)/, "$1 $2").trim().split(" ").reduce((acc, p) => {
    const [a, b] = p.split("/").map(Number);
    return acc + (b ? a / b : a || 0);
  }, 0);
  return mm ? n / 25.4 : n;
};
export function sizeRange(sizes: string[]) {
  const s = uniq(sizes.filter(Boolean)).sort((a, b) => sizeValue(a) - sizeValue(b));
  return s.length < 2 ? (s[0] ?? "") : `${s[0]} to ${s[s.length - 1]}`;
}
export function psiRange(psi: number[]) {
  const p = psi.filter((x) => x > 0);
  if (!p.length) return undefined;
  const lo = Math.min(...p), hi = Math.max(...p);
  if (lo === hi) return barPsi(hi);
  const [a, b] = [barPsi(lo), barPsi(hi)].map((x) => x.match(/^(.*) bar \((.*) psi\)$/)!);
  return `${a[1]}–${b[1]} bar (${a[2]}–${b[2]} psi)`;
}

type HpRow = { brand: string; series: string; pressurePsi: number; connectionSize: string; connectionType: string; configuration: string; imageUrl?: string };

/** Type rows for a high pressure models list (HPValveModelsPage rows) */
export function hpItems(rows: HpRow[], o: {
  by: (r: HpRow) => string;
  href: (key: string, rows: HpRow[]) => string;
  name?: (key: string) => string;
  note: (key: string, rows: HpRow[]) => string;
  tags?: (rows: HpRow[]) => string[];
  side?: (rows: HpRow[]) => string;
  order?: "pressure" | "count";
}): TypeItem[] {
  const max = Math.max(...rows.map((r) => r.pressurePsi));
  return uniq(rows.map(o.by)).map((key) => {
    const rs = rows.filter((r) => o.by(r) === key);
    const brands = uniq(rs.map((r) => r.brand));
    const top = Math.max(...rs.map((r) => r.pressurePsi));
    return {
      top,
      item: {
        key, name: o.name?.(key) ?? key, brand: brands.length === 1 ? brands[0] : undefined, count: rs.length,
        note: o.note(key, rs), img: rs.find((r) => r.imageUrl)?.imageUrl, href: o.href(key, rs),
        figure: psiRange(rs.map((r) => r.pressurePsi)), bar: top > 0 ? top / max : undefined,
        side: o.side?.(rs), tags: (o.tags?.(rs) ?? []).slice(0, 5),
      } as TypeItem,
    };
  }).sort((a, b) => (o.order === "count" ? b.item.count! - a.item.count! : a.top - b.top || b.item.count! - a.item.count!)).map((x) => x.item);
}
