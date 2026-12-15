// Shared shapes for the process & sealed valve pages (type pages, model lists and
// one product page per model). Data stays in each range's own file.

export type VProduct = {
  /** URL slug, unique inside its range */
  id: string;
  /** Product page path, e.g. /valves/industrial-valves/ball-valves/pf-deltaflux */
  href: string;
  /** H1 and product name */
  name: string;
  /** Short model / series code shown as the type chip, e.g. "Series 90D" */
  code?: string;
  brand: string;
  brandLogo?: string;
  image: string;
  /** Category label for the quote form and JSON-LD, e.g. "Ball Valves" */
  category: string;
  categoryId: string;
  /** One or two sentences under the H1 (also the meta description source) */
  summary: string;
  /** Headline figure on the photo, e.g. "ASME Class 150–2500" */
  badge?: string;
  specs: [string, string][];
  benefits?: string[];
  about?: { heading: string; text: string }[];
  /** Filter values for the model list, e.g. { Standard: "DIN" } */
  facets?: Record<string, string>;
  /** Kept live (no URL removed) but left out of lists and related models: parked brands */
  hidden?: boolean;
};

export type Guide = { k: string; t: string; d: string; cta: string; href: string };

// Bar first, psi in brackets (house rule). "2000 PSI max" -> "138 bar (2000 psi) max"
export function barFirst(s: string): string {
  return s.replace(/(\d[\d,]*)\s*PSI/gi, (_, n: string) => {
    const psi = Number(n.replace(/,/g, ""));
    return `${Math.round(psi * 0.0689476)} bar (${n} psi)`;
  });
}

// Title ≤ 60 characters with the site suffix when it fits
export function fitTitle(name: string, suffix = " | Valvenok"): string {
  if ((name + suffix).length <= 60) return name + suffix;
  if (name.length <= 60) return name;
  return `${name.slice(0, 59).replace(/[\s,;:–-]+\S*$/, "")}…`;
}

// Description ≤ 160 characters: whole sentences first, then the suffix if it fits
export function fitDescription(text: string, suffix = "Specs and a quote from Valvenok.", max = 160): string {
  const t = text.trim();
  if (`${t} ${suffix}`.length <= max) return `${t} ${suffix}`;
  if (t.length <= max) return t;
  let out = "";
  for (const part of t.split(/(?<=[.;])\s+/)) {
    const next = out ? `${out} ${part}` : part;
    if (next.length > max) break;
    out = next;
  }
  if (!out) out = `${t.slice(0, max - 1).replace(/[\s,;:–-]+\S*$/, "")}…`;
  return `${out} ${suffix}`.length <= max ? `${out} ${suffix}` : out;
}
