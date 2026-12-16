// Type page for one Panam instrumentation range (needle series, ball, check, relief, DBB, manifolds):
// the shared TypePage design, with type rows, counts and ratings worked out from the range's own models,
// and the range's existing text sections and FAQ from its ListConfig. The models table is at <base>/products.
import TypePage from "@/src/app/_type/TypePage";
import { sizeValue, uniq } from "@/src/app/_type/derive";
import type { IconKey, TypeCfg, TypeItem } from "@/src/app/_type/types";
import { Sections } from "./ui";
import type { IconName, ListConfig, Model } from "./types";

const ICON: Partial<Record<IconName, IconKey>> = { plumbing: "cable", support: "help", straighten: "ruler", thermostat: "thermo", inventory: "hub" };
const icon = (i: IconName) => (ICON[i] ?? i) as IconKey;

export type KitCopy = {
  kicker: string;
  h1: [string, string];
  lead: string;
  specs: [string, string][];
  visual?: TypeCfg["visual"];
  seriesKicker?: string;
  seriesTitle: string;
  seriesLead: string;
  /** Facet keys that make one row, e.g. ["series", "pattern"] */
  by: string[];
  name: (v: string[]) => string;
  note: (v: string[]) => string;
  /** Facet whose values are listed as tags */
  tags?: string;
  side?: (v: string[]) => string;
  which: { title: string; lead?: string; rows: { job: string; pick: string; to: Record<string, string> | string }[] };
  guides: { label: string; href: string }[];
  cta: { title: string; text: string };
};

const psiOf = (badge: string) => (badge.match(/\(([\d,]+)(?:–([\d,]+))? psi\)/)?.slice(1) ?? []).filter(Boolean).map((x) => Number(x.replace(/,/g, "")));

/** Ratings as printed on the models ("689 bar (10,000 psi)"), joined into one range when they differ */
const ratingOf = (badges: string[]) => {
  const all = uniq(badges.filter((b) => /psi\)/.test(b)));
  if (all.length < 2) return all[0];
  const ends = all.map((b) => { const [lo, hi] = psiOf(b); const bar = b.split(" bar")[0].split("–"); return { lo, hi: hi ?? lo, barLo: bar[0], barHi: bar[bar.length - 1] }; });
  const lo = ends.reduce((a, b) => (b.lo < a.lo ? b : a)), hi = ends.reduce((a, b) => (b.hi > a.hi ? b : a));
  return `${lo.barLo}–${hi.barHi} bar (${lo.lo.toLocaleString("en-GB")}–${hi.hi.toLocaleString("en-GB")} psi)`;
};
const order = (a: string, b: string) => (sizeValue(a) || 99) - (sizeValue(b) || 99);

export default function KitTypePage({ config: c, models, base, copy }: { config: ListConfig; models: Model[]; base: string; copy: KitCopy }) {
  const M = `${base}/products`;
  const q = (o: Record<string, string>) => `${M}?${Object.entries(o).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&")}`;
  const all = Math.max(0, ...models.flatMap((m) => psiOf(m.badge)));
  const groups = uniq(models.map((m) => copy.by.map((k) => m.filters[k]).join("|"))).map((key) => {
    const v = key.split("|");
    const rows = models.filter((m) => copy.by.every((k, i) => m.filters[k] === v[i]));
    const psi = rows.flatMap((m) => psiOf(m.badge));
    const classes = uniq(rows.map((m) => Number(m.badge.match(/^Class (\d+)/)?.[1] ?? 0)).filter(Boolean)).sort((a, b) => a - b);
    return { v, rows, psi, classes, top: Math.max(0, ...psi) };
  });
  const showBar = uniq(groups.map((g) => g.top)).length > 1;
  const items: TypeItem[] = groups.sort((a, b) => a.top - b.top || b.rows.length - a.rows.length).map((g) => ({
    key: g.v.join("|"), name: copy.name(g.v), brand: "Panam", count: g.rows.length, note: copy.note(g.v), img: g.rows[0].image,
    href: q(Object.fromEntries(copy.by.map((k, i) => [k, g.v[i]]))),
    figure: g.psi.length ? ratingOf(g.rows.map((m) => m.badge)) : g.classes.length ? `Class ${g.classes[0]} to ${g.classes[g.classes.length - 1]}` : undefined,
    side: copy.side?.(g.v), bar: showBar && g.top ? g.top / all : undefined,
    tags: copy.tags ? uniq(g.rows.map((m) => m.filters[copy.tags!])).filter(Boolean).sort(copy.tags === "size" || copy.tags === "bore" ? order : () => 0).slice(0, 6) : undefined,
  }));
  const cfg: TypeCfg = {
    kicker: copy.kicker, h1: copy.h1, lead: copy.lead, specs: [["Models", models.length ? models.length.toLocaleString("en-GB") : "See the table"], ...copy.specs],
    models: M, total: models.length, modelsLabel: models.length ? undefined : "View all models", brands: ["Panam"],
    visual: copy.visual ?? { img: c.image, alt: c.imageAlt },
    series: { kicker: copy.seriesKicker, title: copy.seriesTitle, lead: copy.seriesLead, items },
    which: { title: copy.which.title, lead: copy.which.lead, rows: copy.which.rows.map((r) => ({ job: r.job, pick: r.pick, href: typeof r.to === "string" ? r.to : q(r.to) })) },
    faq: c.faq && { title: c.faqTitle ?? "Questions", items: c.faq.map((f) => ({ icon: icon(f.icon), q: f.q, a: f.a })) },
    guides: copy.guides, cta: copy.cta,
  };
  return <TypePage config={cfg}>{c.sections && <Sections sections={c.sections} />}</TypePage>;
}
