// Shared shapes for the Instrumentation tab ranges (gas pressure regulators, water
// meters, filtration, sight glasses): one row per product in the model list, one
// product page per row. Everything here is plain data so server pages can pass it
// to the client views.
import type { CartItem } from "@/src/app/cart/hooks/useCartStore";

/** One orderable part on a product page, e.g. a housing length or a DN size */
export type Variant = { code: string; cells: string[]; price?: number; cart?: CartItem };

export type RangeItem = {
  slug: string;
  /** Model or part code, used as the product page H1 */
  code: string;
  /** Plain name, e.g. "Pietro Fiorentini Staflux 187 gas pressure regulator" */
  name: string;
  /** Series or type, used for grouping, the type chip and related products */
  group: string;
  /** What the product is, for the page title (defaults to the range noun), e.g. "Clogging indicator" */
  kind?: string;
  brand?: string;
  /** null when there is no working photo: a neutral "No image" tile is shown */
  image: string | null;
  /** Headline figure on the photo, e.g. "Up to 250 bar (3,626 psi)" */
  badge: string;
  /** One or two sentences, also the meta description source */
  summary: string;
  /** Model list cells, one per column after "Model" */
  cells: string[];
  facets: Record<string, string>;
  /** Four key-fact tiles at the top of the product page */
  facts: [string, string][];
  specs: [string, string][];
  /** Orderable parts (shop ranges show price and Add to cart per row) */
  variants?: { title: string; head: string[]; rows: Variant[] };
  /** Lowest catalogue price, for shop ranges (GBP, ex. VAT) */
  priceFrom?: number;
  note?: string;
  search: string;
};

export type RangeDef = {
  /** Plural range name, e.g. "Gas pressure regulators" */
  name: string;
  /** Lower-case singular, e.g. "gas pressure regulator" */
  noun: string;
  /** Type page URL */
  overview: string;
  /** Model list URL (can be the type page when the list is embedded there) */
  list: string;
  /** Product pages live at `${productBase}/${slug}` */
  productBase: string;
  category: string;
  categoryId: string;
  brand?: { name: string; logo?: string; href?: string };
  columns: string[];
  facets: { key: string; title: string }[];
  /** First help card on the product page */
  guide: { t: string; d: string; cta: string; href: string };
  /** "Need help?" card text */
  help: string;
  /** Shop range: show catalogue prices and Add to cart */
  shop?: boolean;
};

export const productHref = (def: RangeDef, slug: string) => `${def.productBase}/${slug}`;
