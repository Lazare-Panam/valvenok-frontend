"use client";

// Process (industrial) valves, /valves/industrial-valves: category page in the shared CategoryPage layout.
// Figures from our own type and product pages. UTAM gate valves are parked (hidden); VSI control valves are live.
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import SwapVertOutlinedIcon from "@mui/icons-material/SwapVertOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import SettingsInputComponentOutlinedIcon from "@mui/icons-material/SettingsInputComponentOutlined";
import CategoryPage, { type Category } from "@/src/app/_category/CategoryPage";
import { BallCutaway } from "@/src/app/hydrogen-cryogenic/components/BallValves";

const B = "https://pblol2.blob.core.windows.net";
const IV = "/valves/industrial-valves";
const logo = (name: string, path: string, scale?: number) => ({ name, logo: `${B}/valvenok-images/${path}`, scale });
const PF = logo("Pietro Fiorentini", "products/industrial-valves/logo.svg", 1.3), CAMERON = logo("Cameron", "brands/cameron-logo.png"), VV = logo("Value Valves", "products/valves/butterfly-valves/logo.svg", 1.5), BETTIS = logo("Bettis", "brands/bettis-logo.png");
const MARS = logo("Mars Valves", "brands/mars.png", 1.5), FISHER = logo("Fisher", "brands/fisher-logo.jpg", 1.4), BF = logo("Bonney Forge", "brands/bf-logo.jpg", 1.4), VELAN = logo("Velan", "brands/velan-logo.png", 1.7), AG = logo("Anderson Greenwood", "brands/anderson-greewood-logo.jpg", 1.9);
const VSI = logo("VSI – Valve Systems International", "brands/vsi.png");

const CATS: Category[] = [
  { key: "butterfly", title: "Butterfly Valves", does: "Light and short, for large line sizes", text: "Centric, double eccentric and triple offset butterfly valves, plus lined, cryogenic, AWWA, damper and shipbuilding designs.", products: ["Centric", "Double eccentric", "Triple offset", "PTFE lined", "Cryogenic"], sub: ["12 families", "DN40–DN2600"], tag: "DN40–DN2600", img: `${B}/valvenok-images/compressed-images/butterfly-valve.webp`, href: `${IV}/butterfly-valves`, brands: [VV, MARS, PF] },
  { key: "ball", title: "Ball Valves", does: "Tight quarter-turn isolation", text: "Floating and trunnion mounted ball valves: Pietro Fiorentini Deltaflux, Cameron WKM 370D, Value Valves 2-piece and Bettis RPX actuated.", products: ["Trunnion mounted", "Floating", "Actuated"], sub: ["5 ranges", "class 150–2500"], tag: "ASME class 150–2500", img: `${B}/valvenok-images/products/valves/ball-valves/deltaflux.jpg`, href: `${IV}/ball-valves`, brands: [PF, CAMERON, VV, BETTIS] },
  { key: "globe", title: "Globe Valves", does: "Throttles or regulates flow by hand", text: "Fisher RSS lined globe valves for corrosive media and Bonney Forge welded bonnet globe valves to Class 4500 LTD.", products: ["Lined", "Welded bonnet"], sub: ["2 ranges", "to class 4500"], tag: "Up to class 4500", img: `${B}/valvenok-images/products/featured/globe-valve.png`, href: `${IV}/globe-valve`, brands: [FISHER, BF] },
  { key: "check", title: "Check Valves", does: "Stops reverse flow", text: "Velan cast steel swing check, Anderson Greenwood bolted bonnet and Value Valves CV-125 dual plate check valves.", products: ["Swing check", "Bolted bonnet", "Dual plate"], sub: ["3 ranges", "class 150–2500"], tag: "ASME class 150–2500", img: `${B}/valvenok-images/products/featured/API-594-cast-steel-swing-check.png`, href: `${IV}/check-valves`, brands: [VELAN, AG, VV] },
  { key: "control", title: "Control Valves", does: "Positions from a control signal", text: "VSI Atlas severe service control valves for high pressure drop, with low noise and wide rangeability, in 2\", 3\" and 4\" bodies.", products: ["Atlas 15", "Atlas 21", "Atlas 32"], sub: ["3 models", "Cv up to 300"], tag: "Cv up to 300", img: `${B}/valvenok-images/products/valves/Atlas-21.png`, href: `${IV}/control-valves`, brands: [VSI] },
  { key: "mars", title: "MARS Ball Valves", does: "Small-bore stainless, 3-way and sanitary ball valves", text: "17 MARS series: 1-, 2- and 3-piece, 3/4/5-way, sanitary, wafer and API 607 fire safe flanged ball valves in CF8M, CF3M and WCB.", products: ["1, 2 & 3-piece", "Multi-way", "Sanitary", "Fire safe"], sub: ["17 series", "1/4\"–12\""], tag: "1/4\"–12\"", img: `${B}/mars-valves/ball-valves/series90D.jpg`, href: "/valves/mars-valves", brands: [MARS] },
  { key: "sealed", title: "Bellows Sealed Valves", does: "No leakage along the stem", text: "Bellows sealed globe, gate and check valves with a welded bellows and packing backup for zero stem leakage.", products: ["Globe", "Gate", "Check"], sub: ["14 models", "DIN, ANSI, JIS"], tag: "Zero stem leakage", img: `${B}/valvenok-images/products/sealed-valves/din-standard-bellows-sealed-globe-valve-plus.jpg`, href: "/valves/sealed-valves", brands: [] },
];

