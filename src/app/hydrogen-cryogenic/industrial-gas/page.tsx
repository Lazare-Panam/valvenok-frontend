// Youngdo industrial gas valves: type page (shared TypePage design). Models table at ./products,
// a page per model at ./products/[id]. Figures from igData.ts (Youngdo catalogue). Metadata in layout.tsx.
import TypePage from "@/src/app/_type/TypePage";
import { SpecTable, Section } from "@/src/components/ui";
import type { TypeItem } from "@/src/app/_type/types";
import { IG_VALVES as D, igType } from "./igData";

const M = "/hydrogen-cryogenic/industrial-gas/products";
const type = (t: string) => `${M}?type=${encodeURIComponent(t)}`;

const TECH_SPECS = [
  { label: "Cylinder Valves (KGS / KS)", value: "118 – 196 bar (11.8 – 19.6 MPa), W28 or NGT inlet" },
  { label: "Cylinder Valves (BS 341, DIN 477, UNI 11144)", value: "123 – 250 bar (12.3 – 25 MPa)" },
  { label: "Cylinder Valves (CGA Outlets)", value: "124 – 165 bar (1,800 – 2,400 psi)" },
  { label: "Non-Return / RPV Valves", value: "118 – 200 bar (11.76 – 20 MPa), ISO 15996 listed" },
  { label: "Acetylene Valves", value: "29 – 34.5 bar (2.9 MPa / 420 – 500 psi)" },
  { label: "Chlorine / Ammonia Valves", value: "13 – 17.6 bar (1.3 – 1.76 MPa); 34.5 bar (500 psi) on CGA 820 models" },
  { label: "Tube Trailer Valves", value: "172 – 250 bar (17.2 – 25 MPa)" },
  { label: "Piping Connection Valves", value: "147 – 196 bar (14.7 – 19.6 MPa)" },
  {
    label: "Inlet Threads",
    value: "Taper: 3/8-18, 3/4-14 and 1\"-11 1/2 NGT, 25E (W28.8), BS 341 1\". Parallel: 1.125-12 and 0.750-16 UNF. Korean W22, W28 and W39, PF 3/4",
  },
  {
    label: "Outlet Standards",
    value: "CGA 200, 320, 326, 350, 510, 520, 540, 580, 820 · BS 341 No.2, 3, 4, 8 · DIN 477 No.9 · UNI 11144 No.2 · Korean W22 / W23 / W26",
  },
];

const TYPES: { type: string; name: string; note: string; figure: string; side: string; max: number; tags: string[] }[] = [
  { type: "Cylinder Valve", name: "Cylinder valves", note: "For oxygen, nitrogen, argon, carbon dioxide and similar gases.", figure: "118–250 bar", side: "W28, NGT, 25E, UNF or BS 341 inlet", max: 250, tags: ["CGA", "BS 341", "DIN 477", "UNI 11144"] },
  { type: "Non-Return / RPV", name: "Residual pressure & non-return valves", note: "Keep a little pressure in an empty cylinder and stop backflow.", figure: "118–200 bar", side: "ISO 15996 listed", max: 200, tags: ["RP1 series", "HR series"] },
  { type: "Acetylene", name: "Acetylene valves", note: "Made for acetylene cylinders only.", figure: "29–34.5 bar", side: "CGA 200, 510, 520 or W22.5 LH", max: 34.5, tags: ["YAC series"] },
  { type: "Chlorine / Ammonia", name: "Chlorine & ammonia valves", note: "With fusible elements on some models.", figure: "13–34.5 bar", side: "CGA 820 or W26 / W22", max: 34.5, tags: ["YCL series", "YMC series"] },
  { type: "Tube Trailer", name: "Tube trailer valves", note: "For the large cylinders on gas transport trailers.", figure: "172–250 bar", side: "W39-12 inlet on most models", max: 250, tags: ["Transport"] },
  { type: "Piping Connection", name: "Piping connection valves", note: "For the gas pipework after the cylinder.", figure: "147–196 bar", side: "W22 or PF 3/4 threads", max: 196, tags: ["Distribution"] },
];

