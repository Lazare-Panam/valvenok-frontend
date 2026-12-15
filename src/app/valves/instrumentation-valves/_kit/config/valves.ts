// Copy for the instrumentation valves type page and the ball, check and relief
// valve model lists. Ratings: model data first, then Panam's published series figures.

import type { ListConfig, OverviewConfig } from "../types";
import { SPRINGS } from "../data/api";
import { barPsiRange } from "../units";
import { NEEDLE_MODELS } from "../data/needle";

const IV = "/valves/instrumentation-valves";
const back = { href: IV, label: "Instrumentation valves" };

export const BALL_LIST: ListConfig = {
  title: "Instrumentation ball valves",
  intro: "Panam floating ball valves in 316 stainless steel for quarter-turn isolation in instrument and process lines: 2-way valves rated to 689 bar (10,000 psi), 3-way valves rated to 414 bar (6,000 psi) and high bore valves for higher flow. Every part number has its own page.",
  back, image: "https://pblol2.blob.core.windows.net/panam-images/products/ball-valves/PBV-2-S-04-FF-1.png", imageAlt: "Panam 2-way instrumentation ball valve",
  chips: ["316 stainless steel", "2-way, 3-way, high bore", "Up to 689 bar (10,000 psi)", "Delrin seat", "Colour-coded handles"],
  columns: ["Series", "Size", "Ends", "Thread", "Pattern", "Pressure"],
  facets: [{ key: "series", title: "Series" }, { key: "pattern", title: "Pattern" }, { key: "ends", title: "Ends" }, { key: "thread", title: "Thread" }, { key: "size", title: "Size" }, { key: "handle", title: "Handle" }],
  placeholder: "Search part number, e.g. PBV-2-S-04-FF",
  params: { series: "series" },
  sections: [
    {
      id: "series", kicker: "Series", title: "2-way, 3-way or high bore?",
      table: {
        head: ["Series", "Use it for", "Working pressure"],
        rows: [
          ["2-way", "On/off isolation of a single line", "689 bar (10,000 psi)"],
          ["3-way", "Switching one supply between two lines, or two sources into one", "414 bar (6,000 psi)"],
          ["High bore", "Higher flow, for drains, sampling and bypass lines", "As listed per part number; others confirm on request"],
        ],
        caption: "Ratings as published by Panam for each series, or as listed on the part number.",
      },
      links: [{ href: "/news/l-port-vs-t-port-3-way-ball-valve", label: "L-port vs T-port 3-way ball valves" }, { href: "/news/ball-valve-vs-gate-valve", label: "Ball valve vs gate valve" }],
    },
    {
      id: "choose", kicker: "Choosing", title: "How to pick a part number",
      points: [
        { icon: "speed", title: "Pressure", text: "Check the working pressure on the row against your line, including test pressure." },
        { icon: "straighten", title: "Size and ends", text: "Tube fitting, NPT, BSPT (ISO tapered), BSPP (ISO parallel) or metric, female or male." },
        { icon: "compare", title: "Straight or angle", text: "A straight body for inline runs, an angle body where the line turns 90°." },
        { icon: "tune", title: "Handle colour", text: "Colour-coded handles help mark service lines on a panel." },
      ],
    },
  ],
  faq: [
    { icon: "swap", q: "Ball valve or needle valve?", a: "Use a ball valve for fast quarter-turn on/off with little pressure drop. Use a needle valve when you need to throttle, meter or isolate an instrument slowly." },
    { icon: "hub", q: "What is a 3-way ball valve for?", a: "It has three ports, so one valve can send a supply to either of two lines, or choose between two sources. It replaces two valves and a tee." },
    { icon: "speed", q: "What pressure are the high bore valves rated to?", a: "Some high bore part numbers carry a 6K or 10K rating in the part number, shown in the list as 414 bar (6,000 psi) or 689 bar (10,000 psi). For the others, the rating is confirmed on request." },
    { icon: "verified", q: "Can I get material or test certificates?", a: "Yes. Ask for the certificates you need when you request a quote and we will confirm what is available for that part number." },
  ],
  faqTitle: "Ball valve questions",
};

