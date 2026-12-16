// High pressure cone & thread fittings: type page (shared TypePage design; menu: Hydrogen & High Pressure
// > Hydrogen Fittings > High Pressure Fittings). The category page is /hydrogen-cryogenic/fittings.
// Counts and pressure ranges come from the fittings data. Models table at ./products. Metadata in layout.tsx.
import TypePage from "@/src/app/_type/TypePage";
import { psiRange, sizeRange } from "@/src/app/_type/derive";
import type { TypeItem } from "@/src/app/_type/types";
import FittingsExtras from "./FittingsExtras";
import { HP_FITTINGS_DATA as D, HP_FITTINGS_DESCRIPTION } from "./hooks/hpAllFittingsData";

const P = "/high-pressure/fittings/products";
const CARDS: { title: string; types: string[]; text: string }[] = [
  { title: "Connectors", types: ["Male Connector", "Female Connector"], text: "Between cone & thread and NPT ends." },
  { title: "Adapters", types: ["Adapter", "Male Adapter", "Female Adapter"], text: "Change pressure class, size or end type." },
  { title: "Reducers", types: ["Reducer"], text: "Step down from one tube size to a smaller one." },
  { title: "Nipples", types: ["Hex Nipple", "Nipple"], text: "Hex nipples (Panam) and nipples (Hiflux)." },
  { title: "Elbows", types: ["Elbow"], text: "90° turns." },
  { title: "Tees & crosses", types: ["Tee", "Cross"], text: "Branch a line three or four ways." },
  { title: "Unions", types: ["Union", "Reducing Union", "Bulkhead Union"], text: "In-line, reducing and bulkhead unions." },
  { title: "Caps & plugs", types: ["Cap", "Plug"], text: "Close off unused ports and line ends." },
  { title: "Glands, collars & accessories", types: ["Gland", "Collar", "Sleeve", "Collet", "Anti-Set Screw"], text: "Hiflux parts that hold the tube in the fitting." },
];

export default function HighPressureFittingsPage() {
  const { total, panamCount: panam, hifluxCount: hiflux } = HP_FITTINGS_DESCRIPTION;
  const max = Math.max(...D.map((r) => r.pressurePsi));
  const items: TypeItem[] = CARDS.map((c) => {
    const rows = D.filter((r) => c.types.includes(r.fittingType));
    const brands = Array.from(new Set(rows.map((r) => r.brand)));
    const sizes = sizeRange(rows.map((r) => r.p1Size));
    return {
      key: c.title, name: c.title, brand: brands.length === 1 ? brands[0] : undefined, count: rows.length, unit: "parts",
      note: `${c.text}${sizes ? ` ${sizes}.` : ""}`, img: rows[0]?.imageUrl, href: `${P}?type=${encodeURIComponent(c.types.join(","))}`,
      figure: psiRange(rows.map((r) => r.pressurePsi)), bar: Math.max(...rows.map((r) => r.pressurePsi)) / max, tags: brands,
    };
  });
  return (
    <TypePage config={{
      kicker: "Hydrogen fittings", h1: ["High pressure", "cone & thread fittings"],
      lead: `Fittings for high pressure tube that has been coned and threaded at the end, so the joint seals metal to metal with no soft gasket. ${total} Panam and Hiflux parts, each with its own page.`,
      specs: [["Parts", `${total}`], ["Pressure", "690–10,342 bar (10,000–150,000 psi)"], ["Material", "SS 316 / STS 316"], ["Connections", "MP · HP cone & thread · NPT"], ["Sizes", "1/8\" to 1\""], ["Brands", `Panam (${panam}) · Hiflux (${hiflux})`]],
      models: P, total, modelsLabel: `View all ${total} fittings`, brands: ["Panam", "Hiflux"],
      visual: { img: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-fittings/hp-adaptor.jpg", alt: "Panam high pressure cone & thread adapter" },
      series: { title: "Pick a fitting by type", lead: "Each type opens the product table filtered to it, with both brands side by side.", items },
      which: {
        title: "Which fitting for which job", lead: "Start from what the fitting has to do, then filter by size, connection and pressure.",
        rows: [
          { job: "Connect cone & thread tube to an NPT port", pick: "Male or female connector", href: `${P}?type=Male%20Connector` },
          { job: "Change pressure class, size or end type", pick: "Adapter, male adapter or female adapter", href: `${P}?type=Adapter` },
          { job: "Step down to a smaller tube size", pick: "Reducer or reducing union", href: `${P}?type=Reducer` },
          { job: "Join two tubes in line, or through a panel", pick: "Union or bulkhead union", href: `${P}?type=Union` },
          { job: "Turn or branch the line", pick: "Elbow, tee or cross", href: `${P}?type=Tee` },
          { job: "Close a port or line end", pick: "Cap or plug", href: `${P}?type=Plug` },
          { job: "Make up a coned and threaded tube end", pick: "Gland and collar", href: "/high-pressure/seals-glands" },
          { job: "Threaded pipe (NPT, BSPP) up to 1,034 bar", pick: "High pressure pipe fittings", href: "/high-pressure/pipe-fittings" },
        ],
      },
      points: { kicker: "How it seals", title: "Metal-to-metal, three parts", items: [
        { icon: "build", title: "Cone", text: "The tube end is machined to a cone that matches the seat in the fitting body." },
        { icon: "settings", title: "Collar", text: "A collar screws onto the tube behind the cone and takes the load." },
        { icon: "lock", title: "Gland", text: "The gland screws into the body and presses the cone onto its seat. There is no soft gasket." },
      ] },
      faq: { title: "Cone & thread fitting questions", items: [
        { icon: "cable", q: "How does a cone & thread connection seal?", a: "The tube end is coned and threaded. A gland screws into the fitting and pushes a collar, threaded onto the tube, so the cone seats in the fitting body. The seal is metal to metal, with no soft gasket." },
        { icon: "speed", q: "What is the difference between MP and HP?", a: "In the Panam range, medium pressure (MP) cone & thread is rated to 1,379 bar (20,000 psi) and high pressure (HP) to 4,137 bar (60,000 psi). Hiflux fittings go up to 10,342 bar (150,000 psi). The rating of every part is on its page." },
        { icon: "compare", q: "Panam or Hiflux?", a: "Panam covers SS 316 fittings up to 4,137 bar (60,000 psi), with NPT ends on connectors and adapters. Hiflux covers STS 316 cold-formed fittings up to 10,342 bar (150,000 psi), plus glands, collars, sleeves and collets." },
        { icon: "verified", q: "Can I get certificates?", a: "Yes. Ask for material or test certificates when you request a quote." },
      ] },
      guides: [{ label: "Hydrogen fittings", href: "/hydrogen-cryogenic/fittings" }, { label: "Leak-tight threads for hydrogen fittings", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" }, { label: "High pressure tubing", href: "/high-pressure/tubing" }],
      cta: { title: "Need a full line quoted?", text: "Send the tube size, working pressure and the list of parts and we’ll match Panam or Hiflux fittings and quote them." },
    }}>
      <FittingsExtras specs={[
        ["Parts", `${total}: Panam ${panam}, Hiflux ${hiflux}`], ["Pressure range", "690 to 10,342 bar (10,000 to 150,000 psi)"], ["Material", "SS 316 (Panam), STS 316 (Hiflux)"],
        ["Connections", "MP and HP cone & thread, NPT"], ["Sizes", "1/8\" to 1\""],
      ]} />
    </TypePage>
  );
}
