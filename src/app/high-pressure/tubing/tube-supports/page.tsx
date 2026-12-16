// Hiflux tube supports: type page (shared TypePage design). Models table at ./products,
// a page per part at /high-pressure/tubing/products/[id]. Metadata in layout.tsx.
import TypePage from "@/src/app/_type/TypePage";
import type { TypeItem } from "@/src/app/_type/types";
import { TUBE_SUPPORTS_DATA as D } from "@/src/app/fittings-tubing/tubing/components/data";

const M = "/high-pressure/tubing/tube-supports/products";
const part = (id: string) => `/high-pressure/tubing/products/${id}`;
const NOTE: Record<string, string> = {
  "1-Line Tube Support": "Holds a single tube run to the frame.",
  "2-Line Tube Support": "Holds two runs side by side, such as supply and return.",
  "3-Line Tube Support": "Holds three runs side by side in one clamp.",
};

export default function Page() {
  // One row per part: 12 parts, grouped by how many lines they hold
  const items: TypeItem[] = D.map((t) => ({
    key: t.id, name: `${t.partNumber}, ${t.tubingType.replace(" Tube Support", "").toLowerCase()}`, brand: "Hiflux", note: NOTE[t.tubingType] ?? "", img: t.imageUrl,
    href: part(t.id), figure: `For ${t.outerDiameter} OD tube`, side: t.material, tags: [t.tubingType.replace(" Tube Support", "")],
  }));
  const ods = Array.from(new Set(D.map((t) => t.outerDiameter)));
  return (
    <TypePage config={{
      kicker: "Hydrogen tubing", h1: ["High pressure", "tube supports"],
      lead: `Clamps that hold high pressure tube to the frame, so its own weight and pump vibration do not work on the joints. ${D.length} Hiflux supports in STS 316, for one, two or three lines.`,
      specs: [["Models", String(D.length)], ["Lines", "1 · 2 · 3"], ["Tube OD", ods.join(" · ")], ["Material", "STS 316"], ["Use", "Test rigs & high pressure tube runs"], ["Brand", "Hiflux"]],
      models: M, total: D.length, brands: ["Hiflux"],
      visual: { img: D[0].imageUrl, alt: "Hiflux high pressure tube support clamp" },
      series: { kicker: "Supports", title: "Pick by lines and tube size", lead: "Each support fits one tube size. Open a part for its own page.", items },
      which: {
        title: "Which support for which job",
        rows: [
          { job: "Hold one tube run", pick: "1-line support in your tube size", href: part(D.find((t) => t.tubingType.startsWith("1"))!.id) },
          { job: "Hold supply and return together", pick: "2-line support", href: part(D.find((t) => t.tubingType.startsWith("2"))!.id) },
          { job: "Keep three runs in line on a rig or panel", pick: "3-line support", href: part(D.find((t) => t.tubingType.startsWith("3"))!.id) },
          { job: "Protect the threaded end of the tube as well", pick: "Anti-vibration gland", href: "/high-pressure/seals-glands" },
        ],
      },
      points: { kicker: "Fitting", title: "Where to put them", items: [
        { icon: "shield", title: "Near the joints", text: "Support the tube close to valves and fittings so the joint does not carry its weight." },
        { icon: "swap", title: "Either side of a bend", text: "Pressure tries to straighten a bend, so hold the tube on both sides of it." },
        { icon: "ruler", title: "Same size as the tube", text: "Each support fits one OD. Order by the tube size, not by the fitting." },
      ] },
      faq: { title: "Tube support questions", items: [
        { icon: "ruler", q: "Which tube sizes do they fit?", a: `${ods.join(", ")} OD tube. Each size comes in 1, 2 and 3-line versions.` },
        { icon: "help", q: "How many do I need?", a: "It depends on the tube size, the route and how much the line moves. Send us a sketch with lengths and we will suggest a number." },
        { icon: "settings", q: "Can I mix tube sizes in one support?", a: "No. Every line in a 2 or 3-line support is the same size." },
        { icon: "verified", q: "Can I get certificates?", a: "Ask for the certificate you need when you request a quote. Certification varies by product." },
      ] },
      guides: [{ label: "Hydrogen tubing", href: "/high-pressure/tubing" }, { label: "Tubing & tooling", href: "/hydrogen-cryogenic/tube" }, { label: "High pressure tubing", href: "/high-pressure/tubing/high-pressure-tubing" }],
      cta: { title: "Know the tube size?", text: "Send the tube OD and the number of lines and we’ll quote the supports with the tube." },
    }} />
  );
}
