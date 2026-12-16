"use client";

// Ball valves type page (new design, 15 Dec 2026). Figures from the product data in
// ./[id]/data.ts and the MARS series data; nothing new is claimed here.

import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import SettingsInputComponentOutlinedIcon from "@mui/icons-material/SettingsInputComponentOutlined";
import AltRouteOutlinedIcon from "@mui/icons-material/AltRouteOutlined";
import type { TypeConfig } from "../_pv/TypeView";
import ValveTypePage from "../_pv/ValveTypePage";
import RangeTable from "../_pv/RangeTable";
import { BALL_PRODUCTS } from "./[id]/data";

const P = Object.fromEntries(BALL_PRODUCTS.map((p) => [p.id, p]));
const MARS_LOGO = "https://pblol2.blob.core.windows.net/valvenok-images/brands/mars.png";

const CONFIG: TypeConfig = {
  kicker: "Process valves",
  h1: ["Industrial", "Ball Valves"],
  lead: "Floating and trunnion mounted ball valves for quarter-turn isolation and control, from 1/4\" threaded MARS valves to 48\" Pietro Fiorentini Deltaflux control ball valves rated to ANSI Class 2500.",
  heroImg: "https://pblol2.blob.core.windows.net/mars-valves/ball-valves/series90D.jpg",
  heroAlt: "MARS Series 90D flanged fire safe ball valve",
  tags: ["#trunnion", "#floating-ball", "#API-6D", "#API-607", "#3-way", "#actuated"],
  stats: [
    { value: "5 ranges", label: "Pietro Fiorentini, Cameron, Value Valves, Bettis and MARS" },
    { value: "Class 2500", label: "Highest ANSI / ASME class (Deltaflux, WKM 370D)" },
    { value: "DN 1200", label: "Largest size: 48\" Deltaflux" },
    { value: "17 series", label: "MARS 1-, 2-, 3-piece, multi-way, wafer and flanged" },
  ],
  intro: {
    h2: "Quarter-turn isolation and control",
    text: (
      <>
        A ball valve opens and closes with a quarter turn of a bored ball, so it shuts off tightly and opens to a nearly unrestricted flow path. In small sizes and lower classes the ball <strong>floats</strong>{" "}between two seats, as in the Value Valves 2-piece and most MARS series. In large bores and high ASME classes the ball is held top and bottom in a <strong>trunnion mounted</strong>{" "}design such as Pietro Fiorentini Deltaflux, which keeps the operating torque manageable. Valvenok supplies Cameron WKM 370D flanged ball valves to ASME Class 2500, Bettis RPX actuated stainless steel ball valves, and 17 MARS series including 3-way L-port and T-port, V-port, sanitary and API 607 fire safe designs. Send the size, class, media and how the valve is operated, and we’ll match a series and quote it.
      </>
    ),
  },
  series: {
    title: "Ball valve ranges",
    lead: "Each card opens the product page with full specs and a quote. The MARS card opens all 17 MARS series.",
    items: [
      { key: "deltaflux", title: "Deltaflux Control Ball Valve", sub: "Trunnion mounted · control & shut-off", text: "Modulates flow and pressure drop at high differential pressure and still shuts off tightly. Side entry or top entry, with DIB-1, DIB-2 or DBB seats per API 6D.", tags: ["2\"–48\"", "ANSI 150–2500", "-196°C to +425°C"], img: P["pf-deltaflux"].image, href: P["pf-deltaflux"].href, brand: "Pietro Fiorentini", brandLogo: P["pf-deltaflux"].brandLogo, badge: "API 6D" },
      { key: "wkm", title: "WKM 370D Flanged Ball Valve", sub: "Cameron · high-integrity isolation", text: "Flanged ball valve for oil & gas, petrochemical and refining service, rated to ASME Class 2500.", tags: ["2\"–16\"", "ASME 150–2500", "Flanged"], img: P["cameron-wkm-370d"].image, href: P["cameron-wkm-370d"].href, brand: "Cameron", brandLogo: P["cameron-wkm-370d"].brandLogo },
      { key: "vv2p", title: "2-Piece Floating Ball Valve", sub: "Value Valves · general process service", text: "Bi-directional floating ball with a blow-out proof stem, anti-static design and ISO 5211 top for an actuator. Fire safe to API 607.", tags: ["1/2\"–12\"", "ANSI 150/300LB", "PN10–PN40"], img: P["two-piece-ball-valve"].image, href: P["two-piece-ball-valve"].href, brand: "Value Valves", brandLogo: P["two-piece-ball-valve"].brandLogo, badge: "API 607" },
      { key: "rpx", title: "RPX Actuated Ball Valve", sub: "Bettis · automated on/off", text: "Stainless steel ball valve with ANSI 150 flanged ends, supplied actuated for automated flow control.", tags: ["NPS 1/2–8", "ANSI 150", "Actuated"], img: P["bettis-rpx"].image, href: P["bettis-rpx"].href, brand: "Bettis", brandLogo: P["bettis-rpx"].brandLogo },
      { key: "mars", title: "MARS Ball Valves", sub: "17 series · stainless & carbon steel", text: "1-, 2- and 3-piece, 3/4/5-way, sanitary, wafer and flanged fire safe ball valves in CF8M, CF3M and WCB, with PTFE or RTFE seats.", tags: ["1/4\"–12\"", "Up to 138 bar (2000 psi)", "API 607 options"], img: "https://pblol2.blob.core.windows.net/mars-valves/ball-valves/series-88.png", href: "/valves/mars-valves", brand: "Mars Valves", brandLogo: MARS_LOGO, cta: "View all 17 series" },
    ],
  },
  table: {
    title: "Ball valve ranges compared",
    lead: "Sizes and ratings as listed for each range. Exact figures depend on the model, size and material.",
    head: ["Range", "Brand", "Design", "Size", "Rating", "Ends"],
    rows: [
      [{ text: "Deltaflux", href: P["pf-deltaflux"].href }, "Pietro Fiorentini", "Trunnion mounted control ball valve", "2\"–48\" (DN 50–1200)", "ANSI Class 150–2500", "RF & RTJ flanged, butt weld"],
      [{ text: "WKM 370D", href: P["cameron-wkm-370d"].href }, "Cameron", "Flanged ball valve", "2\"–16\" (50–400 mm)", "ASME Class 150–2500", "Flanged"],
      [{ text: "2-Piece", href: P["two-piece-ball-valve"].href }, "Value Valves", "Floating ball, 2-piece body", "1/2\"–12\" (DN15–DN300)", "ANSI 150/300LB, PN10/16/25/40", "On request"],
      [{ text: "RPX", href: P["bettis-rpx"].href }, "Bettis", "Actuated stainless steel ball valve", "NPS 1/2–8 (DN 15–200)", "ANSI 150", "Flanged"],
      [{ text: "MARS (17 series)", href: "/valves/mars-valves" }, "Mars Valves", "1-, 2-, 3-piece, multi-way, wafer, flanged", "1/4\"–12\"", "Up to 138 bar (2000 psi); ANSI 150/300, PN16/40, JIS 10K/20K", "Threaded, socket & butt weld, flanged, wafer, tri-clamp"],
    ],
  },
  which: {
    title: "Which ball valve for which job",
    rows: [
      { need: "Control flow at high pressure drop, with tight shut-off", pick: "Pietro Fiorentini Deltaflux trunnion mounted control ball valve", href: P["pf-deltaflux"].href },
      { need: "Flanged isolation on a high-pressure oil & gas line", pick: "Cameron WKM 370D, ASME Class 150–2500", href: P["cameron-wkm-370d"].href },
      { need: "General process isolation, fire safe", pick: "Value Valves 2-piece floating ball valve, API 607", href: P["two-piece-ball-valve"].href },
      { need: "Automated on/off with an actuator fitted", pick: "Bettis RPX actuated stainless steel ball valve", href: P["bettis-rpx"].href },
      { need: "Divert or mix flow (3-way L-port or T-port)", pick: "MARS Series 33, 36 or 39 multi-way ball valves", href: "/valves/mars-valves/series-36" },
      { need: "Hygienic lines with tri-clamp ends", pick: "MARS sanitary Series 36SN, 50SN or 77SN", href: "/valves/mars-valves/series-50sn" },
    ],
  },
  notes: {
    title: "What to check before you order",
    lead: "Send these with your enquiry and we’ll match the series. If you’re unsure of any, send what you have.",
    items: [
      { heading: "Floating or trunnion", text: "Floating ball valves suit smaller sizes and lower classes. For large bores and high ASME classes, a trunnion mounted valve keeps the seat load and torque down." },
      { heading: "Size, class and ends", text: "Nominal size (NPS or DN), the ASME class or PN rating of the line, and the ends: flanged with face type, threaded (NPT, BSP), socket weld, butt weld, wafer or tri-clamp." },
      { heading: "Port and pattern", text: "Full or reduced port, and for 3-way valves the L-port or T-port pattern and the flow paths you need in each position." },
      { heading: "Media and materials", text: "What flows through the valve decides the body (CF8M, CF3M, WCB or alloys) and the seats (PTFE, RTFE, PEEK and others)." },
      { heading: "Fire safe and standards", text: "Say if you need API 607 fire safe, API 6D or other standards and certificates. Certification varies by model and is confirmed on the quote." },
      { heading: "Operation", text: "Lever, gear or actuator. For automated valves give the air or power supply and the fail-safe position; ISO 5211 tops take a direct-mount actuator." },
    ],
  },
  brands: {
    title: "The brands behind the range",
    items: [
      { name: "Pietro Fiorentini", logo: P["pf-deltaflux"].brandLogo, text: "Deltaflux control ball valves", href: "/brands/pietro-fiorentini" },
      { name: "Cameron", logo: P["cameron-wkm-370d"].brandLogo, text: "WKM 370D flanged ball valve", href: P["cameron-wkm-370d"].href },
      { name: "Value Valves", logo: P["two-piece-ball-valve"].brandLogo, text: "2-piece floating ball valves", href: "/brands/value-valves" },
      { name: "Bettis", logo: P["bettis-rpx"].brandLogo, text: "RPX actuated ball valves", href: P["bettis-rpx"].href },
      { name: "Mars Valves", logo: MARS_LOGO, text: "17 stainless steel ball valve series", href: "/brands/mars-valves" },
    ],
  },
  faq: {
    title: "Ball valve questions",
    items: [
      { icon: CompareArrowsOutlinedIcon, q: "Floating or trunnion mounted ball valve?", a: "In a floating ball valve the line pressure pushes the ball onto the downstream seat, which works well in small sizes and lower classes. A trunnion mounted ball is fixed top and bottom with spring-loaded seats, so the torque stays manageable in large bores and high ASME classes." },
      { icon: TuneOutlinedIcon, q: "Can a ball valve control flow?", a: "A standard ball valve is for on/off isolation. For control, use a characterised design such as the MARS V-port series or the Pietro Fiorentini Deltaflux control ball valve, which has a replaceable control trim." },
      { icon: AltRouteOutlinedIcon, q: "What is the difference between an L-port and a T-port 3-way valve?", a: "An L-port ball connects the common port to one of two outlets at a time, for diverting. A T-port ball can also connect all three ports, for mixing or diverting. Our guide shows the flow paths in each position." },
      { icon: LocalFireDepartmentOutlinedIcon, q: "Which ball valves are fire safe?", a: "The Value Valves 2-piece ball valve and the MARS Series 83, 88, 90D and 91D are fire safe to API 607. On Deltaflux, API 607 / API 6FA depends on the version and is confirmed on the quote." },
      { icon: LockOutlinedIcon, q: "What are DBB and DIB seats?", a: "Double block and bleed (DBB) means one valve seals against pressure from both ends, with a vent to bleed the cavity. DIB-1 has two bidirectional seats; DIB-2 has one self-relieving and one bidirectional seat. Deltaflux is offered with either." },
      { icon: SettingsInputComponentOutlinedIcon, q: "Can you supply the ball valve with an actuator?", a: "Yes. The Bettis RPX comes actuated, and the Value Valves 2-piece and several MARS series have an ISO 5211 top for a direct-mount pneumatic or electric actuator from our actuator range." },
    ],
  },
  guides: [
    { label: "L-port vs T-port 3-way ball valves", href: "/news/l-port-vs-t-port-3-way-ball-valve" },
    { label: "Ball valve vs gate valve", href: "/news/ball-valve-vs-gate-valve" },
    { label: "Butterfly vs ball vs gate valve", href: "/news/butterfly-valve-vs-ball-valve-vs-gate-valve" },
    { label: "MARS ball valves: all 17 series", href: "/valves/mars-valves" },
  ],
  cta: {
    title: "Need help choosing a ball valve?",
    text: "Send us the media, size, class, temperature and how the valve is operated, and we’ll recommend a series and quote it, with the actuator if you need one.",
  },
};

export default function BallValvesView() {
  return (
    <ValveTypePage c={CONFIG} models="/valves/industrial-valves/ball-valves/products" total={CONFIG.table!.rows.length} modelsLabel={`Compare all ${CONFIG.table!.rows.length} ranges`}
      specs={[["Ranges", "5"], ["Highest class", "ANSI / ASME 2500"], ["Sizes", "1/4\" to 48\""], ["Designs", "Floating · Trunnion · Multi-way"], ["Fire safe", "API 607 options"], ["Operation", "Lever · Gear · Actuated"]]}
      visual={{ draw: "ball", title: "How a ball valve works" }} />
  );
}

/** The table page at ./products: same rows, one source */
export function BallValvesTable() {
  return <RangeTable table={CONFIG.table!} title="Industrial ball valve ranges" back={{ href: "/valves/industrial-valves/ball-valves", label: "Ball valves overview" }} />;
}