export default function ProcessHub() {
  return (
    <CategoryPage config={{
      kicker: "Valves & Manifolds", h1: ["Process", "valves"],
      lead: "Ball, butterfly, globe and check valves that isolate, regulate and protect the main lines of a plant, plus 17 MARS ball valve series and bellows sealed valves. ASME class 150 to 4500, from 1/4\" to DN2600.",
      brands: [PF, VV, MARS, CAMERON, BETTIS, FISHER, BF, VELAN, AG], brandsLabel: "Brands", cats: CATS,
      stats: [
        { value: "Class 4500", label: "Highest pressure class, on welded bonnet globe valves" },
        { value: "DN2600", label: "Largest butterfly valve size (104\")" },
        { value: "17", unit: "series", label: "MARS ball valves, each with its own page" },
        { value: "14", unit: "models", label: "Bellows sealed valves to DIN, ANSI and JIS" },
      ],
      finder: {
        kicker: "Valve finder", title: "Not sure which valve?", lead: "Pick what the valve has to do and we’ll show the type.", ask: "What does it need to do?", need: "You’ll need",
        jobs: [
          { label: "Isolate tightly, quarter turn", parts: "A ball valve: floating or trunnion mounted, ASME class 150–2500.", picks: ["ball", "mars"] },
          { label: "Large line, low weight", parts: "A butterfly valve: centric, double eccentric or triple offset.", picks: ["butterfly"] },
          { label: "Throttle or regulate by hand", parts: "A globe valve, lined or welded bonnet.", picks: ["globe"] },
          { label: "Stop reverse flow", parts: "A swing, bolted bonnet or dual plate check valve.", picks: ["check"] },
          { label: "Control flow from a signal, severe service", parts: "A VSI Atlas severe service control valve, for high pressure drop with low noise.", picks: ["control"] },
          { label: "Small-bore, 3-way or sanitary", parts: "A MARS ball valve, 17 series from 1/4\".", picks: ["mars"] },
          { label: "Hazardous media, no stem leakage", parts: "A bellows sealed globe, gate or check valve.", picks: ["sealed"] },
        ],
      },
      types: { title: "Every process valve we supply", lead: "Pick a type to see its ranges, sizes and ratings. Every product has its own page with specs and a quote." },
      how: {
        title: "A quarter turn opens the line",
        steps: [["A ball valve", "turns a bored ball through 90°. Lined up with the pipe, it is almost unrestricted."], ["A butterfly valve", "turns a disc instead, so it is shorter and lighter in large sizes."], ["A globe valve", "moves a disc onto a seat, so it can throttle. A check valve needs no handle: the flow works it."]],
        drawing: <BallCutaway />,
      },
      quality: {
        kicker: "Specifying", title: "What to send with your enquiry", lead: "Certification varies by model, so check the product page or ask us for the certificate.",
        list: {
          title: "Include these points",
          items: [
            { icon: StraightenOutlinedIcon, title: "Size and ends", text: "NPS or DN; flanged with face type, threaded, wafer, lug or butt weld" },
            { icon: SpeedOutlinedIcon, title: "Pressure and temperature", text: "design figures, or the ASME class or PN rating of the line" },
            { icon: WaterDropOutlinedIcon, title: "Media", text: "including any sour gas, solids or chlorides" },
            { icon: SettingsInputComponentOutlinedIcon, title: "Operation", text: "lever, handwheel, gear or actuator, with the supply and fail position" },
          ],
        },
        panel: {
          title: "Pressure class by type",
          figures: [{ value: "4500", unit: "class", label: "Globe valves, from class 150" }, { value: "2500", unit: "class", label: "Ball and check valves, from class 150" }, { value: "1500", unit: "class", label: "Butterfly valves, from class 150" }],
          chipsTitle: "Standards listed on selected models", chips: ["API 6D", "API 594", "API 607 fire test", "API 609", "ASME B16.34", "ISO 5211"],
        },
      },
      uses: { title: "Guides and related pages", links: [["Butterfly vs ball vs gate valve", "/news/butterfly-valve-vs-ball-valve-vs-gate-valve"], ["Marine valves", "/valves/marine-valves"], ["Safety & relief valves", "/valves/safety-relief-valves"], ["Instrumentation valves", "/valves/instrumentation-valves"], ["Pneumatic actuators", "/actuators/pneumatic"], ["All valves & manifolds", "/valves"]] },
      faq: { title: "Process valve questions", items: [
      { icon: CompareArrowsOutlinedIcon, q: "Ball, butterfly or globe valve?", a: "Ball valves give tight quarter-turn isolation. Butterfly valves are lighter and shorter, especially in large sizes. Globe valves are the choice when you need to throttle or regulate flow by hand." },
      { icon: SwapVertOutlinedIcon, q: "Which check valve should I use?", a: "A swing check suits steady flow in larger lines. A dual plate check is shorter, lighter and closes faster, which suits pump discharges. For high class and temperature in small bores, use a bolted bonnet check." },
      { icon: TuneOutlinedIcon, q: "Can a ball valve be used for control?", a: "Standard ball valves are for on/off. For control, use a characterised design such as a MARS V-port series or the Pietro Fiorentini Deltaflux control ball valve." },
      { icon: WaterDropOutlinedIcon, q: "Why choose a bellows sealed valve?", a: "A welded metal bellows seals the stem, with the packing as a backup, so nothing escapes along the stem. It suits hazardous, toxic or costly media." },
      { icon: LocalFireDepartmentOutlinedIcon, q: "Do the valves come with API or fire-safe certification?", a: "Selected models do, for example API 607 fire safe ball valves and API 594 check valves. Certification varies by model, so check the product page or ask us for the certificates." },
      ] },
      cta: { title: "Need help choosing?", text: "Send us the media, line size, pressure and temperature, and how the valve is operated, and we’ll recommend a valve and quote it, with the actuator if you need one." },
    }} />
  );
}
