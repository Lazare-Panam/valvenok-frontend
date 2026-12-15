"use client";

// Mars Valves brand page (Susin brand-page format). The series cards come straight
// from the Mars ball valve data used by /valves/mars-valves, so the two never drift.

import ViewWeekOutlinedIcon from "@mui/icons-material/ViewWeekOutlined";
import ViewColumnOutlinedIcon from "@mui/icons-material/ViewColumnOutlined";
import CallSplitOutlinedIcon from "@mui/icons-material/CallSplitOutlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import SavingsOutlinedIcon from "@mui/icons-material/SavingsOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import BrandView, { type BrandConfig } from "../_shared/BrandView";
import { MARS_BALL_VALVES_DATA } from "@/src/app/valves/mars-valves/components/data";

// psi → "bar (psi)", bar first (1 psi = 0.0689476 bar)
const barFirst = (s: string) =>
  s.replace(/(\d[\d,]*)\s*PSI/gi, (_, n: string) => {
    const psi = Number(n.replace(/,/g, ""));
    return `${Math.round(psi * 0.0689476)} bar (${psi.toLocaleString("en-GB")} psi)`;
  });

const GROUP: Record<string, string> = {
  "1-Piece": "two-piece",
  "2-Piece": "two-piece",
  "3-Piece": "three-piece",
  "Multi-Way": "multi-way",
  "Flanged Fire Safe": "flanged",
  Wafer: "flanged",
  Sanitary: "sanitary",
  Economical: "economical",
};

const CATEGORIES: BrandConfig["categories"] = [
  { id: "two-piece", title: "1 & 2-Piece", lead: "Compact threaded valves for utility, instrument air and process isolation.", icon: ViewColumnOutlinedIcon },
  { id: "three-piece", title: "3-Piece", lead: "In-line serviceable bodies, including API 607 fire-safe series.", icon: ViewWeekOutlinedIcon },
  { id: "multi-way", title: "Multi-Way", lead: "3, 4 and 5-way valves with L-port and T-port balls for diverting and mixing.", icon: CallSplitOutlinedIcon },
  { id: "flanged", title: "Flanged & Wafer", lead: "Flanged fire-safe and wafer valves to ANSI, PN and JIS.", icon: LocalFireDepartmentOutlinedIcon },
  { id: "sanitary", title: "Sanitary", lead: "Tri-clamp and sanitary ends for food, beverage and pharma lines.", icon: WaterDropOutlinedIcon },
  { id: "economical", title: "Economical", lead: "Lower-cost full-port valves for general service.", icon: SavingsOutlinedIcon },
];

const CARDS: BrandConfig["cards"] = MARS_BALL_VALVES_DATA.map((s) => ({
  key: s.slug,
  code: s.shortName.replace("Series ", "S"),
  name: s.name.replace(" — ", ": "),
  kind: s.category,
  cat: GROUP[s.category] ?? "two-piece",
  text: s.description,
  tag: `${s.sizeRange} · ${s.pressureRating === "See datasheet" ? "Pressure on datasheet" : barFirst(s.pressureRating)}`,
  img: s.imageUrl,
  href: `/valves/mars-valves/${s.slug}`,
}));

const FIRE_SAFE = MARS_BALL_VALVES_DATA.filter((s) => s.fireSafe === "API 607 Fire Safe").length;

