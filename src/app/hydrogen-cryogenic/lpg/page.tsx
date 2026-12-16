// Youngdo LPG valves: type page (shared TypePage design). Models table at ./products,
// a page per model at ./products/[id]. Figures from lpgData.ts (Youngdo catalogue). Metadata in layout.tsx.
import TypePage from "@/src/app/_type/TypePage";
import { SpecTable, Section } from "@/src/components/ui";
import type { TypeItem } from "@/src/app/_type/types";
import { LPG_VALVES as D } from "./lpgData";

const M = "/hydrogen-cryogenic/lpg/products";
const type = (t: string) => `${M}?type=${encodeURIComponent(t)}`;
const of = (c: string) => D.filter((v) => v.category === c);
const series = (c: string) => Array.from(new Set(of(c).map((v) => v.series)));

const SPECS: [string, string][] = [
  ["Cylinder valve working pressure", "7 – 18.3 bar (0.7 – 1.83 MPa); 17.2 bar (250 psi) on CGA 510 models"],
  ["OPD working pressure", "17.2 bar (250 psi), OPD-3000"],
  ["Piping valve working pressure", "23.5 bar (2.35 MPa), YLG series"],
  ["Spring working pressure", "20.3 – 24.3 bar (2.03 – 2.43 MPa) on YLC W28 models; 19.6 – 23.5 bar (1.96 – 2.35 MPa) on YLC-2021 and LP-2010; 25.9 bar (375 psi) on OPD and CGA models"],
  ["Inlet threads", "W28-14th, W20-14th, 3/4-14 NGT, 1\"-11 1/2 NGT, PT1/8-25th, PT1/2-14th, PT1/4-19th"],
  ["Outlet threads", "W22.5-14th-LH, CGA 510 (0.885-14 NGO LH), CGA 791 (1312 ACME RH), PT1/8-28th, PT1/2-14th, PT1/4-19th, Quick-ON Type"],
  ["Fuse metal temperature", "97.8°C – 105.7°C (where fitted)"],
  ["Standards", "KS B 6212, KGS AA312, KGS AA335, CGA V-1 (connections), UL 2227"],
  ["Approvals listed", "KGS, KS, UL (varies by model)"],
  ["UK / EU conformity", "Not listed in the catalogue; confirm on request"],
];

export default function Page() {
  const items: TypeItem[] = [
    { key: "Cylinder", name: "Cylinder valves", note: "Screw into the cylinder neck and carry its safety devices.", figure: "7–18.3 bar", side: "W28, W20 or NGT inlet" },
    { key: "OPD", name: "Overfilling prevention devices", note: "Stop the fill before the cylinder is too full.", figure: "17.2 bar (OPD-3000)", side: "CGA 791 outlet (OPD-3000)" },
    { key: "Piping", name: "Piping valves", note: "For the distribution pipework after the cylinder.", figure: "23.5 bar (YLG series)", side: "PT pipe threads" },
  ].map((t) => {
    const cat = D.find((v) => v.category.startsWith(t.key))!.category;
    return { ...t, brand: "Youngdo", count: of(cat).length, img: of(cat)[0].image, href: type(cat), tags: series(cat).map((s) => `${s} series`) };
  });
  return (
    <TypePage config={{
      kicker: "Gas & cryogenic", h1: ["LPG cylinder", "valves"],
      lead: `Youngdo valves for LPG cylinders and the pipework after them: cylinder valves, overfilling prevention devices (OPD) and piping valves. ${D.length} models; listed approvals vary by model.`,
      specs: [["Models", String(D.length)], ["Working pressure", "Up to 23.5 bar (2.35 MPa)"], ["Types", "Cylinder · OPD · piping"], ["Outlets", "W22.5 LH · CGA 510 · CGA 791"], ["Approvals listed", "KGS · KS · UL 2227, by model"], ["Brand", "Youngdo"]],
      models: M, total: D.length, brands: ["Youngdo"],
      visual: { img: "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2821.png", alt: "Youngdo YLC-2821 LPG cylinder valve" },
      series: { title: "Pick by where the valve goes", lead: "On the cylinder, in the cylinder as a fill limiter, or in the pipework. Each one opens the product table filtered to it.", items },
      which: {
        title: "Which LPG valve for which job",
        rows: [
          { job: "Korean W28 or W20 cylinder", pick: "YLC or LP cylinder valve, W22.5 LH outlet", href: type("Cylinder") },
          { job: "North American cylinder with a CGA 510 outlet", pick: "YLC-2821 or MT cylinder valve", href: `${M}/ylc-2821` },
          { job: "Quick connection of the regulator", pick: "YBC valve with quick-on outlet", href: `${M}/ybc-2600` },
          { job: "Stop a cylinder being overfilled", pick: "OPD-3000, with CGA 791 outlet", href: `${M}/opd-3000` },
          { job: "Isolate the distribution pipework", pick: "YLG piping valve, 23.5 bar (2.35 MPa)", href: type(D.find((v) => v.category.startsWith("Piping"))!.category) },
        ],
      },
      points: { kicker: "Choosing", title: "Four questions that settle it", items: [
        { icon: "gas", title: "Cylinder valve or piping valve?", text: "A cylinder valve screws into the cylinder neck and carries its safety devices. A piping valve sits in the pipework after the regulator or manifold, so it is chosen by pipe thread and line pressure." },
        { icon: "shield", title: "Is an OPD needed?", text: "In the US, NFPA 58 requires an overfilling prevention device on cylinders of 4 to 40 lb (about 1.8 to 18 kg) propane capacity, with limited exemptions. It stops filling at 80% of capacity." },
        { icon: "thermo", title: "Relief valve or fusible element?", text: "A spring-loaded relief valve opens at its set point and closes again. A fusible element melts at 97.8°C to 105.7°C in a fire and releases the contents for good, so the valve must then be replaced." },
        { icon: "verified", title: "UK or EU cylinder?", text: "These normally need EN ISO 14245 or EN ISO 15995 and π marking, or the GB equivalent. None of these models lists that, so tell us the cylinder and market first and we will check with Youngdo." },
      ] },
      faq: { title: "LPG valve questions", items: [
        { icon: "cable", q: "Which outlet do I need?", a: "Match the regulator or hose. W22.5-14 left hand is used on the Korean models, CGA 510 on North American cylinders and CGA 791 on the OPD-3000. Some YBC models have a quick-on outlet." },
        { icon: "shield", q: "How does an OPD work?", a: "It shuts off the fill when the liquid reaches 80% of the cylinder's capacity, which leaves room for the liquid to expand as it warms." },
        { icon: "verified", q: "Which approvals do the valves carry?", a: "Youngdo lists KGS, KS or UL 2227 depending on the model. CGA V-1 is a connection standard, not an approval. Each model page shows its own list." },
        { icon: "help", q: "Can I use these on UK or EU cylinders?", a: "Ask us first. UK and EU conformity is not listed in the catalogue for these models, so it has to be confirmed before you order." },
      ] },
      guides: [{ label: "Gas & cylinder valves", href: "/hydrogen-cryogenic/gas-valves" }, { label: "Industrial gas valves", href: "/hydrogen-cryogenic/industrial-gas" }, { label: "Hydrogen cylinder valves", href: "/hydrogen-cryogenic/hydrogen" }],
      cta: { title: "Know the cylinder?", text: "Send the cylinder size, inlet thread, outlet and the market it will be used in, and we’ll match the Youngdo model." },
    }}>
      <Section id="specs" bg="surface" eyebrow="Reference" title="Range Specifications"><SpecTable caption="Youngdo LPG valve range specifications" rows={SPECS} /></Section>
    </TypePage>
  );
}
