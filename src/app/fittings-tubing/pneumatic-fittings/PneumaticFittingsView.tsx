"use client";

// Pneumatic fittings & tubing (menu: Tubings & Fittings › Pneumatic Fittings & Tubing): category page in
// the shared CategoryPage layout. The SPAC A- and E-series and the tubing each have their own type page.
import TouchAppOutlinedIcon from "@mui/icons-material/TouchAppOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import SettingsInputComponentOutlinedIcon from "@mui/icons-material/SettingsInputComponentOutlined";
import CategoryPage, { type Category } from "@/src/app/_category/CategoryPage";
import { PushInDrawing } from "@/src/app/_category/drawings";

const BASE = "/fittings-tubing/pneumatic-fittings";
const SPAC_IMG = "https://pblol2.blob.core.windows.net/spac-images";
const fmt = (n: number) => n.toLocaleString("en-GB");

export default function PneumaticFittingsView({ a, e, tube }: { a: number; e: number; tube: number }) {
  const cats: Category[] = [
    { key: "a", title: "A-Series Push-In Fittings", does: "The grey core range for 4 to 12 mm tube", text: "Grey connectors, elbows, tees and multi tees for 4 to 12 mm tube, with G1/8 to G1/2 and M5 threads.", products: ["Connectors", "Elbows", "Tees", "Multi tees"], sub: [`${fmt(a)} models`, "4 – 12 mm"], tag: "4 – 12 mm tube", img: `${SPAC_IMG}/products/fitting/a-series.png`, href: `${BASE}/a-series` },
    { key: "e", title: "E-Series Push-In Fittings", does: "The wider range, up to 16 mm tube, with valves", text: "Connectors to banjos, Y-pieces, flow control and hand valves, for 4 to 16 mm tube.", products: ["Y-pieces & crosses", "Banjo elbows", "Bulkheads", "Flow control valves", "Hand valves"], sub: [`${fmt(e)} models`, "4 – 16 mm"], tag: "4 – 16 mm tube", img: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/e-series.webp", href: `${BASE}/e-series` },
    { key: "tube", title: "Pneumatic Tubing", does: "Match the OD to the fitting", text: "Polyurethane tube on rolls, recoil hoses and anti-spark tube, 4 to 16 mm OD.", products: ["Rolls", "Recoil hoses", "Anti-spark tube"], sub: [`${fmt(tube)} models`, "4 – 16 mm OD"], tag: "Rolls · recoils", img: `${SPAC_IMG}/products/tubing/tubing-spac.png`, href: "/fittings-tubing/pneumatic-tubing" },
  ];
  return (
    <CategoryPage config={{
      h1: ["Pneumatic", "push-in fittings"],
      lead: `SPAC push-in fittings and polyurethane tube for compressed air: the grey A-series, the wider E-series with flow control and hand valves, and tube on rolls or as recoil hoses. ${fmt(a + e)} fittings, each with its own page and shop price.`,
      brands: [{ name: "SPAC", logo: `${SPAC_IMG}/spac-logo.webp`, scale: 1.8 }], cats,
      stats: [
        { value: fmt(a + e), unit: "fittings", label: "A-series and E-series, each with its own page" },
        { value: fmt(tube), unit: "tubes", label: "Polyurethane rolls, recoil hoses and anti-spark tube" },
        { value: "4–16", unit: "mm", label: "Tube outside diameter" },
        { value: "1/8″–1/2″", unit: "BSP", label: "Threaded ends, also M5" },
      ],
      finder: {
        kicker: "Fitting finder", title: "Not sure which range?", lead: "Pick your job and we’ll show the range it is in.", ask: "What do you need to do?", need: "You’ll need",
        jobs: [
          { label: "Join 4 to 12 mm tube", parts: "A standard connector, elbow or tee for your tube size.", picks: ["a", "tube"] },
          { label: "Use 14 or 16 mm tube", parts: "An E-series fitting: the range goes up to 16 mm.", picks: ["e", "tube"] },
          { label: "Set cylinder speed or isolate a line", parts: "An E-series flow control valve or hand valve, with push-in ends.", picks: ["e"] },
          { label: "Several tubes to one port", parts: "A single, double or triple banjo elbow.", picks: ["e"] },
          { label: "Buy the tube itself", parts: "Tube with the same outside diameter as the fitting.", picks: ["tube"] },
        ],
      },
      types: { title: "Every push-in fitting and tube we supply", lead: "Two fitting ranges and the matching tube, all from SPAC. Each one opens its own page, with every model in its table." },
      how: {
        title: "Push in to connect, press to release",
        steps: [["The tube", "is cut and pushed in until it stops. No tools are needed."], ["The collet", "grips the tube while an internal seal makes the joint."], ["The release collar", "is held in to pull the tube out again."]],
        drawing: <PushInDrawing />,
      },
      quality: {
        kicker: "Sizes & buying", title: "Match the tube, then the thread",
        lead: "Two sizes pick the fitting: the outside diameter of the tube and the thread of the port.",
        list: {
          title: "Before you order",
          items: [
            { icon: StraightenOutlinedIcon, title: "Tube outside diameter", text: "an 8 mm fitting takes 8 mm OD tube" },
            { icon: SettingsInputComponentOutlinedIcon, title: "Port thread", text: "BSP 1/8\" to 1/2\", or M5" },
            { icon: ShoppingCartOutlinedIcon, title: "Shop price on every part", text: "add to the cart, or ask for a quote for larger quantities" },
          ],
        },
        panel: {
          title: "By range",
          figures: [
            { value: "4–12", unit: "mm", label: `A-series, ${fmt(a)} fittings` },
            { value: "4–16", unit: "mm", label: `E-series, ${fmt(e)} fittings` },
            { value: "4–16", unit: "mm", label: `Pneumatic tubing, ${fmt(tube)} parts` },
          ],
          chipsTitle: "Only in the E-series", chips: ["Y-pieces", "Crosses", "Banjo elbows", "Bulkhead connectors", "Reducers", "Plugs", "Flow control valves", "Hand valves"],
        },
      },
      uses: { title: "Related pages", links: [["Pneumatic actuators", "/actuators/pneumatic"], ["Instrumentation fittings", "/fittings-tubing/instrumentation-fittings"], ["All tubings & fittings", "/fittings-tubing"], ["SPAC Pneumatic website", "https://www.spacpneumatic.co.uk/"]] },
      faq: { title: "Push-in fitting questions", items: [
        { q: "How do push-in fittings work?", a: "Push the tube in until it stops; a collet grips it and an internal seal makes the joint. Hold the release collar in to pull the tube out.", icon: TouchAppOutlinedIcon },
        { q: "A-series or E-series?", a: "The A-series covers connectors, elbows, tees and multi tees for 4 to 12 mm tube. The E-series covers 4 to 16 mm and adds Y-pieces, crosses, banjos, reducers, plugs, flow control valves and hand valves.", icon: TuneOutlinedIcon },
        { q: "How do I match fitting and tube?", a: "By the tube's outside diameter: an 8 mm fitting takes 8 mm OD tube. The threaded end must match the port: BSP 1/8\" to 1/2\" or M5.", icon: StraightenOutlinedIcon },
        { q: "Can I order online?", a: "Yes. Every fitting and tube shows a shop price and can be added to the cart. For larger quantities, ask for a quote.", icon: ShoppingCartOutlinedIcon },
      ] },
      cta: { title: "Fittings and tube in one order", text: "Send a part list, or the tube sizes and threads you need, and our UK team will come back with price and lead time." },
    }} />
  );
}
