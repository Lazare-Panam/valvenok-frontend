// Hiflux tubing & tooling: type page (shared TypePage design) with its size, bend radius and port tables.
// Lines table at ./products, a page per line at ./products/[id]. Metadata in layout.tsx.
// Figures from Hiflux UK (hiflux.uk.com/products/high-pressure-tubing, read 15 Dec 2026), which takes
// them from the HIFLUX catalogue. One data source for both sites.
import Box from "@mui/material/Box";
import TypePage from "@/src/app/_type/TypePage";
import { psiRange } from "@/src/app/_type/derive";
import type { TypeItem } from "@/src/app/_type/types";
import { DataTable, Section } from "@/src/components/ui";
import { HIFLUX_TUBE_LINES as D } from "./tubeData";

const M = "/hydrogen-cryogenic/tube/products";
const type = (t: string) => `${M}?type=${encodeURIComponent(t)}`;

// OD × ID and minimum bend radius, HIFLUX catalogue (as shown on Hiflux UK).
const TUBE_TABLE = [
  { tube: '1/4"', odId: "6.35 × 2.77 mm", rating: "1,379 bar (20,000 psi)", radius: '1.25" (31.8 mm)' },
  { tube: '3/8"', odId: "9.53 × 5.16 mm", rating: "1,379 bar (20,000 psi)", radius: '1.75" (44.5 mm)' },
  { tube: '9/16"', odId: "14.29 × 7.92 mm", rating: "1,379 bar (20,000 psi)", radius: '2.63" (66.8 mm)' },
  { tube: '3/4"', odId: "19.05 × 11.13 mm", rating: "1,379 bar (20,000 psi)", radius: '3.50" (88.9 mm)' },
  { tube: '1"', odId: "25.4 × 14.27 mm", rating: "1,379 bar (20,000 psi)", radius: '4.63" (117.6 mm)' },
  { tube: '1"', odId: "25.4 × 11.13 mm", rating: "2,068 bar (30,000 psi)", radius: '4.63" (117.6 mm)' },
  { tube: '1/4"', odId: "6.35 × 2.11 mm", rating: "4,137 bar (60,000 psi)", radius: '1.25" (31.8 mm)' },
  { tube: '3/8"', odId: "9.53 × 3.18 mm", rating: "4,137 bar (60,000 psi)", radius: '1.75" (44.5 mm)' },
  { tube: '9/16"', odId: "14.29 × 4.78 mm", rating: "4,137 bar (60,000 psi)", radius: '2.63" (66.8 mm)' },
];

// Ports that share a thread but belong to different pressure classes (HIFLUX port table).
const SHARED_THREADS = [
  { thread: '9/16"-18 UNF', ports: 'H2006 (3/8" tube, 1,379 bar) · H6004 (1/4" tube, 4,137 bar) · H10004 (1/4" tube, 6,895 bar)' },
  { thread: '1-1/8"-12 UNF', ports: 'H6009 (9/16" tube, 4,137 bar) · H10009 (9/16" tube, 6,895 bar)' },
  { thread: '13/16"-16 UN', ports: 'H1008 (1/2" tube, 690 bar) · H2009 (9/16" tube, 1,379 bar)' },
  { thread: '1-3/8"-12 UNF', ports: 'H2016 (1" tube, 1,379 bar) · H3016 (1" tube, 2,068 bar)' },
];

const TYPES: { type: string; name: string; note: string; tags: string[]; side: string }[] = [
  { type: "Tube", name: "High pressure tube", note: "Cold-worked 316 stainless steel in 3, 4 or 6 m lengths.", tags: ["Medium", "High", "Ultra high"], side: "1/8\" to 1\" OD" },
  { type: "Nipple", name: "Coned & threaded nipples", note: "Short lengths, ready coned and threaded at both ends.", tags: ["2.75\" to 12\" long"], side: "1/4\" to 9/16\"" },
  { type: "Tooling Set", name: "Coning & threading tools", note: "Coning, threading and reseating tools, dies, cutters, collets and guide bushings.", tags: ["Coning", "Threading", "Reseating", "Spares"], side: "" },
  { type: "Tube Support", name: "Tube supports", note: "316 stainless steel clamps with a polymer insert.", tags: ["1 line", "2 line", "3 line"], side: "" },
];

