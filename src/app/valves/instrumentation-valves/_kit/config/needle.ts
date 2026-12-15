// Copy for the needle valve type page and the IB / HB / HP / SB model lists.
// Figures from the series data files; IB pressure from Panam's published range.

import type { ListConfig, OverviewConfig, Faq, Section } from "../types";
import { NEEDLE_SERIES, NEEDLE_MODELS } from "../data/needle";

const BASE = "/valves/instrumentation-valves/needle-valves";
const back = { href: BASE, label: "Needle valves overview" };

const SHARED_FAQ: Faq[] = [
  { icon: "tune", q: "What is a needle valve used for?", a: "A needle valve gives fine, repeatable control of flow in small-bore instrument lines. The tapered stem tip closes gradually against the seat, so it suits gauge and transmitter isolation, sampling, purge and metering, not fast on/off duty." },
  { icon: "swap", q: "Needle valve or ball valve?", a: "Choose a needle valve when you need to throttle or meter flow, or isolate an instrument slowly. Choose a ball valve when you need quick quarter-turn on/off with low pressure drop. Many instrument lines use both." },
  { icon: "verified", q: "Can I get material or test certificates?", a: "Yes. Ask for the certificates you need, such as a material certificate, when you request a quote and we will confirm what is available for that part number." },
];

const howToChoose: Section = {
  id: "choose",
  kicker: "Choosing",
  title: "How to choose the right part number",
  points: [
    { icon: "speed", title: "Pressure", text: "Match the working pressure to your line, with the test pressure and any surge in mind." },
    { icon: "straighten", title: "Size and thread", text: "Pick the size, then NPT, BSPT (ISO tapered), BSPP (ISO parallel), metric or tube OD ends." },
    { icon: "compare", title: "Ends and pattern", text: "Female, male or tube ends in any mix, and a straight or angle body to suit the pipework." },
    { icon: "science", title: "Seat and media", text: "Hard seats for general and higher temperature duty, soft seats where you need bubble-tight shut-off." },
  ],
};

export const IB_LIST: ListConfig = {
  title: "IB series needle valves",
  intro: `Panam IB series integral bonnet needle valves in 316 stainless steel: ${NEEDLE_MODELS.IB.length} part numbers in straight and angle patterns, rated to 414 bar (6,000 psi). Tube OD, female, male and mixed ends in NPT, ISO tapered, ISO parallel and metric threads.`,
  back, image: NEEDLE_SERIES.IB.image, imageAlt: "Panam IB series integral bonnet needle valve",
  chips: ["316 stainless steel", "414 bar (6,000 psi)", "Straight & angle", "PTFE stem seal", '1/8" to 3/4" and 3–18mm'],
  columns: ["Size", "Ends", "Thread", "Pattern", "Pressure"],
  facets: [{ key: "pattern", title: "Pattern" }, { key: "end", title: "Ends" }, { key: "thread", title: "Thread" }, { key: "size", title: "Size" }],
  placeholder: "Search part number, e.g. PNV-IB-S-04-FF",
  sections: [
    {
      id: "about", kicker: "IB series", title: "Integral bonnet needle valves",
      paras: [
        "On the IB series the bonnet is part of the body, so there is no bonnet thread to work loose and one fewer leak path. It is a compact, general-purpose needle valve for gauge isolation, sampling and instrument lines.",
        "Every IB valve has a PTFE stem seal and a V-type stem tip for fine control. Pick the straight pattern for inline runs and the angle pattern where the line turns 90°.",
      ],
      aside: { title: "IB series at a glance", rows: [["Working pressure", "414 bar (6,000 psi)"], ["Body", "316 stainless steel"], ["Stem seal", "PTFE"], ["Stem tip", "V-type"], ["Patterns", "Straight, angle"], ["Ends", "OD, FF, MF, MM, male × OD"]] },
    },
    howToChoose,
  ],
  faq: [
    { icon: "build", q: "What does integral bonnet mean?", a: "The bonnet that holds the stem is machined as one piece with the body instead of being screwed in. That removes the bonnet joint, which keeps the valve compact and avoids a bonnet working loose in service." },
    ...SHARED_FAQ,
  ],
  faqTitle: "IB series questions",
};

