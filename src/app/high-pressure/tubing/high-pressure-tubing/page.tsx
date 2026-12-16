// High pressure tubing: type page (shared TypePage design). The category page is /high-pressure/tubing,
// the models table ../products and the page per tube ../products/[id]. Metadata in layout.tsx.
import TypePage from "@/src/app/_type/TypePage";
import type { TypeItem } from "@/src/app/_type/types";
import { psiRange } from "@/src/app/_type/derive";
import { TUBING_DATA } from "@/src/app/fittings-tubing/tubing/components/data";
import { tubeFamilyItems } from "@/src/app/fittings-tubing/tubing/components/tubeTypes";

const M = "/high-pressure/tubing/products";
const D = TUBING_DATA.filter((t) => t.productType === "High Pressure Tubing");
const PANAM = D.filter((t) => t.brand === "Panam");
const HIFLUX = D.filter((t) => t.brand === "Hiflux");

export default function Page() {
  const classes = Array.from(new Set(HIFLUX.map((t) => t.workingPressurePsi))).sort((a, b) => a - b);
  const max = classes[classes.length - 1];
  const hiflux: TypeItem[] = classes.map((p) => {
    const rs = HIFLUX.filter((t) => t.workingPressurePsi === p);
    const ods = Array.from(new Set(rs.map((t) => t.outerDiameter)));
    return {
      key: `h${p}`, name: `${p.toLocaleString("en-GB")} psi class tube`, brand: "Hiflux", count: rs.length, unit: rs.length === 1 ? "tube" : "tubes",
      note: "Cold-formed STS 316 for cone & thread systems.", img: rs[0].imageUrl, href: `${M}?brand=Hiflux&pressure=${p}`,
      figure: psiRange([p]), side: "STS 316", bar: p / max, tags: ods.map((o) => `${o} OD`),
    };
  });
  return (
    <TypePage config={{
      kicker: "Hydrogen tubing", h1: ["High pressure", "seamless tube"],
      lead: `Thick-walled seamless tube that carries the line between high pressure valves and fittings. ${HIFLUX.length} Hiflux tubes in STS 316 by pressure class, and ${PANAM.length} Panam tubes in 12 materials.`,
      specs: [["Tubes", String(D.length)], ["Hiflux pressure", "689–10,342 bar (10,000–150,000 psi)"], ["Panam pressure", "Up to 828 bar (12,000 psi)"], ["Hiflux OD", "1/8\" to 1\""], ["Panam OD", "1/16\" to 1/4\" · 6 mm"], ["Materials", "STS 316 · 12 Panam materials"]],
      models: M, total: D.length, modelsLabel: `View all ${D.length} tubes`, brands: ["Panam", "Hiflux"],
      visual: { img: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/tubing-2.webp", alt: "Seamless high pressure tubing" },
      series: { kicker: "Pressure and material", title: "Pick by pressure or material", lead: "Hiflux tube is chosen by pressure class, Panam tube by material. Each row opens the product table filtered to it.", items: [...hiflux, ...tubeFamilyItems(PANAM, (m) => `${M}?brand=Panam&material=${encodeURIComponent(m)}`)] },
      which: {
        title: "Which tube for which job",
        rows: [
          { job: "Run a medium pressure cone & thread line", pick: "Hiflux 20,000 psi class tube", href: `${M}?brand=Hiflux&pressure=20000` },
          { job: "Run a high pressure line up to 4,137 bar", pick: "Hiflux 60,000 psi class tube", href: `${M}?brand=Hiflux&pressure=60000` },
          { job: "Handle a corrosive fluid in small bore", pick: "Panam duplex, nickel alloy or 6Mo tube", href: `${M}?brand=Panam&material=${encodeURIComponent("Duplex,Monel,Inconel,Hastelloy,6Mo")}` },
          { job: "Join two fittings that are close together", pick: "Ready-made cone & threaded nipple", href: "/high-pressure/cone-threaded-nipples" },
          { job: "Run instrument lines at standard pressure", pick: "Standard seamless tubing", href: "/fittings-tubing/tubing/standard" },
        ],
      },
      points: { kicker: "Choosing", title: "Before you order", items: [
        { icon: "speed", title: "Pressure class", text: "Use tube, fittings and valves from the same class. The lowest rated part sets the limit for the line." },
        { icon: "build", title: "Tube ends", text: "Tube for cone & thread fittings has to be coned and threaded. Hiflux tool sets do this on site." },
        { icon: "ruler", title: "Bending", text: "Keep to the minimum bend radius for the tube. The Hiflux table is on the tubing & tooling page." },
        { icon: "shield", title: "Support", text: "Clamp long runs and lines near pumps so vibration does not work on the joints." },
      ] },
      faq: { title: "High pressure tube questions", items: [
        { icon: "speed", q: "How is the working pressure set?", a: "It depends on the material, outside diameter and wall thickness. Each tube page shows the rated working pressure given by the maker." },
        { icon: "build", q: "Do I need special tools?", a: "For cone & thread fittings, yes: the tube end has to be coned and threaded. Hiflux coning and threading tools are on the tubing & tooling page. Cone & threaded nipples arrive ready made." },
        { icon: "compare", q: "Panam or Hiflux tube?", a: "Choose Hiflux for cone & thread lines in STS 316 by pressure class. Choose Panam for small bore tube up to 828 bar (12,000 psi) or when you need another alloy." },
        { icon: "verified", q: "Can I get certificates?", a: "Yes. Ask for the material or test certificate you need when you request a quote." },
      ] },
      guides: [{ label: "Hydrogen tubing", href: "/high-pressure/tubing" }, { label: "Tubing & tooling", href: "/hydrogen-cryogenic/tube" }, { label: "High pressure fittings", href: "/high-pressure/fittings" }],
      cta: { title: "Need tube for a high pressure line?", text: "Send the OD, wall, material, length and working pressure and we’ll match the tube and quote it." },
    }} />
  );
}