export default function Page() {
  const items: TypeItem[] = TYPES.map(({ type: t, max, ...c }) => {
    const rows = D.filter((v) => igType(v) === t);
    return { ...c, key: t, brand: "Youngdo", count: rows.length, img: rows[0]?.image, href: type(t), bar: max / 250 };
  });
  return (
    <TypePage config={{
      kicker: "Gas & cryogenic", h1: ["Industrial gas", "cylinder valves"],
      lead: `Youngdo valves for gas cylinders, tube trailers and gas pipework: ${D.length} models up to 250 bar (25 MPa), chosen by gas, outlet standard and inlet thread. Standards and certification vary by model.`,
      specs: [["Models", String(D.length)], ["Working pressure", "Up to 250 bar (25 MPa)"], ["Outlets", "CGA · BS 341 · DIN 477 · UNI 11144"], ["Inlets", "NGT · 25E · UNF · BS 341 · W28"], ["Certification", "KGS · KS, by model"], ["Brand", "Youngdo"]],
      models: M, total: D.length, brands: ["Youngdo"],
      visual: { img: "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YOC-2820.png", alt: "Youngdo YOC-2820 industrial gas cylinder valve" },
      series: { title: "Pick by gas and job", lead: "Some gases have their own valves. Each one opens the product table filtered to it.", items },
      which: {
        title: "Which gas valve for which job",
        rows: [
          { job: "Oxygen, nitrogen, argon or carbon dioxide cylinder", pick: "Cylinder valve with the outlet for that gas", href: type("Cylinder Valve") },
          { job: "Keep air and moisture out of empty cylinders", pick: "Residual pressure valve (RPV)", href: type("Non-Return / RPV") },
          { job: "Acetylene cylinder", pick: "YAC acetylene valve", href: type("Acetylene") },
          { job: "Chlorine or ammonia cylinder", pick: "YCL or YMC valve", href: type("Chlorine / Ammonia") },
          { job: "See models that list ISO 10297 or BS 341", pick: "Product table filtered to UK / EU standards", href: `${M}?ukeu=1` },
        ],
      },
      points: { kicker: "Choosing", title: "How to choose a gas cylinder valve", items: [
        { icon: "gas", title: "Start with gas and outlet", text: "Outlets differ from gas to gas on purpose, so a regulator for one gas cannot be fitted to another. The market sets the standard: CGA in North America, BS 341 in the UK, DIN 477 in Germany, UNI 11144 in Italy." },
        { icon: "cable", title: "Match the cylinder neck", text: "NGT and 25E (W28.8) are taper threads, UNF is parallel and usually sealed with an O-ring, and BS 341 1\" is the UK taper neck. The product table filters by the real inlet thread." },
        { icon: "speed", title: "Check the pressure", text: "The valve must be rated at or above the cylinder. Only NH-02BBN(III) is listed high enough for 230 bar cylinders, and no model is listed for 300 bar." },
        { icon: "swap", title: "Residual pressure valves", text: "An RPV keeps a small positive pressure in an empty cylinder so air and moisture cannot get in. The RP1 and HR series list ISO 15996." },
        { icon: "science", title: "Acetylene, chlorine, ammonia", text: "These gases have their own valves, with their own outlets and lower working pressures. Do not swap them with other gas valves." },
        { icon: "verified", title: "UK and EU cylinders", text: "These normally need ISO 10297 and π marking, or the GB equivalent. Some models list ISO 10297 or BS 341, but π marking is not stated for any. Ask us before ordering." },
      ] },
      faq: { title: "Industrial gas valve questions", items: [
        { icon: "gas", q: "Can one valve be used for several gases?", a: "Only where the standard gives those gases the same outlet. Tell us the gas and the market and we will match the outlet number." },
        { icon: "swap", q: "What is a residual pressure valve for?", a: "It closes before the cylinder is completely empty, so air and moisture cannot get back in, and it can stop gas flowing back from the process." },
        { icon: "cable", q: "How do I find my inlet thread?", a: "It is stamped on or listed for the cylinder. Send us a photo of the neck marking if you are not sure." },
        { icon: "verified", q: "Which certification do the valves carry?", a: "Youngdo lists KGS or KS on some models. Others list a design standard only, with third-party certification on request. Each model page shows its own list." },
      ] },
      guides: [{ label: "Gas & cylinder valves", href: "/hydrogen-cryogenic/gas-valves" }, { label: "LPG cylinder valves", href: "/hydrogen-cryogenic/lpg" }, { label: "Hydrogen cylinder valves", href: "/hydrogen-cryogenic/hydrogen" }],
      cta: { title: "Know the gas and the cylinder?", text: "Send the gas, cylinder pressure, inlet thread and market, and we’ll match the Youngdo model and quote it." },
    }}>
      <Section id="specs" bg="surface" eyebrow="Reference" title="Range Specifications"><SpecTable caption="Youngdo industrial gas valve range specifications" rows={TECH_SPECS.map((s) => [s.label, s.value] as [string, string])} /></Section>
    </TypePage>
  );
}