export const CHECK_LIST: ListConfig = {
  title: "PCV instrumentation check valves",
  intro: "Panam PCV inline check valves in 316 stainless steel, rated to 414 bar (6,000 psi). They let flow pass one way and close against reverse flow, with tube OD, female NPT and male NPT ends from 1/8\" to 1\" and 6 to 25mm.",
  back, image: "https://pblol2.blob.core.windows.net/panam-images/products/check-valves/c1.png", imageAlt: "Panam PCV inline check valve",
  chips: ["316 stainless steel", "414 bar (6,000 psi)", "Tube OD, female NPT, male NPT", '1/8" to 1"', "Cracking pressure to order"],
  columns: ["Size", "Inlet", "Outlet", "Pressure"],
  facets: [{ key: "inlet", title: "Inlet" }, { key: "outlet", title: "Outlet" }, { key: "size", title: "Size" }],
  placeholder: "Search part number, e.g. PCV-08-SS-FF",
  sections: [
    {
      id: "how", kicker: "How it works", title: "How an inline check valve works",
      paras: [
        "A spring holds the valve closed until the inlet pressure overcomes it: that point is the cracking pressure. Flow then passes; if it reverses, the spring and the back pressure close the valve.",
        "Use check valves to stop backflow into pumps, compressors, sample systems and purge lines, or to keep two gas supplies from mixing.",
      ],
      aside: { title: "PCV at a glance", rows: [["Working pressure", "414 bar (6,000 psi)"], ["Body", "316 stainless steel"], ["Ends", "Tube OD, female NPT, male NPT"], ["Sizes", '1/8" to 1", 6 to 25mm'], ["Cracking pressure", "Specify when ordering"]] },
    },
  ],
  faq: [
    { icon: "tune", q: "What cracking pressures are available?", a: "Panam lists cracking pressure options from 1/3 psi up to 100 psi (0.02 to 6.9 bar). Tell us the one you need when you ask for a quote." },
    { icon: "compare", q: "Can the inlet and outlet ends be different?", a: "Yes. Some part numbers combine a tube OD inlet with a threaded outlet, or a male thread with a female thread. Filter the list by inlet and outlet." },
    { icon: "shield", q: "Is a check valve a shut-off valve?", a: "No. A check valve only stops reverse flow; it is not a positive shut-off. Fit an isolation valve where you need to close the line for maintenance." },
    { icon: "verified", q: "Can I get material or test certificates?", a: "Yes. Ask for the certificates you need when you request a quote and we will confirm what is available for that part number." },
  ],
  faqTitle: "Check valve questions",
};

export const RELIEF_LIST: ListConfig = {
  title: "Instrumentation relief valves",
  intro: `Panam spring-loaded relief valves in 316 stainless steel for instrument, sampling and hydraulic lines: RVL low pressure, RVH high pressure, PRVH-10K and PRVH-15K, with set pressures from ${barPsiRange(50, 15000)}. FKM seals as standard.`,
  back, image: "https://pblol2.blob.core.windows.net/panam-images/products/reflief-valves/relief-no-bg.png", imageAlt: "Panam instrumentation relief valve",
  chips: ["316 stainless steel", "RVL, RVH, PRVH", "Set 3.4 to 1,034 bar (50 to 15,000 psi)", "NPT, BSPT, BSPP, tube", "FKM seals"],
  columns: ["Series", "Size", "Ends", "Thread", "Spring", "Set range"],
  facets: [{ key: "series", title: "Series" }, { key: "spring", title: "Spring" }, { key: "ends", title: "Ends" }, { key: "thread", title: "Thread" }, { key: "size", title: "Size" }],
  placeholder: "Search part number, e.g. PRVH-SS-04-FF-10K",
  params: { series: "series" },
  sections: [
    {
      id: "springs", kicker: "Springs", title: "Choosing a spring",
      paras: ["Pick the spring whose range brackets your set pressure; the valve is then adjusted to your set point within it. Springs are colour-coded so the fitted range can be checked on site."],
      table: {
        head: ["Spring", "Colour", "Set pressure range", "Series"],
        rows: Object.entries(SPRINGS).map(([k, s]) => [k, s.colour, barPsiRange(s.lo, s.hi), k === "A" ? "RVL, RVH" : k === "I" ? "PRVH-10K" : k === "J" ? "PRVH-15K" : "RVH"]),
      },
    },
    {
      id: "safety", kicker: "Good to know", title: "Relief valve or safety valve?",
      paras: ["These valves protect instrument lines and small systems against overpressure. They are not a substitute for a code-certified safety valve on a boiler or pressure vessel; for those, see our safety and relief valve range."],
      links: [{ href: "/valves/safety-relief-valves", label: "Safety and relief valves" }],
    },
  ],
  faq: [
    { icon: "tune", q: "What spring ranges are available?", a: "Ten colour-coded springs cover 3.4 to 1,034 bar (50 to 15,000 psi), from A (white) to J (red). Choose the spring whose range brackets your set pressure, then adjust the valve to the exact set point." },
    { icon: "plumbing", q: "Which connections can I choose?", a: "NPT, BSPT and BSPP threads in 1/4\", 3/8\" and 1/2\", M20x1.5, and 6, 8, 10 and 12mm tube ends. End styles are female × female, male × female, male × tube OD and tube fitting." },
    { icon: "shield", q: "Can an instrumentation relief valve be used as a safety valve?", a: "Not where a code requires a certified safety valve. These valves protect instrument, sampling and hydraulic lines; boilers and pressure vessels need a safety valve certified to the relevant code. Ask us which certificates are available for a given model." },
  ],
  faqTitle: "Relief valve questions",
};

const needleCount = Object.values(NEEDLE_MODELS).reduce((n, m) => n + m.length, 0);

