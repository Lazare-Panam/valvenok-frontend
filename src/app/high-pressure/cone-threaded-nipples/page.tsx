// Cone & threaded nipples: type page (shared TypePage design). Models table at ./products,
// a page per part number at ./[id]. Metadata in layout.tsx.
import TypePage from "@/src/app/_type/TypePage";
import { hpItems, uniq } from "@/src/app/_type/derive";
import { BASE, nippleRows } from "./parts";

const M = `${BASE}/products`;

export default function Page() {
  const D = nippleRows();
  const items = hpItems(D, {
    by: (r) => r.connectionType,
    name: (k) => `${k.slice(0, 2)} nipple, ${D.find((r) => r.connectionType === k)!.connectionSize} OD`,
    href: (k) => `${M}?connection=${encodeURIComponent(k)}`,
    note: (k, rs) => `Coned and threaded at both ends (${k.match(/\((.+)\)/)?.[1]}). ${rs.length} lengths.`,
    side: (rs) => `${rs[0].connectionType.slice(0, 2)} cone & thread`,
    tags: (rs) => [`${rs[0].configuration.split(" ")[0]} to ${rs[rs.length - 1].configuration.split(" ")[0]} long`],
  });
  return (
    <TypePage config={{
      kicker: "Hydrogen fittings", h1: ["Cone & threaded", "nipples"],
      lead: `Short lengths of high pressure tube, already coned and threaded at both ends, so you can join two fittings without cutting or threading tube on site. ${D.length} Panam nipples in SS 316.`,
      specs: [["Models", String(D.length)], ["Pressure", "1,379 & 4,137 bar (20,000 & 60,000 psi)"], ["Material", "SS 316"], ["Connections", "MP · HP cone & thread"], ["Tube OD", `${uniq(D.map((r) => r.connectionSize)).join(" · ")}`], ["Lengths", "2.75\" to 12\""]],
      models: M, total: D.length, brands: ["Panam"],
      visual: { img: D[0].imageUrl!, alt: "Panam cone and threaded nipple, coned and threaded at both ends" },
      series: { kicker: "Sizes", title: "Pick by pressure class and tube size", lead: "Each one opens the product table with every length in that size.", items },
      which: {
        title: "Nipple or tube?",
        rows: [
          { job: "Join two fittings that are close together", pick: "Cone & threaded nipple, 2.75\" to 12\"", href: M },
          { job: "Work up to 1,379 bar (20,000 psi)", pick: "Medium pressure (MP) nipple", href: `${M}?class=${encodeURIComponent("MP cone & thread")}` },
          { job: "Work up to 4,137 bar (60,000 psi)", pick: "High pressure (HP) nipple", href: `${M}?class=${encodeURIComponent("HP cone & thread")}` },
          { job: "Run a longer line", pick: "High pressure tubing, coned and threaded on site", href: "/high-pressure/tubing" },
          { job: "Join threaded pipe ports", pick: "Hex nipple", href: "/high-pressure/pipe-fittings/hex-nipples" },
        ],
      },
      points: { kicker: "Choosing", title: "Before you order", items: [
        { icon: "speed", title: "Pressure class", text: "MP and HP cones are different. Match the class of the fittings at each end." },
        { icon: "ruler", title: "Length", text: "Measure the tube end to end, including the coned parts that go inside the fittings." },
        { icon: "settings", title: "Glands and collars", text: "Each end needs a gland and collar in the same size and class." },
      ] },
      faq: { title: "Cone & threaded nipple questions", items: [
        { icon: "help", q: "What is a cone & threaded nipple?", a: "A short piece of thick-walled tube with a machined cone and a thread at each end. A gland and collar hold each end in its fitting and the cone seals metal to metal." },
        { icon: "compare", q: "What is the difference between MP and HP?", a: "Medium pressure (MP) nipples are rated to 1,379 bar (20,000 psi) and have a larger bore. High pressure (HP) nipples are rated to 4,137 bar (60,000 psi) and have a thicker wall." },
        { icon: "ruler", q: "Can I get another length?", a: "The table shows the listed lengths, from 2.75\" to 12\". Ask us if you need a different one and we will confirm if it can be made." },
        { icon: "verified", q: "Can I get certificates?", a: "Yes. Ask for the material or test certificate you need when you request a quote." },
      ] },
      guides: [{ label: "Hydrogen fittings", href: "/hydrogen-cryogenic/fittings" }, { label: "Glands & collars", href: "/high-pressure/seals-glands" }, { label: "High pressure tubing", href: "/high-pressure/tubing" }],
      cta: { title: "Know the size and length?", text: `Search all ${D.length} nipples by tube OD, length and pressure class, or send us your line and we’ll pick the parts.` },
    }} />
  );
}
