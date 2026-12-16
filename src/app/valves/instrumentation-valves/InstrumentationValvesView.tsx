"use client";

// Instrumentation valves: category page in the shared CategoryPage layout. Each family has its own type
// page, models table and part pages. Ratings as in _kit/config/valves.ts.
import SwapHorizOutlinedIcon from "@mui/icons-material/SwapHorizOutlined";
import PlumbingOutlinedIcon from "@mui/icons-material/PlumbingOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import CategoryPage, { type Category } from "@/src/app/_category/CategoryPage";
import { BRAND_LOGO } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { NeedleCutaway } from "@/src/app/hydrogen-cryogenic/components/NeedleValves";

const IV = "/valves/instrumentation-valves";
const P = "https://pblol2.blob.core.windows.net/panam-images/products";
const C = "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images";

export default function InstrumentationValvesView({ needle, dbb, manifolds }: { needle: number; dbb: number; manifolds: number }) {
  const cats: Category[] = [
    { key: "needle", title: "Needle Valves", does: "Throttles and isolates with a fine tapered stem", text: "Fine flow control and instrument isolation: IB, HB, HP and SB series, with block & bleed versions.", products: ["IB series", "HB series", "HP series", "SB series"], sub: [`${needle} models`, "to 1,379 bar"], tag: "Up to 1,379 bar (20,000 psi)", img: `${P}/needle-valves/hp-no-bg.png`, href: `${IV}/needle-valves` },
    { key: "ball", title: "Ball Valves", does: "Quarter-turn on/off with low pressure drop", text: "Quarter-turn isolation: 2-way, 3-way and high bore floating ball valves with tube and threaded ends.", products: ["2-way", "3-way", "High bore"], sub: ["2-way, 3-way", "to 689 bar"], tag: "Up to 689 bar (10,000 psi)", img: `${P}/ball-valves/PBV-2-S-04-FF-1.png`, href: `${IV}/ball-valves` },
    { key: "check", title: "Check Valves", does: "Lets flow pass one way only", text: "PCV inline check valves that stop reverse flow, with the cracking pressure chosen to order.", products: ["Tube OD ends", "NPT ends"], sub: ["PCV inline", "414 bar"], tag: "414 bar (6,000 psi)", img: `${P}/check-valves/c1.png`, href: `${IV}/check-valves` },
    { key: "relief", title: "Relief Valves", does: "Opens at a set pressure to protect the line", text: "Spring-loaded RVL, RVH and PRVH relief valves with ten colour-coded spring ranges.", products: ["RVL", "RVH", "PRVH-10K", "PRVH-15K"], sub: ["10 springs", "set to 1,034 bar"], tag: "Set to 1,034 bar (15,000 psi)", img: `${P}/reflief-valves/relief-no-bg.png`, href: `${IV}/relief-valves` },
    { key: "dbb", title: "Double Block & Bleed Valves", does: "Two isolation valves and a bleed in one body", text: "Two isolation valves and a bleed in one body, with flanged or threaded ends.", products: ["Flange to flange", "Flange to pipe", "Pipe to pipe"], sub: [`${dbb} models`, "class 150–2500"], tag: "Class 150 to 2500", img: `${C}/dbb-fxf.webp`, href: "/dbb-manifolds/double-block-and-bleed-valves" },
    { key: "manifold", title: "Valve Manifolds", does: "Isolates, equalises and vents an instrument", text: "2, 3 and 5-valve manifolds for gauges and differential pressure transmitters.", products: ["2-valve", "3-valve", "5-valve"], sub: [`${manifolds} models`, "to 689 bar"], tag: "Up to 689 bar (10,000 psi)", img: `${C}/5vm-cover.webp`, href: "/dbb-manifolds/manifolds" },
  ];
  return (
    <CategoryPage config={{
      kicker: "Valves & Manifolds", h1: ["Instrumentation", "valves"],
      lead: "Panam needle, ball, check and relief valves in 316 stainless steel for instrument, sampling and small-bore process lines, plus double block & bleed valves and instrument manifolds. Every part number has its own page with specifications and a quote button.",
      brands: [{ name: "Panam", logo: BRAND_LOGO.Panam, scale: 1.6 }], cats,
      stats: [
        { value: "6", unit: "families", label: "Needle, ball, check, relief, DBB and manifolds" },
        { value: "1,379", unit: "bar", label: "Highest rating (20,000 psi), HP series needle valves" },
        { value: "316", unit: "stainless", label: "Bodies across the instrumentation valve range" },
        { value: "1/8″–1″", label: "And metric tube sizes, depending on the family" },
      ],
      finder: {
        kicker: "Valve finder", title: "Not sure which valve?", lead: "Pick what the valve has to do and we’ll show the family.", ask: "What does it need to do?", need: "You’ll need",
        jobs: [
          { label: "Meter or throttle flow", parts: "A needle valve, 414 to 1,379 bar (6,000 to 20,000 psi).", picks: ["needle"] },
          { label: "Open or shut quickly", parts: "A ball valve, up to 689 bar (10,000 psi). A 3-way valve switches between lines.", picks: ["ball"] },
          { label: "Stop backflow", parts: "An inline check valve for pumps, compressors and sample lines, 414 bar (6,000 psi).", picks: ["check"] },
          { label: "Protect against overpressure", parts: "A relief valve, set from 3.4 to 1,034 bar (50 to 15,000 psi).", picks: ["relief"] },
          { label: "Isolate and prove it is safe", parts: "A double block & bleed valve: two blocks with a vent between them.", picks: ["dbb"] },
          { label: "Connect a gauge or transmitter", parts: "A 2-valve manifold for a gauge, a 3 or 5-valve manifold for a DP transmitter.", picks: ["manifold"] },
        ],
      },
      types: { title: "Every instrumentation valve we supply", lead: "Six families. Each one opens its own page, with every part number in its table." },
      how: {
        title: "How a needle valve controls flow",
        steps: [["The handle", "drives a long, tapered stem into a small seat."], ["The taper", "opens the flow path a little at a time, so the valve gives fine, repeatable control."], ["Fully closed", "the needle seals on the seat and isolates the instrument."]],
        drawing: <NeedleCutaway />,
      },
      quality: {
        kicker: "Materials & connections", title: "The same material across the range", lead: "316 stainless steel bodies, with the ends to suit your line. See each part number for its own rating.",
        list: {
          title: "Before you order",
          items: [
            { icon: SpeedOutlinedIcon, title: "Working pressure", text: "check the part number against your line, including test pressure" },
            { icon: StraightenOutlinedIcon, title: "Size and ends", text: "tube OD, female, male or mixed" },
            { icon: PlumbingOutlinedIcon, title: "Thread", text: "NPT, BSPT, BSPP or metric, to match the port" },
            { icon: VerifiedOutlinedIcon, title: "Certificates", text: "material or test certificates on request with your quote" },
          ],
        },
        panel: {
          title: "Working pressure",
          figures: [{ value: "1,379", unit: "bar", label: "Needle valves, HP series (20,000 psi)" }, { value: "689", unit: "bar", label: "2-way ball valves and manifolds (10,000 psi)" }, { value: "414", unit: "bar", label: "Check valves (6,000 psi)" }],
          chipsTitle: "End connections", chips: ["NPT", "BSPT (ISO tapered)", "BSPP (ISO parallel)", "Metric", "Tube OD", "Flanged (DBB)"],
        },
      },
      uses: { title: "Guides and related pages", links: [["L-port vs T-port 3-way ball valves", "/news/l-port-vs-t-port-3-way-ball-valve"], ["Instrumentation fittings", "/fittings-tubing/instrumentation-fittings"], ["Tubing", "/fittings-tubing/tubing"], ["High pressure valves", "/high-pressure/valves"], ["Safety & relief valves", "/valves/safety-relief-valves"], ["Panam Valves website", "https://www.panamvalve.com/"]] },
      faq: { title: "Instrumentation valve questions", items: [
    { icon: SwapHorizOutlinedIcon, q: "Needle valve or ball valve?", a: "Use a needle valve to throttle, meter or isolate an instrument slowly. Use a ball valve for fast quarter-turn on/off with low pressure drop. Many instrument lines use both." },
    { icon: PlumbingOutlinedIcon, q: "Which end connections can I get?", a: "Tube OD, female and male threaded ends in NPT, BSPT, BSPP and metric, and mixed ends on some models. Each model list has filters for ends, thread and size." },
    { icon: HubOutlinedIcon, q: "Who makes these valves?", a: "They are made by Panam, a Valvenok group company. You can also visit the Panam website for the wider range." },
    { icon: VerifiedOutlinedIcon, q: "Can I get certificates with my order?", a: "Yes. Ask for material or test certificates when you request a quote and we will confirm what is available for each part number." },
      ] },
      cta: { title: "Need help choosing an instrumentation valve?", text: "Send the pressure, media, size and end connections and our UK team will confirm the right Panam part number." },
    }} />
  );
}
