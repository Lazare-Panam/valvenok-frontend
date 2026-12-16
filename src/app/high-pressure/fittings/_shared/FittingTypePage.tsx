// Type page for a fitting-shaped range (HP pipe fittings, glands & collars): the shared TypePage
// design with type rows, counts, sizes and ratings worked out from the range's own data.
import TypePage from "@/src/app/_type/TypePage";
import { hpItems, psiRange, sizeRange, uniq } from "@/src/app/_type/derive";
import type { TypeCfg } from "@/src/app/_type/types";
import { toModelRows, type FittingListCfg } from "./fittingRoutes";

export type FittingCopy = {
  kicker: string;
  h1: [string, string];
  lead: string;
  img: string;
  title: string;
  /** Group the rows by connection instead of type (ranges with a single type) */
  byConnection?: boolean;
  names?: Record<string, string>;
  notes: Record<string, string>;
  /** Row href: "type:Male Elbow", "conn:NPT" or a path */
  which: { job: string; pick: string; to: string }[];
  points: NonNullable<TypeCfg["points"]>;
  faq: NonNullable<TypeCfg["faq"]>;
  guides: { label: string; href: string }[];
  cta: { title: string; text: string };
  children?: React.ReactNode;
};

export default function FittingTypePage({ cfg, copy: c }: { cfg: FittingListCfg; copy: FittingCopy }) {
  const rows = toModelRows(cfg.data);
  const M = `${cfg.base}/products`;
  const href = (to: string) => (to.startsWith("type:") ? `${M}?type=${encodeURIComponent(to.slice(5))}` : to.startsWith("conn:") ? `${M}?connection=${encodeURIComponent(to.slice(5))}` : to);
  const items = hpItems(rows, {
    by: (r) => (c.byConnection ? r.connectionType : r.series),
    order: "count",
    name: (k) => c.names?.[k] ?? k,
    href: (k) => href(`${c.byConnection ? "conn" : "type"}:${k}`),
    note: (k, rs) => `${c.notes[k] ?? ""} ${sizeRange(rs.map((r) => r.connectionSize))}.`.trim(),
    tags: (rs) => uniq(rs.flatMap((r) => r.connectionType.split(" × "))),
  });
  const sizes = sizeRange(cfg.data.flatMap((r) => [r.p1Size, r.p2Size ?? ""]));
  const config: TypeCfg = {
    kicker: c.kicker, h1: c.h1, lead: c.lead.replace("{n}", String(rows.length)),
    specs: [["Models", String(rows.length)], ["Pressure", psiRange(rows.map((r) => r.pressurePsi)) ?? ""], ["Material", uniq(rows.map((r) => r.material)).join(" · ")],
      ["Connections", uniq(rows.flatMap((r) => r.connectionType.split(" × "))).filter((x) => !/swivel/i.test(x)).join(" · ")], ["Sizes", sizes], ["Types", String(uniq(rows.map((r) => r.series)).length)]],
    models: M, total: rows.length, brands: ["Panam"], visual: { img: c.img, alt: `Panam ${c.h1.join(" ").toLowerCase()}` },
    series: { title: c.title, lead: "Each one opens the product table filtered to it, with every size and thread.", items },
    which: { title: "Which one for which job", rows: c.which.map((w) => ({ job: w.job, pick: w.pick, href: href(w.to) })) },
    points: c.points, faq: c.faq, guides: c.guides, cta: c.cta,
  };
  return <TypePage config={config}>{c.children}</TypePage>;
}

const CERT = { icon: "verified" as const, q: "Can I get certificates?", a: "Yes. Ask for the material or test certificate you need when you request a quote." };
const THREADS = { icon: "cable" as const, q: "NPT or ISO parallel?", a: "NPT is a tapered thread that seals on the thread itself, with tape or sealant. ISO parallel (BSPP) does not seal on the thread, so it needs a washer or O-ring. The two do not fit each other, so match the thread already on your line." };
const RATING = { icon: "speed" as const, q: "Why does the pressure rating change with size?", a: "Larger threads leave less wall for the same body, so they carry a lower rating. In this range that means 1,034 bar (15,000 psi) on many of the smaller sizes and 690 bar (10,000 psi) on the larger ones. Each part shows its own figure." };
/** Questions and checks shared by the pipe fitting types */
export const PIPE_FAQ = { CERT, THREADS, RATING };
export const PIPE_POINTS: NonNullable<TypeCfg["points"]> = { kicker: "Choosing", title: "Before you order", items: [
  { icon: "cable", title: "Thread", text: "Check whether the line is NPT or ISO parallel. They look alike but do not seal together." },
  { icon: "swap", title: "Male or female", text: "Note the thread on the part it joins: a male fitting screws into a female port." },
  { icon: "speed", title: "Pressure", text: "Use the rating on the part page and keep the whole line at or above the working pressure." },
] };
export const PIPE_GUIDES = [{ label: "All high pressure pipe fittings", href: "/high-pressure/pipe-fittings" }, { label: "Cone & thread fittings", href: "/high-pressure/fittings" }];
export const PIPE_CTA = { title: "Have a list of parts?", text: "Send the sizes, threads and working pressure and we’ll match each part number and quote the list." };