const config: BrandConfig = {
  name: "Mars Valves",
  logo: "https://pblol2.blob.core.windows.net/valvenok-images/brands/mars.png",
  logoHeight: 60,
  h1: ["Mars", "Ball Valves"],
  heroText: `Every Mars ball valve series we stock and supply: ${CARDS.length} series of 1, 2 and 3-piece, multi-way, flanged fire-safe, wafer and sanitary ball valves in stainless steel, with a page for each series.`,
  heroTint: "#EAF4FF",
  website: { label: "Visit Mars Valvenok", url: "https://www.marsvalvenok.com/" },
  categories: CATEGORIES,
  cards: CARDS,
  stats: [
    { value: String(CARDS.length), unit: "series", label: "Mars ball valve series on Valvenok" },
    { value: '1/4" – 12"', unit: "", label: "Size range across the series" },
    { value: String(FIRE_SAFE), unit: "series", label: "API 607 fire-safe (83, 88, 90D, 91D)" },
    { value: "138", unit: "bar", label: "Up to 2,000 psi (series dependent)" },
  ],
  intro: {
    title: "Stainless Ball Valves For Isolation, Diverting And Hygienic Service",
    paragraphs: [
      "Mars Valves makes stainless steel ball valves, and Valvenok carries the range in the UK. The series run from compact 1-piece and 2-piece threaded valves for instrument air and utility lines, through 3-piece valves that can be serviced in the line, to flanged fire-safe and wafer valves for process pipework.",
      "Multi-way series 33, 36 and 39 divert or mix flow with L-port and T-port balls. Sanitary series 36SN, 50SN and 77SN have hygienic ends for food, beverage and pharmaceutical plants. Series 83, 88, 90D and 91D are API 607 fire safe. Series 22, 77, 77SN, 88, 90D, 94D and 99 have an ISO 5211 top for direct mounting of a pneumatic or electric actuator.",
      "Sizes run from 1/4\" to 12\". Pressure ratings depend on the series and size, up to 138 bar (2,000 psi) on threaded valves and ANSI class or PN ratings on flanged valves, so check the series page before you order.",
    ],
  },
  which: [
    { job: "Instrument air, utility and OEM lines", pick: "Series 10/10, 20/40 or 22", href: "/valves/mars-valves/series-20-40" },
    { job: "Valve you can service without cutting the pipe", pick: "3-piece Series 77, 83 or 88", href: "/valves/mars-valves/series-77" },
    { job: "Fire-safe service in oil, gas and refining", pick: "Series 83, 88, 90D or 91D (API 607)", href: "/valves/mars-valves/series-90d" },
    { job: "Diverting or mixing flow", pick: "Multi-way Series 33, 36 or 39", href: "/valves/mars-valves/series-36" },
    { job: "Food, beverage and pharma", pick: "Sanitary Series 36SN, 50SN or 77SN", href: "/valves/mars-valves/series-77sn" },
    { job: "Flanged process pipework on a budget", pick: "Series 94D or wafer Series 99", href: "/valves/mars-valves/series-94d" },
  ],
  guides: [
    { label: "L-Port vs T-Port 3-Way Ball Valves", href: "/news/l-port-vs-t-port-3-way-ball-valve" },
    { label: "Ball Valve vs Gate Valve", href: "/news/ball-valve-vs-gate-valve" },
    { label: "Actuator Sizing & Torque Guide", href: "/news/valve-actuator-sizing-torque-guide" },
  ],
  faq: [
    { icon: Inventory2OutlinedIcon, q: "Do you hold Mars ball valves in UK stock?", a: "Yes, Valvenok holds Mars ball valve stock in the UK. Stock changes week to week, so send us the series, size and end connection and we will confirm what is on the shelf and the lead time for anything that is not." },
    { icon: LocalFireDepartmentOutlinedIcon, q: "Which Mars series are fire safe?", a: "Series 83 and 88 (3-piece) and Series 90D and 91D (flanged) are API 607 fire safe. The other series are standard soft-seated ball valves." },
    { icon: StraightenOutlinedIcon, q: "What sizes and pressures do Mars valves cover?", a: "Sizes run from 1/4\" to 12\". Threaded series are rated up to 69 bar (1,000 psi) or 138 bar (2,000 psi) depending on series and size, and flanged series to ANSI Class 150/300, PN16/40 or JIS 10K/20K. Each series page lists its own rating." },
    { icon: BuildOutlinedIcon, q: "Can Mars ball valves be automated?", a: "Series 22, 77, 77SN, 88, 90D, 94D and 99 have an ISO 5211 mounting top, so a pneumatic or electric actuator fits directly. Tell us the valve and the actuation you want and we will quote the valve and actuator together." },
    { icon: LanguageOutlinedIcon, q: "Is Mars Valvenok part of the same group?", a: "Yes. Mars Valvenok is a sister website in our group with the Mars range on its own. You can buy the same series here on Valvenok, or visit marsvalvenok.com." },
  ],
  cta: {
    title: "Need A Mars Ball Valve?",
    text: "Send the size, end connection, pressure, media and whether it must be fire safe, and we will pick the series and quote it from UK stock where we can.",
    allHref: "/valves/mars-valves",
    allLabel: "Filter all Mars valves",
  },
  rangeTitle: "Mars Ball Valve Series",
};

export default function MarsBrandView() {
  return <BrandView config={config} />;
}
