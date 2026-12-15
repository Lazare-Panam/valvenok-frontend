// Shared shapes for the Tubings & Fittings model lists and product pages.
// Every family (tube, pipe, JIC, weld, swivel gauge adaptors, pneumatic
// fittings and tubing, quick couplings) is normalised to FitModel so one
// table and one product page serve them all.

export type FitModel = {
  /** URL slug of the part number, unique within the family */
  id: string;
  /** Part number exactly as printed in the catalogue / API */
  pn: string;
  /** Fitting type, e.g. "Male Connector" */
  kind: string;
  /** Sub-type page this model belongs to (slug), e.g. "elbows" */
  group: string;
  img: string;
  /** One-line plain description */
  summary: string;
  /** Filter values, keyed by the family's facet names */
  facets: Record<string, string>;
  /** Full specification rows, [label, value] */
  specs: [string, string][];
  /** Shop price (GBP) where the part is sold online; quote only when absent */
  price?: number;
};

export type FitGroup = { slug: string; label: string; href: string };

export type FamilyConf = {
  key: string;
  /** e.g. "Pipe fittings" */
  name: string;
  /** Singular for sentences, e.g. "pipe fitting" */
  noun: string;
  brand: string;
  brandLogo: string;
  /** Type (overview) page */
  typeHref: string;
  typeLabel: string;
  /** Page listing every model of the family */
  listHref: string;
  /** Product pages live at `${productBase}/${id}` */
  productBase: string;
  /** schema.org category */
  category: string;
  /** Facet keys shown as filters and table columns, in order */
  facets: string[];
  /** Sub-type pages (filtered views of the one model list) */
  groups: FitGroup[];
  /** Rows shared by every model of the family, appended to its spec table */
  common: [string, string][];
};
