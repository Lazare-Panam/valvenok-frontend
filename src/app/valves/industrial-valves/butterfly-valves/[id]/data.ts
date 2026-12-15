// Mars Valves and Pietro Fiorentini butterfly valves on /butterfly-valves/[id], moved
// verbatim from the old [id] page (15 Dec 2026), plus the product-page rows built from them.
import type { FeaturedValve } from "../../page";
import { makeItem } from "../_bfv/helpers";

export const BUTTERFLY_VALVES: FeaturedValve[] = [
  {
    id: "mars-butterfly",
    name: "Butterfly Valves",
    category: "Butterfly Valves",
    categoryId: "butterfly-valves",
    brand: "Mars Valves",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/brands/mars.png",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/butterfly-valve.webp",
    specs: [
      { label: "Size Range", value: "NPS 2–48 | DN 50–1200" },
      { label: "Pressure Class", value: "ASME 150–1500" },
      { label: "Pressure Rating", value: "High-pressure up to Class 1500" },
      { label: "Service", value: "Industrial Flow Control" },
      { label: "Manufacturer", value: "Mars Valves" },
    ],
  },
  {
    id: "pf-bf31",
    name: "BF 31 Butterfly Valve",
    category: "Butterfly Valves",
    categoryId: "butterfly-valves",
    brand: "Pietro Fiorentini",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/logo.svg",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/bf-31.jpg",
    catalogUrl:
      "https://pblol2.blob.core.windows.net/valvenok-images/catalogs/pietro-florentini/butterfly-valves/bf31_brochure.pdf",
    specs: [
      { label: "Size Range", value: 'DN 300–600 | 12"–24"' },
      {
        label: "Max Pressure",
        value: "16 bar (UNI PN16) / 19 bar (ANSI 150 RF)",
      },
      { label: "Working Temperature", value: "Per sealing ring selection" },
      { label: "Fluids", value: "Water, gas, compressed air, hydrocarbons" },
      { label: "Flanged Connections", value: "UNI PN16 / ANSI 150 RF" },
      { label: "Body Material", value: "P355NH EN10028-3" },
      { label: "Stem Material", value: "X16CrNi16-2 EN10088-3 (AISI 431)" },
      { label: "Seals", value: "NBR / FKM (Viton)" },
      { label: "Standard", value: "UNI 11354 / ISO 5752 / MSS-SP 67" },
    ],
  },
  {
    id: "pf-bf32",
    name: "BF 32 Butterfly Valve",
    category: "Butterfly Valves",
    categoryId: "butterfly-valves",
    brand: "Pietro Fiorentini",
    brandLogo:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/logo.svg",
    thumbnail:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/bf-32.jpg",
    specs: [
      { label: "Size Range", value: 'DN 50–250 | 2"–10"' },
      {
        label: "Max Pressure",
        value: "16 bar (UNI PN16) / 19 bar (ANSI 150 RF)",
      },
      { label: "Working Temperature", value: "-10°C to +150°C" },
      { label: "Fluids", value: "Gas, compressed air, hydrocarbons" },
      { label: "Flanged Connections", value: "UNI PN16 / ANSI 150 RF" },
      { label: "Body Material", value: "ASTM A 105" },
      { label: "Stem Material", value: "AISI 410" },
      { label: "Seals", value: "VITON standard / NBR on request" },
      { label: "Standard", value: "UNI 11354 / ISO 5752 / MSS-SP 67" },
    ],
  },
];

const BASE = "/valves/industrial-valves/butterfly-valves";
const LEAD: Record<string, string> = {
  "mars-butterfly": "Mars Valves industrial butterfly valves for flow control, NPS 2–48 (DN50–DN1200) across ASME Class 150–1500.",
  "pf-bf31": "Pietro Fiorentini BF 31 butterfly valve for medium and low pressure gas distribution, DN300–DN600: hermetic internal seal, 360° self-cleaning rotation, 16 bar PN16 / 19 bar ANSI 150 RF.",
  "pf-bf32": "Pietro Fiorentini BF 32 butterfly valve for medium and low pressure gas distribution, DN50–DN250: dual sealing rings with a seal check port, 16 bar PN16 / 19 bar ANSI 150 RF.",
};

export const ITEMS = BUTTERFLY_VALVES.map((v, i) => {
  const size = v.specs.find((s) => s.label === "Size Range")?.value ?? "";
  return makeItem({
    model: v.brand === "Mars Valves" ? `Mars Valves ${v.name}` : v.name, slug: v.id, name: `${v.brand} ${v.name}`, image: v.thumbnail, brand: v.brand, products: BASE,
    sub: size, subCategory: v.category, sizeRange: size, description: LEAD[v.id] ?? `${v.name} by ${v.brand}.`,
    cells: [{ text: size, pill: "green" }], facets: {}, sort: { model: i },
    specs: v.specs.map((s) => [s.label, s.value] as [string, string]),
  });
});
export const CATALOG: Record<string, { href: string; label: string }> = Object.fromEntries(
  BUTTERFLY_VALVES.map((v) => [v.id, v.catalogUrl ? { href: v.catalogUrl, label: `${v.name} brochure (PDF)` } : v.brand === "Mars Valves" ? { href: "/valves/mars-valves", label: "Mars Valves range" } : { href: "/contact", label: "Ask for the data sheet" }]),
);
