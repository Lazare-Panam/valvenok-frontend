// Water meters: shared by the type page, the model list and the per-model product
// pages. Figures as already on the site (old products table); 1.6 MPa shown as
// 16 bar (232 psi). Maker as named on the old model list: UPC Instruments.
import type { RangeDef, RangeItem } from "../_range/types";

const IMG = "https://pblol2.blob.core.windows.net/valvenok-images/products/water-meter";

export const WATER: RangeDef = {
  name: "Water meters",
  noun: "water meter",
  overview: "/instrumentation/water-meter",
  list: "/instrumentation/water-meter/products",
  productBase: "/instrumentation/water-meter/products",
  category: "Water Meters",
  categoryId: "water-meters",
  brand: { name: "UPC Instruments" },
  columns: ["Type", "Size", "Water temperature", "Max pressure", "Standard"],
  facets: [
    { key: "type", title: "Type" },
    { key: "service", title: "Service" },
  ],
  guide: { t: "Multijet or Woltman?", d: "How the two meter types differ, which sizes each covers and the common questions.", cta: "Water meter guide", href: "/instrumentation/water-meter" },
  help: "Send the line size, water temperature, pressure and the flow you need to read and we’ll confirm the model, or call +44 7368 137917.",
};

const PRESSURE = "Below 16 bar (232 psi), 1.6 MPa";
const MJ_FEATURES = "Lower transmission resistance, low pressure loss, long working life";
const W_FEATURES = "Magnetic drive, not affected by external magnetic fields, register rotatable through 360°, dry dial register, low pressure loss, long working life";

type Raw = { slug: string; code: string; type: "Multijet" | "Woltman"; service: "Cold" | "Hot" | "Superhot"; size: string; temp: string; standard: string; img: string; summary: string; extra: [string, string][] };

const RAW: Raw[] = [
  {
    slug: "upc-mjtc-112", code: "UPC-MJTC-112", type: "Multijet", service: "Cold", size: "15 – 50 mm", temp: "Below 50 °C", standard: "ISO 4064 / ISI", img: "mj-cold.webp",
    summary: "Multijet cold water meter with a brass body and threaded ends, 15 to 50 mm, to ISO 4064 Class B. The 15 mm size is ISI marked.",
    extra: [["Body", "Brass"], ["Connection", "Thread end"], ["Marking", "15 mm ISI marked"]],
  },
  {
    slug: "upc-mjth-112", code: "UPC-MJTH-112", type: "Multijet", service: "Hot", size: "15 – 50 mm", temp: "Below 90 °C", standard: "ISO 4064", img: "mj-hot.webp",
    summary: "Multijet hot water meter with a brass body for water up to 90 °C, 15 to 50 mm, to ISO 4064 Class B.",
    extra: [["Body", "Brass"]],
  },
  {
    slug: "upc-wmc-110", code: "UPC-WMC-110", type: "Woltman", service: "Cold", size: "40 – 400 mm", temp: "Up to 50 °C", standard: "ISO 4064:1993 Class B", img: "w-cold.webp",
    summary: "Woltman cold water meter, 40 to 400 mm, to ISO 4064:1993 Class B, with a magnetic drive, a dry dial register and a register that turns through 360°.",
    extra: [],
  },
  {
    slug: "upc-wmh-110", code: "UPC-WMH-110", type: "Woltman", service: "Hot", size: "40 – 400 mm", temp: "Up to 90 °C", standard: "ISO 4064:1993 Class B", img: "w-hot.webp",
    summary: "Woltman hot water meter for water up to 90 °C, 40 to 400 mm, to ISO 4064:1993 Class B, with a magnetic drive and a dry dial register.",
    extra: [],
  },
  {
    slug: "upc-wmsh-110", code: "UPC-WMSH-110", type: "Woltman", service: "Superhot", size: "40 – 200 mm", temp: "Up to 130 °C", standard: "ISO 4064:1993 Class B", img: "w-superhot.png",
    summary: "Woltman superhot water meter for water up to 130 °C, 40 to 200 mm, to ISO 4064:1993 Class B, with a magnetic drive and a dry dial register.",
    extra: [],
  },
];

export const METERS: RangeItem[] = RAW.map((r) => ({
  slug: r.slug,
  code: r.code,
  name: `UPC Instruments ${r.code} ${r.type.toLowerCase()} ${r.service.toLowerCase()} water meter`,
  group: `${r.type} meter`,
  brand: "UPC Instruments",
  image: `${IMG}/${r.img}`,
  badge: r.temp,
  summary: r.summary,
  cells: [r.type, r.size, r.temp, "Below 16 bar (232 psi)", r.standard],
  facets: { type: r.type, service: r.service },
  facts: [["Size", r.size], ["Water temperature", r.temp], ["Max pressure", "16 bar (232 psi)"], ["Standard", r.standard]],
  specs: [
    ["Model", r.code],
    ["Type", `${r.type}, ${r.service.toLowerCase()} water`],
    ["Size", r.size],
    ["Water temperature", r.temp],
    ["Max pressure", PRESSURE],
    ["ISO 4064 class", "Class B"],
    ["Standard", r.standard],
    ...r.extra,
    ["Features", r.type === "Multijet" ? MJ_FEATURES : W_FEATURES],
  ],
  search: `${r.code} ${r.slug} ${r.type} ${r.service} water meter ${r.size} ${r.standard}`,
}));
