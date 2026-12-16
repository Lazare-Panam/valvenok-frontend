// Shared shapes for the instrumentation valve, DBB and manifold pages (Panam ranges).
// Plain data only, so server pages can build them and hand them to the client views.

export type Spec = [label: string, value: string];

/** Names of the icons the views can draw (see icons.tsx); data stays serialisable. */
export type IconName =
  | "speed" | "build" | "tune" | "shield" | "plumbing" | "verified" | "help" | "compare" | "lock" | "water"
  | "hub" | "science" | "support" | "settings" | "straighten" | "thermostat" | "swap" | "inventory";

export type Faq = { q: string; a: string; icon: IconName };

/** One product (part number) */
export type Model = {
  id: string; // URL slug, the part number
  partNumber: string;
  series: string; // shown as the type chip, e.g. "IB series"
  href: string; // product page URL
  listHref: string; // the model list this product belongs to
  listLabel: string; // "All IB series models"
  name: string; // plain-English name, e.g. "IB series needle valve, 1/4" NPT female × female, straight"
  summary: string; // one or two sentences
  image: string;
  badge: string; // headline figure on the photo, e.g. "414 bar (6,000 psi)"
  category: string; // e.g. "Instrumentation Needle Valves"
  noun: string; // "needle valve"
  cols: string[]; // list columns after the part number
  filters: Record<string, string>; // facet key → value
  facts: Spec[]; // 4 key facts under the title
  specs: Spec[]; // full specification table
  note?: string; // small print under the specs
};

/** The few fields a list row needs (keeps the page payload small: the ball valve list has 846 rows).
 *  img only when it differs from the list photo; the URL is the list's base + part number. */
export type Row = { partNumber: string; cols: string[]; filters: Record<string, string>; img?: string; /** Product page, for tables that join several ranges */ href?: string };
export const toRow = (m: Model, listImage?: string): Row => ({
  partNumber: m.partNumber, cols: m.cols, filters: m.filters, ...(m.image !== listImage ? { img: m.image } : {}),
});
export const rowHref = (base: string, pn: string) => `${base}/${encodeURIComponent(pn)}`;

/** Cards under "Similar models" on a product page */
export type Related = { partNumber: string; href: string; image: string; cols: string[] };

export type Section = {
  id: string;
  kicker: string;
  title: string;
  paras?: string[];
  bullets?: string[];
  /** Comparison or reference table */
  table?: { head: string[]; rows: string[][]; caption?: string };
  /** Small spec card beside the text */
  aside?: { title: string; rows: Spec[] };
  /** Cards with an icon, e.g. "when to use" */
  points?: { icon: IconName; title: string; text: string }[];
  links?: { href: string; label: string }[];
};

export type ListConfig = {
  title: string; // H1
  intro: string;
  back: { href: string; label: string };
  image: string;
  imageAlt: string;
  chips: string[];
  columns: string[]; // headers after "Part number"
  facets: { key: string; title: string }[];
  placeholder: string;
  /** URL parameter → facet key, for links such as ?series=HB */
  params?: Record<string, string>;
  sections?: Section[];
  faq?: Faq[];
  faqTitle?: string;
};

export type Card = { title: string; text: string; tag: string; href: string; img: string; count?: string };

export type OverviewConfig = {
  kicker: string;
  h1: string;
  lead: string;
  chips: string[];
  image: string;
  imageAlt: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  cardsTitle: string;
  cardsLead: string;
  cards: Card[];
  sections: Section[];
  faq: Faq[];
  faqTitle: string;
  cta: { title: string; text: string };
};
