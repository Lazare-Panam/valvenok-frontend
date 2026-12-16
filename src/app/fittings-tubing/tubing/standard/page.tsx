// Standard seamless tubing: type page (shared TypePage design). Models table: ../products?type=standard,
// a page per tube at /high-pressure/tubing/products/[id]. Metadata in layout.tsx.
import TypePage from "@/src/app/_type/TypePage";
import { TUBING_DATA } from "../components/data";
import { tubeFamilyItems } from "../components/tubeTypes";

const M = "/fittings-tubing/tubing/products?type=standard";
const D = TUBING_DATA.filter((t) => t.productType === "Standard Tubing");

export default function Page() {
  return (
    <TypePage config={{
      kicker: "Tubings", h1: ["Standard", "seamless tubing"],
      lead: `Seamless tube for instrument, gas and process lines, made to work with twin ferrule tube fittings. ${D.length} Panam tubes in 12 materials, in inch and metric sizes.`,
      specs: [["Tubes", String(D.length)], ["Materials", "12"], ["Inch OD", "1/16\" to 2\""], ["Metric OD", "3 mm to 12 mm"], ["Type", "Seamless"], ["Brand", "Panam"]],
      models: M, total: D.length, modelsLabel: `View all ${D.length} tubes`, brands: ["Panam"],
      visual: { img: "https://pblol2.blob.core.windows.net/panam-images/products/tubing/tubing-1.jpg", alt: "Panam seamless stainless steel instrument tubing" },
      series: { kicker: "Materials", title: "Pick a tube by material", lead: "The fluid usually decides the material. Each one opens the product table filtered to it.", items: tubeFamilyItems(D, (m) => `${M}&material=${encodeURIComponent(m)}`) },
      which: {
        title: "Which tubing for which job",
        rows: [
          { job: "Run instrument air, gas or sample lines", pick: "316 stainless steel tube", href: `${M}&material=SS%20316` },
          { job: "Work in metric sizes", pick: "Metric tube, 3 to 12 mm OD", href: `${M}&unit=metric` },
          { job: "Handle chlorides or seawater", pick: "Duplex, super duplex or 6Mo tube", href: `${M}&material=${encodeURIComponent("Duplex,6Mo")}` },
          { job: "Handle strong acids or other corrosive fluids", pick: "Nickel alloy tube, confirmed against your fluid", href: `${M}&material=${encodeURIComponent("Monel,Inconel,Hastelloy")}` },
          { job: "Connect to cone & thread valves and fittings", pick: "High pressure tubing", href: "/high-pressure/tubing/high-pressure-tubing" },
        ],
      },
      points: { kicker: "Choosing", title: "Before you order", items: [
        { icon: "ruler", title: "OD and wall", text: "Tube is sized by outside diameter. A thicker wall carries more pressure and leaves a smaller bore." },
        { icon: "science", title: "Material", text: "Use a tube material that suits the fluid and matches the fittings on the line." },
        { icon: "speed", title: "Pressure", text: "The working pressure depends on OD and wall. Check it on the page of the tube you pick." },
      ] },
      banner: { icon: "speed", title: "Working above standard pressure?", text: "High pressure tube for cone & thread systems has its own page, with Hiflux tube up to 10,342 bar (150,000 psi).", href: "/high-pressure/tubing/high-pressure-tubing", cta: "High pressure tubing" },
      faq: { title: "Standard tubing questions", items: [
        { icon: "compare", q: "Tube or pipe?", a: "Tube is sized by its real outside diameter and joined with tube fittings, so it can be bent and needs fewer joints. Pipe is sized by nominal bore and joined with threads, welds or flanges." },
        { icon: "ruler", q: "Inch or metric?", a: "Match your fittings. Inch tube does not fit metric fittings, even when the sizes look close, such as 1/4\" (6.35 mm) and 6 mm." },
        { icon: "cable", q: "Which fittings go with it?", a: "Twin ferrule tube fittings in the same OD and, where you can, the same material." },
        { icon: "verified", q: "Can I get certificates?", a: "Yes. Ask for the material or test certificate you need when you request a quote." },
      ] },
      guides: [{ label: "All tubing", href: "/fittings-tubing/tubing" }, { label: "Tube fittings", href: "/fittings-tubing/instrumentation-fittings/tube-fittings" }, { label: "High pressure tubing", href: "/high-pressure/tubing/high-pressure-tubing" }],
      cta: { title: "Know the OD and wall?", text: "Filter the product table by size and material, or send us the fluid, pressure and length and we’ll quote the tube." },
    }} />
  );
}