export const HB_LIST: ListConfig = {
  title: "HB series needle valves",
  intro: `Panam HB series hex body needle valves and block & bleed valves in 316 stainless steel: ${NEEDLE_MODELS.HB.length} part numbers with hard or soft (Delrin) seats, female and male ends from 1/8" to 1" and M20x1.5, rated to 414 bar (6,000 psi).`,
  back, image: NEEDLE_SERIES.HB.image, imageAlt: "Panam HB series hex body needle valve",
  chips: ["316 stainless steel", "414 bar (6,000 psi)", "Needle or block & bleed", "Hard or soft seat", '1/8" to 1"'],
  columns: ["Size", "Ends", "Type", "Seat", "Pressure"],
  facets: [{ key: "type", title: "Type" }, { key: "seat", title: "Seat" }, { key: "end", title: "Ends" }, { key: "size", title: "Size" }],
  placeholder: "Search part number, e.g. PNV-HB-H-S-04-FF",
  sections: [
    {
      id: "about", kicker: "HB series", title: "Hex body needle and block & bleed valves",
      paras: [
        "The HB series is machined from hex bar, so the body can be held with a spanner while fittings are made up. It comes as a plain needle valve (PNV) or as a block & bleed valve (PBB) with a bleed port to vent the line after it is isolated.",
        "Choose a hard seat for general duty and higher temperatures, or a soft Delrin seat where you want tight shut-off at lower temperatures.",
      ],
      aside: { title: "HB series at a glance", rows: [["Working pressure", "414 bar (6,000 psi)"], ["Body", "316 stainless steel"], ["Types", "Needle valve, block & bleed"], ["Seats", "Hard, soft (Delrin)"], ["Ends", "FF, MF, MM"], ["Sizes", '1/8" to 1", M20x1.5']] },
    },
    howToChoose,
  ],
  faq: [
    { icon: "water", q: "What is a block & bleed needle valve?", a: "It is a needle valve with a second, smaller bleed valve in the body. Close the main valve to block the line, then open the bleed to vent the trapped pressure before you remove a gauge or transmitter." },
    ...SHARED_FAQ,
  ],
  faqTitle: "HB series questions",
};

export const HP_LIST: ListConfig = {
  title: "HP series high pressure needle valves",
  intro: `Panam HP series forged needle valves in 316 stainless steel: ${NEEDLE_MODELS.HP.length} part numbers rated to 689 bar (10,000 psi) or 1,379 bar (20,000 psi), in straight, angle, 3-way and 2-way manifold patterns with NPT, ISO, metric and tube OD ends.`,
  back, image: NEEDLE_SERIES.HP.image, imageAlt: "Panam HP series high pressure needle valve",
  chips: ["316 stainless steel", "689 bar (10,000 psi)", "1,379 bar (20,000 psi)", "Straight, angle, 3-way", '1/4" to 1"'],
  columns: ["Size", "Ends", "Thread", "Pattern", "Pressure"],
  facets: [{ key: "pressure", title: "Pressure" }, { key: "pattern", title: "Pattern" }, { key: "end", title: "Ends" }, { key: "thread", title: "Thread" }, { key: "size", title: "Size" }],
  placeholder: "Search part number, e.g. PNV-HP-S-04-FF",
  sections: [
    {
      id: "about", kicker: "HP series", title: "Forged needle valves for high pressure lines",
      paras: [
        "The HP series covers the higher pressure end of the needle valve range, with 689 bar (10,000 psi) and 1,379 bar (20,000 psi) models. Use it on hydraulic test rigs, high pressure gas panels and chemical injection lines.",
        "Besides straight and angle bodies there are 3-way valves (two inlets or two outlets) and 2-way manifold bodies, which save fittings where a line splits.",
      ],
      aside: { title: "HP series at a glance", rows: [["Working pressure", "689 bar (10,000 psi) or 1,379 bar (20,000 psi)"], ["Body", "316 stainless steel"], ["Patterns", "Straight, angle, 3-way, 2-way manifold"], ["Threads", "NPT, ISO tapered, ISO parallel, metric"], ["Ends", "FF, MF, MM, tube OD"]] },
      links: [{ href: "/high-pressure/valves/needle-valves", label: "Hydrogen and high pressure needle valves" }],
    },
    howToChoose,
  ],
  faq: [
    { icon: "speed", q: "Which HP models are rated to 1,379 bar (20,000 psi)?", a: "Filter the list by pressure. Each row shows its working pressure, and the part numbers ending in a 20K rating are the 1,379 bar (20,000 psi) models." },
    { icon: "hub", q: "What is a 3-way needle valve?", a: "A 3-way body has three ports. With two inlets it lets you choose between two sources; with two outlets it sends one supply to one of two lines. It replaces two valves and a tee." },
    ...SHARED_FAQ,
  ],
  faqTitle: "HP series questions",
};