export default function Page() {
  const max = Math.max(...D.map((l) => l.pressurePsi));
  const items: TypeItem[] = TYPES.map((t) => {
    const rows = D.filter((l) => l.type === t.type);
    return {
      key: t.type, name: t.name, brand: "Hiflux", count: rows.length, unit: "product lines", note: t.note, img: rows[0].image, href: type(t.type),
      figure: psiRange(rows.map((l) => l.pressurePsi)), side: t.side, bar: rows[0].pressurePsi ? Math.max(...rows.map((l) => l.pressurePsi)) / max : undefined, tags: t.tags,
    };
  });
  return (
    <TypePage config={{
      kicker: "Hydrogen tubing", h1: ["High pressure", "tubing & tooling"],
      lead: "Everything to make up a cone & thread line: Hiflux tube, ready-made nipples, the tools to cone and thread tube on site, and supports to hold it.",
      specs: [["Product lines", String(D.length)], ["Tube rating", "793–6,895 bar (11,500–100,000 psi)"], ["Tube OD", "1/8\" to 1\""], ["Material", "Cold-worked 316 stainless"], ["Tube lengths", "3, 4 or 6 m"], ["Tools for", "1/4\" to 9/16\" tube"]],
      models: M, total: D.length, modelsLabel: `View all ${D.length} product lines`, brands: ["Hiflux"],
      visual: { img: "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube.png", alt: "Hiflux high pressure tube" },
      series: { kicker: "Products", title: "Tube, nipples, tools or supports", lead: "Each one opens its product lines.", items },
      which: {
        title: "Which one for which job",
        rows: [
          { job: "Run a long line with bends", pick: "Plain tube, coned and threaded on site", href: type("Tube") },
          { job: "Start with cone & thread, without buying tools", pick: "Coned & threaded nipples", href: type("Nipple") },
          { job: "Prepare tube ends on site", pick: "Coning and threading tools", href: type("Tooling Set") },
          { job: "Reuse a fitting or valve with a damaged cone seat", pick: "Reseating tool", href: `${M}/tool-reseating` },
          { job: "Stop a tube run from moving", pick: "Tube supports by tube size", href: "/high-pressure/tubing/tube-supports" },
        ],
      },
      points: { kicker: "Buying notes", title: "Before you order", items: [
        { icon: "compare", title: "Tube or nipple?", text: "Plain tube is coned and threaded on site with a tooling set. Nipples arrive ready made at both ends in the length you order. New to cone and thread? Start with nipples." },
        { icon: "lock", title: "Order by port code", text: "Some ports share a thread across pressure classes. A part that screws in is not proof it is rated for the line. The port code is in every part number." },
        { icon: "ruler", title: "Respect the bend radius", text: "Bend tube to at least the minimum radius in the table below. Tighter bends work-harden the tube; where the route will not allow it, use a fitting." },
      ] },
      faq: { title: "Tubing and tooling questions", items: [
        { icon: "speed", q: "Which pressure class do I need?", a: "Tube and nipples are made for one pressure class, from 1,379 bar (20,000 psi) to 6,895 bar (100,000 psi). Use tube, fittings and valves of the same class." },
        { icon: "build", q: "What do I need to cone and thread tube?", a: "A coning tool to cut the cone, then a threading tool with the right die and guide bushing for the tube size. Spare cutters and collets are listed too." },
        { icon: "settings", q: "What does the reseating tool do?", a: "It restores a damaged cone seat in a fitting or valve body on site, so the part can be reused instead of replaced." },
        { icon: "verified", q: "Can I get certificates?", a: "Product certificates are available on request and vary by product. Ask for the one you need with your quote." },
      ] },
      guides: [{ label: "Hydrogen tubing", href: "/high-pressure/tubing" }, { label: "High pressure tubing", href: "/high-pressure/tubing/high-pressure-tubing" }, { label: "Cone & threaded nipples", href: "/high-pressure/cone-threaded-nipples" }],
      cta: { title: "Making up a new line?", text: "Send the tube size, working pressure and total length and we’ll quote the tube, tools and supports together." },
    }}>
      <Section id="sizes" bg="surface" eyebrow="Reference" title="Tube Sizes and Minimum Bend Radius" intro="Bend radius is measured to the centre line of the tube. Dimensions from the HIFLUX catalogue, for reference.">
        <DataTable caption="Tube sizes, ratings and minimum bend radius"
          columns={[{ key: "tube", label: "Tube", nocap: true }, { key: "odId", label: "OD × ID", nocap: true }, { key: "rating", label: "Rating", nocap: true }, { key: "radius", label: "Min. bend radius", nocap: true }]}
          rows={TUBE_TABLE.map((r) => ({ id: r.tube + r.odId, ...r }))} />
        <Box component="h3" sx={{ mt: 6, mb: 1, fontSize: "1.35rem", fontWeight: 800 }}>Same Thread, Different Pressure Class</Box>
        <Box component="p" sx={{ m: 0, mb: 2.5, maxWidth: 760 }}>These ports share a thread but are rated differently. Order by port code, not by thread.</Box>
        <DataTable caption="Ports that share a thread" columns={[{ key: "thread", label: "Thread", nocap: true, nowrap: true }, { key: "ports", label: "Port codes using it", nocap: true }]}
          rows={SHARED_THREADS.map((r) => ({ id: r.thread, ...r }))} />
      </Section>
    </TypePage>
  );
}
