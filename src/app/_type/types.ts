// Shape of a type page (level 3 of the site path: tab > category > TYPE PAGE > all models > product page).
// Plain data from a server page; client views may also pass icon components and rich text.
import type * as React from "react";
import type { SvgIconComponent } from "@mui/icons-material";

export type IconKey =
  | "speed" | "compare" | "cable" | "verified" | "tune" | "shield" | "help" | "ruler" | "build" | "swap"
  | "hub" | "gas" | "thermo" | "science" | "lock" | "air" | "water" | "settings";

/** A named icon (server pages) or an icon component (client views) */
export type IconLike = IconKey | SvgIconComponent;

/** One row of the "pick a series / type" list; opens the models list filtered to it */
export type TypeItem = {
  key: string;
  name: string;
  brand?: string;
  /** Logo when the brand is not one of the group brands */
  logo?: string;
  count?: number;
  /** Word after the count (default "models") */
  unit?: string;
  note: string;
  img?: string;
  href: string;
  /** Headline figure over the bar, e.g. "1,379 bar (20,000 psi)" */
  figure?: string;
  /** Small text right of the figure, e.g. the connection */
  side?: string;
  /** Bar length 0–1; leave out for ranges where a bar says nothing */
  bar?: number;
  tags?: string[];
};

export type TypeCfg = {
  kicker: string;
  h1: [string, string];
  lead: React.ReactNode;
  /** Up to six key facts under the lead */
  specs: [string, string][];
  /** All-models page (the table) */
  models: string;
  total: number;
  /** Second hero button, default "Get a quote" */
  second?: { label: string; href: string };
  /** Button text when "models" is the wrong word */
  modelsLabel?: string;
  /** Group brands named on the page: adds their website links */
  brands: string[];
  visual:
    | { draw: "needle" | "ball" | "check" | "aov" | "dbb" | "relief"; title: string }
    | { img: string; alt: string };
  series: { kicker?: string; title: string; lead: string; items: TypeItem[] };
  which?: { title: string; lead?: string; rows: { job: string; pick: string; href: string; why?: string }[] };
  /** Short explanation of the range, after the "which one" table */
  about?: { kicker?: string; title: string; paras: React.ReactNode[]; facts?: { title: string; rows: [string, string][] } };
  points?: { kicker: string; title: string; lead?: string; items: { icon: IconLike; title: string; text: string }[] };
  banner?: { icon: IconLike; title: string; text: string; href: string; cta: string };
  faq?: { title: string; items: { icon: IconLike; q: string; a: string }[] };
  guides?: { label: string; href: string }[];
  /** Left out when the children already end with their own guides and quote block */
  cta?: { title: string; text: string };
};