export const SB_LIST: ListConfig = {
  title: "SB series needle valves",
  intro: `Panam SB series square body needle valves and block & bleed valves in 316 stainless steel: ${NEEDLE_MODELS.SB.length} part numbers with hard or soft (Delrin) seats, tube OD, female and male ends from 1/8" to 1" and 6 to 25mm, rated to 414 bar (6,000 psi).`,
  back, image: NEEDLE_SERIES.SB.image, imageAlt: "Panam SB series square body needle valve",
  chips: ["316 stainless steel", "414 bar (6,000 psi)", "Needle or block & bleed", "Hard or soft seat", "Square bar body"],
  columns: ["Size", "Ends", "Thread", "Type", "Seat", "Pressure"],
  facets: [{ key: "type", title: "Type" }, { key: "seat", title: "Seat" }, { key: "end", title: "Ends" }, { key: "thread", title: "Thread" }, { key: "size", title: "Size" }],
  placeholder: "Search part number, e.g. PNV-SB-H-S-04-FF",
  sections: [
    {
      id: "about", kicker: "SB series", title: "Square body needle and block & bleed valves",
      paras: [
        "The SB series is machined from square bar stock. The flat faces make it easy to clamp, bracket or mount on a panel, and it comes as a needle valve (PNV) or a block & bleed valve (PBB).",
        "Hard seats suit general and higher temperature duty; soft Delrin seats give tight shut-off at lower temperatures.",
      ],
      aside: { title: "SB series at a glance", rows: [["Working pressure", "414 bar (6,000 psi)"], ["Body", "316 stainless steel"], ["Types", "Needle valve, block & bleed"], ["Seats", "Hard, soft (Delrin)"], ["Ends", "OD, FF, MF, MM"], ["Sizes", '1/8" to 1", 6 to 25mm']] },
    },
    howToChoose,
  ],
  faq: [
    { icon: "build", q: "Why choose a square body needle valve?", a: "The square bar body has flat faces, so it is easy to clamp in a vice during make-up and to fix to a bracket or panel. Function is the same as a round or hex body needle valve." },
    ...SHARED_FAQ,
  ],
  faqTitle: "SB series questions",
};

const count = (k: keyof typeof NEEDLE_MODELS) => `${NEEDLE_MODELS[k].length} models`;

