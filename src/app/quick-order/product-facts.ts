// Facts for each Quick Order part, worked out from its PANAM part number.
//
// PANAM codes read left to right: P + part type, then one token per end.
//   04, 06, 08 … = tube OD in sixteenths of an inch   M06, M08 … = metric tube OD in mm
//   4N = 1/4" NPT   4R = 1/4" ISO tapered (BSPT)   4G = 1/4" ISO parallel (BSPP)
//   16J = dash-16 37° JIC (1" tube, 1-5/16"-12 UN)   7S = 7/16"-20 SAE/MS
// e.g. PFC-16J-16R-SS = female connector, 1" JIC male x 1" BSPT female, SS316.
//
// Pressure figures are copied from PANAM's printed catalogues (see RATING_SOURCES).
// Where a catalogue gives no figure for a part, the page says to ask, rather than
// guessing (see memory: no over-promising claims; catalogue figures as printed).

import type { ProductQuickOrder } from "./product";

export type EndKind = "tube" | "npt" | "bspt" | "bspp" | "jic" | "sae";
export type Gender = "male" | "female";

export interface End {
  kind: EndKind;
  /** Nominal size as written on the page, e.g. 1/4" or 6mm. */
  size: string;
  gender?: Gender;
  swivel?: boolean;
  /** Dash size for JIC / SAE ends. */
  dash?: number;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface Rating {
  /** Short form for the spec table and meta description. */
  value: string;
  /** One-sentence explanation shown in the description. */
  note: string;
}

export interface Variant {
  sku: string;
  label: string;
  href: string;
}

/** Catalogue data for a valve that the part code alone can't give. */
interface ValveDetail {
  rows: SpecRow[];
  ratingNote: string;
  features: string[];
  applications: string;
  overview: string;
  variants: Variant[];
}

const PCV = "/valves/instrumentation-valves/check-valves/";
const pcv = (sku: string, label: string): Variant => ({ sku, label, href: PCV + sku });

// PANAM Check Valves catalogue (Rev/02/2026): pressure & temperature ratings,
// materials of construction, dimensions and ordering information.
// A code with no cracking-pressure suffix is the standard 1/3 psi spring.
const VALVE_DETAILS: Record<string, ValveDetail> = {
  "PCV-08-SS-FF": {
    rows: [
      { label: "Cracking pressure", value: "1/3 psi (0.02 bar) standard; fixed points from 1/3 to 25 psi (0.02 to 1.75 bar) to order" },
      { label: "Working temperature", value: "-26°C to 190°C (-15°F to 375°F) with the standard Viton (FKM) O-ring" },
      { label: "Seal", value: "Viton (FKM) O-ring; Buna-N, neoprene or Kalrez (FFKM) to order" },
      { label: "Internal design", value: "Spring-loaded poppet: 316 SS poppet, 302 SS spring" },
      { label: "Flow direction", value: "Arrow marked on the body (inlet to outlet)" },
      { label: "Length / hex", value: "84 mm long, 32 mm hex" },
    ],
    ratingNote: "PANAM rates its SS316 check valves from 1/8\" to 1\" at 6,000 psig (414 bar) cold working pressure; 10,000 psig versions are made to order. Each valve is factory tested for crack and reseal. PANAM gives no seat leakage figure, so where reverse flow must be fully stopped, ask us before ordering.",
    features: [
      "1/2\" female NPT ends, sealed on the thread taper with PTFE tape or thread sealant; flow arrow on the body.",
      "Spring-loaded poppet with a Viton (FKM) O-ring seal opens at 1/3 psi (0.02 bar) as standard.",
      "Other fixed cracking pressures from 1/3 to 25 psi (0.02 to 1.75 bar) to order.",
      "Rated 6,000 psig (414 bar) cold working pressure in SS316.",
      "100% factory tested for crack and reseal.",
    ],
    applications: "Pump discharge lines, backflow protection on instrument and sampling lines, and chemical injection points, as well as pneumatic and compressed air lines.",
    overview: "A check valve lets flow pass in one direction only. In this PANAM poppet design, a spring holds the poppet and its O-ring against the seat; when inlet pressure exceeds the cracking pressure the poppet lifts and flow passes, and when flow stops or reverses the spring and back pressure reseat it. PANAM notes that a valve left idle for a while may first crack above its set pressure.",
    variants: [
      pcv("PCV-08-SS-MM", '1/2" male NPT x male NPT'),
      pcv("PCV-08-SS-OD", '1/2" OD tube both ends'),
      pcv("PCV-08-08-SS-MOD", '1/2" male NPT x 1/2" OD tube'),
      pcv("PCV-08-M12-SS-MOD", '1/2" male NPT x 12mm OD tube'),
      pcv("PCV-02-SS-FF", '1/8" female NPT x female NPT'),
      pcv("PCV-04-SS-FF", '1/4" female NPT x female NPT'),
      pcv("PCV-06-SS-FF", '3/8" female NPT x female NPT'),
      pcv("PCV-12-SS-FF", '3/4" female NPT x female NPT'),
      pcv("PCV-16-SS-FF", '1" female NPT x female NPT'),
    ],
  },
};

export function getValveDetail(sku: string): ValveDetail | undefined {
  return VALVE_DETAILS[sku];
}

export interface ProductFacts {
  ends: End[];
  /** Ferrules and nuts are components, not fittings with ends. */
  component: boolean;
  valve: boolean;
  rating: Rating;
  specRows: SpecRow[];
}

const SIXTEENTHS: Record<number, string> = {
  1: '1/16"', 2: '1/8"', 3: '3/16"', 4: '1/4"', 5: '5/16"', 6: '3/8"', 8: '1/2"', 10: '5/8"',
  12: '3/4"', 14: '7/8"', 16: '1"', 20: '1-1/4"', 24: '1-1/2"', 32: '2"',
};

// 37° JIC (SAE J514) thread for each dash size — PANAM JIC catalogue.
const JIC_THREAD: Record<number, string> = {
  2: '5/16"-24 UNF', 3: '3/8"-24 UNF', 4: '7/16"-20 UNF', 5: '1/2"-20 UNF', 6: '9/16"-18 UNF',
  8: '3/4"-16 UNF', 10: '7/8"-14 UNF', 12: '1-1/16"-12 UN', 14: '1-3/16"-12 UN', 16: '1-5/16"-12 UN',
  20: '1-5/8"-12 UN', 24: '1-7/8"-12 UN', 32: '2-1/2"-12 UN',
};

// PANAM Pipe Fittings and Tube Fittings catalogues: pressure ratings for 316 SS
// pipe thread ends at ambient temperature (ASME B31.3). [psig, bar]
const PIPE_THREAD_RATING: Record<string, { male: [number, number]; female: [number, number] }> = {
  '1/16"': { male: [11000, 757], female: [6700, 460] },
  '1/8"': { male: [10000, 690], female: [6500, 447] },
  '1/4"': { male: [8000, 551], female: [6600, 454] },
  '3/8"': { male: [7800, 537], female: [5300, 365] },
  '1/2"': { male: [7700, 530], female: [4900, 337] },
  '3/4"': { male: [7300, 502], female: [4600, 316] },
  '1"': { male: [5300, 365], female: [4400, 303] },
  '1-1/4"': { male: [6000, 410], female: [5000, 344] },
  '1-1/2"': { male: [5000, 344], female: [4600, 317] },
  '2"': { male: [3900, 268], female: [3900, 268] },
};

// PANAM JIC Fittings catalogue, "Allowable Working Pressure Ratings",
// column "Fittings with Pipe Threads (psi)", by dash size.
const JIC_PIPE_THREAD_PSI: Record<number, number> = {
  2: 5000, 3: 5000, 4: 5000, 5: 5000, 6: 5000, 8: 4000, 10: 3000, 12: 3000, 14: 2500, 16: 2000,
  20: 1150, 24: 1000, 32: 1000,
};

const psi = (n: number) => `${n.toLocaleString("en-GB")} psi`;
const bar = (n: number) => `${Math.round(n).toLocaleString("en-GB")} bar`;

function tubeSize(tok: string): string | undefined {
  const metric = tok.match(/^M(\d+)$/);
  if (metric) return `${Number(metric[1])}mm`;
  if (/^\d{2}$/.test(tok)) return SIXTEENTHS[Number(tok)];
  return undefined;
}

function threadEnd(tok: string, gender?: Gender): End | undefined {
  const m = tok.match(/^(\d+)([NRGJS])$/);
  if (!m) return undefined;
  const n = Number(m[1]);
  const kind = ({ N: "npt", R: "bspt", G: "bspp", J: "jic", S: "sae" } as const)[m[2] as "N" | "R" | "G" | "J" | "S"];
  if (kind === "sae") return { kind, size: '7/16"-20 UNF', dash: n === 7 ? 4 : undefined, gender };
  if (kind === "jic") return { kind, size: SIXTEENTHS[n] ?? `-${n}`, dash: n, gender };
  return { kind, size: SIXTEENTHS[n] ?? `${n}/16"`, gender };
}

const tube = (size: string): End => ({ kind: "tube", size });

/** The ends of a part, from its code. Returns [] when the code can't be read. */
function readEnds(p: ProductQuickOrder): End[] {
  const parts = p.sku.split("-");
  const type = parts[0].slice(1);
  const toks = parts.slice(1).filter((t) => !["SS", "SWL", "FSWL", "10K", "15K"].includes(t));
  const swivel = /-SWL|FSWL/.test(p.sku);
  const t = (i: number, g?: Gender) => threadEnd(toks[i], g);
  const tb = (i: number) => { const s = tubeSize(toks[i]); return s ? tube(s) : undefined; };
  const any = (i: number, g?: Gender) => tb(i) ?? t(i, g);
  const list = (...e: (End | undefined)[]) => (e.every(Boolean) ? (e as End[]) : []);

  switch (type) {
    case "MC": return list(tb(0), t(1, "male"));
    case "FC": return toks[0].endsWith("J") ? list(t(0, "male"), t(1, "female")) : list(tb(0), t(1, "female"));
    case "LME": return list(t(0, "male"), t(1, "male"));
    case "ME":
      if (swivel) { const e = t(0, "male"); return e ? [e, { ...e, gender: "female", swivel: true }] : []; }
      return list(tb(0), t(1, "male"));
    case "MBT": return list(tb(0), tb(0), t(1, "male"));
    case "U": case "UE": return list(tb(0), tb(0));
    case "UT":
      if (swivel) { const e = t(0); return e ? [e, e, e].map((x) => ({ ...x, swivel: true })) : []; }
      return list(tb(0), tb(0), tb(0));
    case "RUT": return list(tb(0), tb(1), tb(2));
    case "BU": return tb(0) ? list(tb(0), tb(0)) : list(t(0, "male"), t(0, "male"));
    case "TC": case "TP": return list(tb(0));
    case "HN": case "CN": return list(t(0, "male"), t(toks[1] ? 1 : 0, "male"));
    case "HRN": return list(t(0, "male"), t(1, "male"));
    case "HC": return list(t(0, "female"), t(0, "female"));
    case "HP": return list(t(0, "male"));
    case "RB": return list(t(0, "male"), t(1, "female"));
    case "SE": return list(t(0, "male"), t(0, "female"));
    case "FT": return list(t(0, "female"), t(0, "female"), t(0, "female"));
    case "SC": { const a = t(0, "male"), b = t(1, "female"); return a && b ? [a, { ...b, swivel: true }] : []; }
    case "A":
      if (p.sku.includes("FSWL")) { const e = t(0, "female"); return e ? [{ ...e, swivel: true }] : []; }
      // PANAM adapters list the female end first, except male x SAE/MS female.
      if (toks[1]?.endsWith("S")) return list(t(0, "male"), t(1, "female"));
      return list(any(0, "female"), any(1, "male"));
    default: return [];
  }
}

/** Valve ends come from the listed specs: the codes vary by valve series. */
function valveEnds(p: ProductQuickOrder): End[] {
  const s = p.specs ?? {};
  if (s.tubeOD) return [tube(s.tubeOD), tube(s.tubeOD)];
  const size = s.pipeSize;
  if (!size) return [];
  const female = /female/i.test(s.endConnection ?? "");
  // PANAM valve codes add G for BSPP; a plain size number is NPT (as on the
  // NPT-listed PBV-2-S-04-FF and PCV-08-SS-FF).
  const kind: EndKind = /BSPP/.test(s.threadType ?? "") ? "bspp" : "npt";
  const e: End = { kind, size, gender: female ? "female" : "male" };
  return s.ports === "3-Way" ? [e, e, e] : [e, e];
}

export function endText(e: End): string {
  switch (e.kind) {
    case "tube": return `${e.size} OD tube, twin-ferrule`;
    case "jic": return `${e.size} JIC 37° ${e.gender ?? ""}, ${JIC_THREAD[e.dash!] ?? ""} (-${e.dash})`.replace(/\s+,/, ",").replace(/  +/g, " ");
    case "sae": return `${e.size} SAE/MS ${e.gender ?? ""} (-${e.dash ?? 4})`.replace(/  +/g, " ");
    default: {
      const name = e.kind.toUpperCase();
      return [e.size, name, e.gender, e.swivel ? "swivel" : ""].filter(Boolean).join(" ");
    }
  }
}

/** Short form for titles: 1" JIC, 1/4" BSPT, 6mm OD. */
export function endShort(e: End): string {
  if (e.kind === "tube") return `${e.size} OD`;
  if (e.kind === "sae") return `${e.size} SAE`;
  return `${e.size} ${e.kind.toUpperCase()}`;
}

export const SEAL_TEXT: Record<EndKind, string> = {
  tube: "Twin-ferrule compression end: as the nut is tightened the front ferrule seals against the tube and the fitting body, and the back ferrule grips the tube.",
  jic: "37° JIC flare end: seals metal to metal on the 37° flare cone, so no thread sealant or tape is needed.",
  bspt: "BSPT end: a tapered thread that seals on the thread itself, so use PTFE tape or a thread sealant.",
  npt: "NPT end: a tapered thread that seals on the thread itself, so use PTFE tape or a thread sealant.",
  bspp: "BSPP end: a parallel thread that does not seal on the thread; the seal is made at the port face with a bonded washer, gasket or O-ring.",
  sae: "SAE/MS straight-thread end: seals with an O-ring, not on the thread.",
};

export const STANDARD_TEXT: Record<EndKind, string> = {
  tube: "",
  jic: "37° JIC: SAE J514",
  bspt: "BSPT: ISO 7-1 (R male, Rc female)",
  npt: "NPT: ASME B1.20.1",
  bspp: "BSPP: ISO 228-1 (G)",
  sae: "SAE/MS: SAE J475",
};

function rate(p: ProductQuickOrder, ends: End[], component: boolean, valve: boolean): Rating {
  const listed = p.specs?.maxPressure;
  if (listed) {
    const n = Number(listed.replace(/[^\d]/g, ""));
    return {
      value: `${psi(n)} (${bar(n * 0.0689476)})`,
      note: VALVE_DETAILS[p.sku]?.ratingNote ?? `PANAM lists this part at ${psi(n)} maximum working pressure.`,
    };
  }
  // A valve's rating is set by its body, seat and seals, not its end threads.
  if (valve) return askUs();
  const kinds = new Set(ends.map((e) => e.kind));
  if (component || (ends.length && ends.every((e) => e.kind === "tube"))) {
    return {
      value: "Rated to the tubing used",
      note: "PANAM rates its tube fitting ends to the working pressure of the tubing they are fitted to, which depends on the tube's OD and wall thickness. Ask us for the rating of your tube size and wall.",
    };
  }
  if (kinds.has("jic")) {
    const jic = ends.find((e) => e.kind === "jic")!;
    const other = ends.filter((e) => e.kind !== "jic");
    const n = JIC_PIPE_THREAD_PSI[jic.dash!];
    if (n && other.length && other.every((e) => e.kind === "npt" || e.kind === "bspt")) {
      return {
        value: `${psi(n)} (${bar(n * 0.0689476)})`,
        note: `PANAM's JIC catalogue rates dash -${jic.dash} JIC fittings with pipe threads at ${psi(n)} working pressure. The catalogue notes that its table is given for low carbon steel, so ask us to confirm the SS316 rating for critical service.`,
      };
    }
    return askUs();
  }
  if (ends.some((e) => e.swivel) || kinds.has("sae") || ends.length === 0) return askUs();
  const threads = ends.filter((e) => e.kind !== "tube");
  const rows = threads.map((e) => PIPE_THREAD_RATING[e.size]?.[e.gender ?? "male"]);
  if (rows.some((r) => !r)) return askUs();
  const [lowPsi, lowBar] = rows.reduce((a, b) => (b![0] < a![0] ? b : a))!;
  if (kinds.has("tube")) {
    if (kinds.has("bspp")) {
      return {
        value: "Rated to the tubing used; ask us for the BSPP end",
        note: "PANAM rates the tube end to the working pressure of the tubing used. Its catalogue gives no single figure for this BSPP end, so ask us to confirm the rating for your application.",
      };
    }
    return {
      value: `Thread end ${psi(lowPsi)} (${bar(lowBar)}); tube end rated to the tubing`,
      note: `PANAM rates this thread end at ${psi(lowPsi)} (${bar(lowBar)}) in SS316 at ambient temperature (ASME B31.3). The tube end is rated to the tubing used, and the fitting as a whole takes the lower of the two.`,
    };
  }
  return {
    value: `${psi(lowPsi)} (${bar(lowBar)})`,
    note: `PANAM's catalogue rates SS316 pipe thread ends of this size at ${psi(lowPsi)} (${bar(lowBar)}) at ambient temperature (ASME B31.3); a fitting is rated to its lowest-rated end.`,
  };
}

function askUs(): Rating {
  return {
    value: "Ask us to confirm",
    note: "PANAM's catalogue does not give a single pressure figure for this part, so ask us to confirm the working pressure for your application.",
  };
}

const VALVE_SPEC_LABELS: Record<string, string> = {
  series: "Series",
  configuration: "Configuration",
  ports: "Ports",
  stemSeal: "Stem seal",
  seatMaterial: "Seat",
  handleType: "Handle",
};

// MARS valves: everything comes from the stock list and MARS price list,
// in the order a buyer reads it.
const MARS_ROWS: [string, string][] = [
  ["series", "Series"],
  ["design", "Design"],
  ["size", "Size"],
  ["endConnection", "End connection"],
  ["port", "Port"],
  ["operation", "Operation"],
  ["endCap", "End cap"],
  ["material", "Material"],
  ["seatMaterial", "Seat"],
  ["maxPressure", "Max working pressure"],
  ["priceListItem", "MARS price-list item"],
];

function marsFacts(p: ProductQuickOrder): ProductFacts {
  const s = p.specs ?? {};
  const specRows: SpecRow[] = [{ label: "Part type", value: `MARS ${p.category}` }];
  for (const [k, label] of MARS_ROWS) if (s[k]) specRows.push({ label, value: s[k] });
  return {
    ends: [],
    component: false,
    valve: true,
    rating: {
      value: s.maxPressure ?? "Ask us to confirm",
      note: s.maxPressure
        ? `MARS lists this series at ${s.maxPressure}; ask us to confirm the rating for your size, temperature and media.`
        : "Ask us to confirm the working pressure for your application.",
    },
    specRows,
  };
}

export function getProductFacts(p: ProductQuickOrder): ProductFacts {
  if (p.brand === "MARS") return marsFacts(p);
  const component = ["Front Ferrule", "Back Ferrule", "Nut"].includes(p.category);
  const valve = /Valve$/.test(p.category);
  const ends = component ? [] : valve ? valveEnds(p) : readEnds(p);
  const rating = rate(p, ends, component, valve);

  const rows: SpecRow[] = [{ label: "Part type", value: p.category }];
  if (p.catalogueName) rows.push({ label: "PANAM catalogue name", value: p.catalogueName });
  if (component) {
    rows.push({ label: "Fits tube OD", value: p.specs?.tubeOD ?? "" });
  } else if (p.category === "Tube Plug") {
    rows.push({ label: "Fits", value: `${ends[0]?.size ?? p.specs?.tubeOD} tube fitting port (seals it off)` });
  } else if (p.category === "Tube Cap") {
    rows.push({ label: "Fits", value: `${ends[0]?.size ?? p.specs?.tubeOD} OD tube (caps the tube end), twin-ferrule` });
  } else if (ends.length) {
    const same = ends.every((e) => endText(e) === endText(ends[0]));
    if (same && ends.length > 1) {
      rows.push({ label: valve ? (ends.length === 3 ? "All three ports" : "Inlet and outlet") : ends.length === 3 ? "All three ends" : "Both ends", value: endText(ends[0]) });
    } else if (ends.length === 1) {
      rows.push({ label: "End", value: endText(ends[0]) });
    } else {
      ends.forEach((e, i) => rows.push({ label: `End ${i + 1}${p.category.includes("Tee") && i === 2 ? " (branch)" : ""}`, value: endText(e) }));
    }
  }
  if (valve) {
    for (const [k, label] of Object.entries(VALVE_SPEC_LABELS)) {
      const v = p.specs?.[k];
      if (v) rows.push({ label, value: v });
    }
  }
  rows.push({ label: "Material", value: p.specs?.material ?? "SS316" });
  rows.push({ label: "Max working pressure", value: rating.value });
  rows.push(...(VALVE_DETAILS[p.sku]?.rows ?? []));
  const standards = [...new Set(ends.map((e) => STANDARD_TEXT[e.kind]).filter(Boolean))];
  if (standards.length) rows.push({ label: "Thread standard", value: standards.join("; ") });

  return { ends, component, valve, rating, specRows: rows.filter((r) => r.value) };
}
