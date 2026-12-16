// Material families of the tubing data, shared by the two tubing type pages
// (/fittings-tubing/tubing/standard and /high-pressure/tubing/high-pressure-tubing) and the tables' ?material= filter.
import type { TubingDTO } from "./types";
import type { TypeItem } from "@/src/app/_type/types";

/** "Monel,Inconel" -> every material in the list that starts with one of the names */
export function materialsFrom(param: string | null, data: TubingDTO[]): string[] {
  const names = (param ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (!names.length) return [];
  return Array.from(new Set(data.map((t) => t.material))).filter((m) => names.some((n) => m.toLowerCase().startsWith(n)));
}

const FAMILIES: { key: string; name: string; match: string; note: string }[] = [
  { key: "ss", name: "Stainless steel 316", match: "SS 316", note: "The usual choice for instrument and process lines." },
  { key: "duplex", name: "Duplex & super duplex", match: "Duplex", note: "Stronger than 316, with better resistance to chlorides." },
  { key: "nickel", name: "Nickel alloys", match: "Monel,Inconel,Hastelloy", note: "Monel, Inconel 625 and 825, and Hastelloy for corrosive fluids." },
  { key: "6mo", name: "6Mo", match: "6Mo", note: "High molybdenum stainless for seawater and chlorides." },
  { key: "copper", name: "Copper", match: "Copper", note: "Easy to bend, for instrument air and similar lines." },
];
const short = (m: string) => m.replace(" Stainless Steel", "").replace(" Alloy", "").replace("Duplex ", "");

/** One row per material family. No pressure is shown here: it depends on size and wall, see each tube. */
export function tubeFamilyItems(rows: TubingDTO[], href: (material: string) => string): TypeItem[] {
  return FAMILIES.map((f) => {
    const ms = materialsFrom(f.match, rows);
    const rs = rows.filter((t) => ms.includes(t.material));
    const inch = rs.filter((t) => t.unit !== "metric"), mm = rs.filter((t) => t.unit === "metric");
    const ends = (l: TubingDTO[]) => { const o = Array.from(new Set(l.map((t) => t.outerDiameter))); return o.length > 1 ? `${o[0]} to ${o[o.length - 1]}` : o[0]; };
    return {
      key: f.key, name: f.name, brand: "Panam", count: rs.length, unit: "tubes", note: f.note, img: rs[0]?.imageUrl,
      href: href(f.match), figure: [inch.length && ends(inch), mm.length && ends(mm)].filter(Boolean).join(" · ") + " OD", tags: ms.map(short),
    };
  }).filter((i) => i.count);
}