export const INSTR_OVERVIEW: OverviewConfig = {
  kicker: "Valves & manifolds",
  h1: "Instrumentation valves",
  lead: "Panam needle, ball, check and relief valves in 316 stainless steel for instrument, sampling and small-bore process lines, plus double block & bleed valves and instrument manifolds. Every part number has its own page with specifications and a quote button.",
  chips: ["316 stainless steel", "Up to 1,379 bar (20,000 psi)", "NPT, BSPT, BSPP, metric, tube OD", "Panam group brand"],
  image: "https://pblol2.blob.core.windows.net/panam-images/products/needle-valves/hp-no-bg.png",
  imageAlt: "Panam stainless steel instrumentation valve",
  primary: { href: "#range", label: "Browse the range" },
  secondary: { href: "#compare", label: "Which valve does what" },
  cardsTitle: "Instrumentation valve families",
  cardsLead: "Open a family for its model list. Needle valves are split into four series; the others list every part number on one page.",
  cards: [
    { title: "Needle valves", text: "Fine flow control and instrument isolation: IB, HB, HP and SB series, with block & bleed versions.", tag: "Up to 1,379 bar (20,000 psi)", href: `${IV}/needle-valves`, img: "https://pblol2.blob.core.windows.net/panam-images/products/needle-valves/hp-no-bg.png", count: `${needleCount} models` },
    { title: "Ball valves", text: "Quarter-turn isolation: 2-way, 3-way and high bore floating ball valves with tube and threaded ends.", tag: "Up to 689 bar (10,000 psi)", href: `${IV}/ball-valves`, img: "https://pblol2.blob.core.windows.net/panam-images/products/ball-valves/PBV-2-S-04-FF-1.png" },
    { title: "Check valves", text: "PCV inline check valves that stop reverse flow, with the cracking pressure chosen to order.", tag: "414 bar (6,000 psi)", href: `${IV}/check-valves`, img: "https://pblol2.blob.core.windows.net/panam-images/products/check-valves/c1.png" },
    { title: "Relief valves", text: "Spring-loaded RVL, RVH and PRVH relief valves with ten colour-coded spring ranges.", tag: "Set to 1,034 bar (15,000 psi)", href: `${IV}/relief-valves`, img: "https://pblol2.blob.core.windows.net/panam-images/products/reflief-valves/relief-no-bg.png" },
    { title: "Double block & bleed valves", text: "Two isolation valves and a bleed in one body, with flanged or threaded ends.", tag: "Class 150 to 2500", href: "/dbb-manifolds/double-block-and-bleed-valves", img: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/dbb-fxf.webp" },
    { title: "Instrument manifolds", text: "2, 3 and 5-valve manifolds for gauges and differential pressure transmitters.", tag: "Up to 689 bar (10,000 psi)", href: "/dbb-manifolds/manifolds", img: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/5vm-cover.webp" },
  ],
  sections: [
    {
      id: "compare", kicker: "Compare", title: "Which valve does what",
      table: {
        head: ["Valve", "What it does", "Typical use", "Working pressure"],
        rows: [
          ["Needle valve", "Throttles and isolates with a fine tapered stem", "Gauge and transmitter isolation, sampling, purge and metering", "414 bar (6,000 psi) to 1,379 bar (20,000 psi)"],
          ["Ball valve", "Quarter-turn on/off with low pressure drop", "Line isolation, switching between lines (3-way)", "Up to 689 bar (10,000 psi)"],
          ["Check valve", "Lets flow pass one way only", "Stopping backflow into pumps, compressors and sample lines", "414 bar (6,000 psi)"],
          ["Relief valve", "Opens at a set pressure to protect the line", "Overpressure protection of instrument and hydraulic lines", "Set 3.4 to 1,034 bar (50 to 15,000 psi)"],
        ],
        caption: "Ranges across each family; see each part number for its own rating.",
      },
    },
    {
      id: "materials", kicker: "Specification", title: "Materials and connections",
      bullets: [
        "316 stainless steel bodies across the instrumentation valve range.",
        "Ends: tube OD, female, male and mixed, in NPT, BSPT (ISO tapered), BSPP (ISO parallel) and metric threads.",
        "Sizes from 1/8\" to 1\" and metric tube sizes, depending on the family.",
        "Material or test certificates on request with your quote.",
      ],
      links: [{ href: "/fittings-tubing", label: "Tube fittings and tubing" }],
    },
  ],
  faq: [
    { icon: "swap", q: "Needle valve or ball valve?", a: "Use a needle valve to throttle, meter or isolate an instrument slowly. Use a ball valve for fast quarter-turn on/off with low pressure drop. Many instrument lines use both." },
    { icon: "plumbing", q: "Which end connections can I get?", a: "Tube OD, female and male threaded ends in NPT, BSPT, BSPP and metric, and mixed ends on some models. Each model list has filters for ends, thread and size." },
    { icon: "hub", q: "Who makes these valves?", a: "They are made by Panam, a Valvenok group company. You can also visit the Panam website for the wider range." },
    { icon: "verified", q: "Can I get certificates with my order?", a: "Yes. Ask for material or test certificates when you request a quote and we will confirm what is available for each part number." },
  ],
  faqTitle: "Instrumentation valve questions",
  cta: { title: "Need help choosing an instrumentation valve?", text: "Send the pressure, media, size and end connections and our UK team will confirm the right Panam part number." },
};
