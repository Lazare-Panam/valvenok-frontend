// Small formatting helpers shared by the fittings loaders.

/** Inch size as printed, with the inch mark: "1/4" → 1/4", "1 1/4" → 1 1/4" */
export const inch = (s: string | null | undefined) => (s ? `${s.trim()}"` : "");

/** Tube OD with its unit: Imperial → 1/4", Metric → 6 mm */
export const tubeOD = (od: string | null | undefined, unit: string | null | undefined) => {
  if (!od) return "";
  const u = (unit ?? "").toLowerCase();
  return u.startsWith("metric") || u === "mm" ? `${od} mm` : inch(od);
};

/** Thread codes used in the Panam part numbers and API */
export const THREAD: Record<string, string> = {
  N: "NPT",
  R: "BSPT",
  G: "BSPP",
  M: "Metric",
  S: "SAE/MS straight",
  J: "37° JIC flare",
  JSWL: "37° JIC swivel",
  TSW: "Tube socket weld",
  TBW: "Tube butt weld",
  PSW: "Pipe socket weld",
  Flare37: "37° flare",
};

/** Thread size + type, e.g. 1/4" NPT; threads that already carry a pitch stay as printed */
export const thread = (size: string | null | undefined, type: string | null | undefined) => {
  if (!size) return "";
  const t = type ? THREAD[type] ?? type : "";
  const s = /^M\d/i.test(size) || /-\d+$/.test(size) ? size : inch(size);
  return t ? `${s} ${t}` : s;
};

/** URL id from a part number, keeping its case (the breadcrumb shows part numbers as written) */
export const slugify = (pn: string) =>
  pn.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/**
 * Gives every model a unique id. Rows that repeat a part number with exactly the
 * same data are dropped; a repeated part number with different data keeps its
 * row and gets -2 added to its id (the catalogue clash is reported).
 */
export function withIds<T extends { pn: string; kind: string }>(rows: T[], sig: (r: T) => string): (T & { id: string })[] {
  const seen = new Map<string, string>();
  const used = new Set<string>();
  const out: (T & { id: string })[] = [];
  for (const r of rows) {
    const s = sig(r);
    if (seen.get(r.pn) === s) continue;
    let id = slugify(r.pn);
    let n = 2;
    while (used.has(id)) id = `${slugify(r.pn)}-${n++}`;
    seen.set(r.pn, s);
    used.add(id);
    // a few image paths contain spaces; encode them so <img> and og:image both work
    const img = (r as unknown as { img?: string }).img;
    out.push({ ...r, id, ...(img ? { img: img.replace(/ /g, "%20") } : {}) });
  }
  return out;
}

/** Sort key for sizes such as 1/8", 1/4", 1", 1 1/4", 6 mm (inch first, then metric) */
export function sizeValue(s: string): number {
  // fraction first (7/8"), then whole or mixed sizes (1", 1 1/4", 1-1/4", 6 mm)
  const f = s.match(/^G?\s*(\d+)\/(\d+)/);
  const m = s.match(/^G?\s*(\d+(?:\.\d+)?)(?:[\s-](\d+)\/(\d+))?/);
  if (!f && !m) return Number.MAX_SAFE_INTEGER;
  const v = f ? Number(f[1]) / Number(f[2]) : Number(m![1]) + (m![2] ? Number(m![2]) / Number(m![3]) : 0);
  return /mm/.test(s) ? v / 25.4 + 1000 : v;
}
export const bySize = (a: string, b: string) => sizeValue(a) - sizeValue(b) || a.localeCompare(b);