export const NEEDLE_OVERVIEW: OverviewConfig = {
  kicker: "Instrumentation valves",
  h1: "Instrumentation needle valves",
  lead: "Panam needle valves in 316 stainless steel for fine flow control and instrument isolation: four series from compact integral bonnet valves to forged high pressure valves rated to 1,379 bar (20,000 psi), with block & bleed versions.",
  chips: ["4 series", `${NEEDLE_MODELS.IB.length + NEEDLE_MODELS.HB.length + NEEDLE_MODELS.HP.length + NEEDLE_MODELS.SB.length} part numbers`, "Up to 1,379 bar (20,000 psi)", "316 stainless steel"],
  image: "https://pblol2.blob.core.windows.net/panam-images/products/needle-valves/hp-no-bg.png",
  imageAlt: "Panam stainless steel needle valve",
  primary: { href: "#range", label: "Compare the series" },
  secondary: { href: "#faq", label: "Needle valve questions" },
  cardsTitle: "Four needle valve series",
  cardsLead: "Each series has its own model list with a page for every part number. Pick by pressure, body style and whether you need a bleed.",
  cards: [
    { title: "IB series", text: "Integral bonnet needle valves, straight or angle, with tube OD, threaded and mixed ends.", tag: "414 bar (6,000 psi)", href: NEEDLE_SERIES.IB.href, img: NEEDLE_SERIES.IB.image, count: count("IB") },
    { title: "HB series", text: "Hex body needle and block & bleed valves with hard or soft seats.", tag: "414 bar (6,000 psi)", href: NEEDLE_SERIES.HB.href, img: NEEDLE_SERIES.HB.image, count: count("HB") },
    { title: "HP series", text: "Forged high pressure needle valves: straight, angle, 3-way and 2-way manifold bodies.", tag: "Up to 1,379 bar (20,000 psi)", href: NEEDLE_SERIES.HP.href, img: NEEDLE_SERIES.HP.image, count: count("HP") },
    { title: "SB series", text: "Square body needle and block & bleed valves, easy to clamp and panel mount.", tag: "414 bar (6,000 psi)", href: NEEDLE_SERIES.SB.href, img: NEEDLE_SERIES.SB.image, count: count("SB") },
  ],
  sections: [
    {
      id: "compare", kicker: "Compare", title: "Which series fits your line?",
      table: {
        head: ["Series", "Body", "Working pressure", "Versions", "Ends"],
        rows: [
          ["IB", "Integral bonnet", "414 bar (6,000 psi)", "Needle valve, straight or angle", "OD, FF, MF, MM, male × OD"],
          ["HB", "Hex body", "414 bar (6,000 psi)", "Needle valve, block & bleed", "FF, MF, MM"],
          ["HP", "Forged body", "689 bar (10,000 psi), 1,379 bar (20,000 psi)", "Straight, angle, 3-way, 2-way manifold", "FF, MF, MM, OD"],
          ["SB", "Square body", "414 bar (6,000 psi)", "Needle valve, block & bleed", "OD, FF, MF, MM"],
        ],
        caption: "Working pressures as listed for each part number. All bodies are 316 stainless steel.",
      },
    },
    {
      id: "how", kicker: "How it works", title: "How a needle valve controls flow",
      paras: [
        "Turning the handle drives a long, tapered stem into a small seat. Because the taper opens the flow path a little at a time, the valve gives fine, repeatable control and closes without shock.",
        "That makes needle valves the usual choice for isolating gauges and transmitters, metering purge or sample flow, and venting. For quick on/off isolation with low pressure drop, a quarter-turn ball valve is usually the better fit.",
      ],
      links: [{ href: "/valves/instrumentation-valves/ball-valves", label: "Instrumentation ball valves" }, { href: "/dbb-manifolds/manifolds", label: "Instrument manifolds" }],
    },
  ],
  faq: [
    ...SHARED_FAQ,
    { icon: "water", q: "When do I need a block & bleed needle valve?", a: "When you must vent the trapped pressure between the valve and an instrument before you remove it. The HB and SB series both come as block & bleed valves with a bleed port built in." },
    { icon: "speed", q: "Which series for 1,379 bar (20,000 psi)?", a: "The HP series. Its part numbers are rated to 689 bar (10,000 psi) or 1,379 bar (20,000 psi); filter its model list by pressure." },
  ],
  faqTitle: "Needle valve questions",
  cta: { title: "Need help choosing a needle valve?", text: "Send the pressure, media, size and end connections and our UK team will confirm the right Panam series and part number." },
};
