// Pietro Fiorentini gas pressure regulators: shared by the type page, the model list
// and the per-model product pages. Figures are those already on the site (the old
// products table, checked against fiorentini.com for the Staflux 187); psi added in
// brackets (1 bar = 14.5038 psi).
import type { RangeDef, RangeItem } from "../_range/types";

const IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/gas-regulator";
export const PF_LOGO = "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/logo.svg";

export const GAS_REG: RangeDef = {
  name: "Gas pressure regulators",
  noun: "gas pressure regulator",
  overview: "/instrumentation/gas-pressure-regulator",
  list: "/instrumentation/gas-pressure-regulator/products",
  productBase: "/instrumentation/gas-pressure-regulator/products",
  category: "Gas Pressure Regulators",
  categoryId: "gas-pressure-regulators",
  brand: { name: "Pietro Fiorentini", logo: PF_LOGO, href: "/brands/pietro-fiorentini" },
  columns: ["Type", "Size", "Design pressure", "Inlet pressure", "Outlet pressure", "Hydrogen"],
  facets: [
    { key: "conn", title: "Connection" },
    { key: "h2", title: "Hydrogen" },
  ],
  guide: { t: "Compare the four regulators", d: "Pressures, sizes and connections side by side, with a guide to which model suits which job.", cta: "Gas regulator guide", href: "/instrumentation/gas-pressure-regulator" },
  help: "Send the gas, inlet and outlet pressure, flow and line size and we’ll confirm the right model, or call +44 7368 137917.",
};

const COMMON: [string, string][] = [
  ["Type", "Direct operated, diaphragm controlled"],
  ["Fail mode", "Fail open"],
  ["Design temperature", "-20 °C to +60 °C"],
  ["Accuracy class", "AC up to 5"],
  ["Lock-up class", "SG up to 10"],
];

type Raw = {
  slug: string; code: string; size: string; design: string; inlet: string; outlet: string; conn: string; connShort: string;
  h2: string; h2Short: string; summary: string; extra: [string, string][]; badge: string;
};

const RAW: Raw[] = [
  {
    slug: "dival-160-ap", code: "Dival 160 AP", size: '1"', design: "85 bar (1,233 psi)", inlet: "1.4 – 85 bar (20 – 1,233 psi)", outlet: "0.85 – 4.5 bar (12 – 65 psi)",
    conn: "ASME B16.5 Class 300 & 600 RF / RTJ", connShort: "Flanged", h2: "Hydrogen ready for NG-H2 blending", h2Short: "NG-H2 blending",
    summary: "Direct-operated gas pressure regulator controlled by a diaphragm and a regulating spring, for high-pressure transmission and medium pressure natural gas distribution. Fail open, hydrogen ready for NG-H2 blending.",
    extra: [["Slam shut", "Slam shut safety device configuration available"]], badge: "85 bar (1,233 psi)",
  },
  {
    slug: "staflux-185", code: "Staflux 185", size: '1", 2", 3"', design: "Up to 100 bar (1,450 psi)", inlet: "2 – 85 bar (29 – 1,233 psi)", outlet: "1 – 75 bar (15 – 1,088 psi)",
    conn: "ASME B16.5 Class 300 & 600 RF / RTJ", connShort: "Flanged", h2: "On request", h2Short: "On request",
    summary: 'Direct-operated gas pressure regulator controlled by a diaphragm and regulated counter pressure, for high-pressure transmission and medium pressure natural gas distribution. Fail open, in 1", 2" and 3" sizes.',
    extra: [["Slam shut", "Slam shut safety device configuration available"]], badge: "Up to 100 bar (1,450 psi)",
  },
  {
    slug: "staflux-187", code: "Staflux 187", size: '1"', design: "Up to 250 bar (3,626 psi)", inlet: "2 – 250 bar (29 – 3,626 psi)", outlet: "1 – 75 bar (15 – 1,088 psi)",
    conn: "ASME B16.5 Class 1500 RF / RTJ", connShort: "Flanged", h2: "Hydrogen ready for NG-H2 blending; a 100% hydrogen version is available separately", h2Short: "NG-H2 blending",
    summary: "Direct-operated gas pressure regulator controlled by a diaphragm and regulated counter pressure, for transmission and distribution networks up to 250 bar. Fail open, hydrogen ready for NG-H2 blending.",
    extra: [], badge: "Up to 250 bar (3,626 psi)",
  },
  {
    slug: "atf-15", code: "ATF 15", size: "See connections", design: "Up to 220 barg (3,191 psi)", inlet: "2 – 250 barg (29 – 3,626 psi)", outlet: "1.5 – 60 barg (22 – 870 psi)",
    conn: '1" NPT (pipe) / Rp ¼" ISO 7/1 (outlet)', connShort: "Threaded", h2: "Hydrogen ready for NG-H2 blending; specific versions for full hydrogen", h2Short: "NG-H2 blending",
    summary: "Spring-loaded direct-operated regulator for high and medium pressure service, with an anti-freeze design that uses the main gas flow to warm the seat. For instrument gas, actuators, pneumatic instruments and pilot feeds.",
    extra: [["Anti-freeze", "Main gas flow warms the laminating seat to stop freezing during pressure reduction"], ["Uses", "Instrument gas feeding, actuators, pneumatic instruments, regulator pilot feeding"], ["Biomethane", "Biomethane compatible versions"]], badge: "Up to 220 barg (3,191 psi)",
  },
];

export const REGULATORS: RangeItem[] = RAW.map((r) => ({
  slug: r.slug,
  code: r.code,
  name: `Pietro Fiorentini ${r.code} gas pressure regulator`,
  group: "Direct operated",
  brand: "Pietro Fiorentini",
  image: `${IMG}/${r.slug === "atf-15" ? "atf" : r.slug}.jpg`,
  badge: r.badge,
  summary: r.summary,
  cells: ["Direct operated", r.size, r.design, r.inlet, r.outlet, r.h2Short],
  facets: { conn: r.connShort, h2: r.h2Short === "On request" ? "On request" : "Hydrogen ready" },
  facts: [["Design pressure", r.design], ["Inlet", r.inlet], ["Outlet", r.outlet], ["Size", r.size]],
  specs: [
    ["Model", `Pietro Fiorentini ${r.code}`],
    ...COMMON,
    ["Nominal size", r.size],
    ["Design pressure", r.design],
    ["Inlet pressure", r.inlet],
    ["Outlet pressure", r.outlet],
    ["Connections", r.conn],
    ["Hydrogen", r.h2],
    ...r.extra,
  ],
  search: `${r.code} ${r.slug} pietro fiorentini gas pressure regulator ${r.conn} ${r.h2} ${r.connShort}`,
}));
