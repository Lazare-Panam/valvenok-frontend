// Type page (shared TypePage design, the Needle Valves layout). All models table at ./products;
// each fitting type has its own type page and table below. Figures come from the fitting data.
import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";
import TypePage from "@/src/app/_type/TypePage";
import { psiRange, sizeRange, uniq } from "@/src/app/_type/derive";
import { PIPE_POINTS } from "@/src/app/high-pressure/fittings/_shared/FittingTypePage";
import { BY_KIND, PIPE_ROWS, type PipeKind } from "./all";

export const metadata: Metadata = metaWithImage({
  title: "High Pressure Pipe Fittings, SS 316 to 1,034 bar",
  description:
    "Panam SS 316 high pressure pipe fittings, 690 to 1,034 bar (10,000 to 15,000 psi): hex nipples, couplings, adapters, elbows, tees, crosses, plugs and caps.",
  path: "/high-pressure/pipe-fittings",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/hex-nipples.jpg",
});

const IMG = "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings";
const B = "/high-pressure/pipe-fittings";
const TYPES: { kind: PipeKind; name: string; note: string; img: string }[] = [
  { kind: "hex-nipples", name: "Hex nipples", note: "Equal, reducing and swivel nipples, including NPT to BSPP and JIC thread changers.", img: `${IMG}/hex-nipples.jpg` },
  { kind: "hex-coupling", name: "Hex couplings", note: "Hex and reducing hex couplings, NPT and ISO parallel.", img: `${IMG}/hex-coupling.png` },
  { kind: "adapters", name: "Size adapters", note: "Change size with the same thread at both ends: NPT to NPT or BSPP to BSPP.", img: `${IMG}/adapters.jpg` },
  { kind: "elbows", name: "Elbows", note: "Male, female, street, swivel male and swivel union elbows.", img: `${IMG}/male-elbow-hp.png` },
  { kind: "tees-cross", name: "Tees & crosses", note: "Female, male and swivel union tees, and female crosses.", img: `${IMG}/female-tee.png` },
  { kind: "end-connections", name: "Plugs & caps", note: "Hex plugs, tube plugs and pipe caps, NPT, ISO parallel and 37° JIC.", img: `${IMG}/pipe-cap-hp.jpg` },
];
const threads = (rows: typeof PIPE_ROWS) => uniq(rows.flatMap((r) => r.connectionType.split(" × ")));

export default function Page() {
  const total = PIPE_ROWS.length;
  const top = Math.max(...PIPE_ROWS.map((r) => r.pressurePsi));
  return (
    <TypePage config={{
      kicker: "Hydrogen fittings", h1: ["High pressure", "pipe fittings"],
      lead: `${total} Panam pipe fittings in SS 316, rated 690 to 1,034 bar (10,000 to 15,000 psi), with NPT, ISO parallel (BSPP) or 37° JIC threads. Every part has its own page with the full specification.`,
      specs: [["Models", String(total)], ["Pressure", psiRange(PIPE_ROWS.map((r) => r.pressurePsi)) ?? ""], ["Material", "SS 316"], ["Threads", "NPT · ISO parallel · 37° JIC"], ["Sizes", sizeRange(PIPE_ROWS.flatMap((r) => r.connectionSize.split(" × ")))], ["Types", String(TYPES.length)]],
      models: `${B}/products`, total, brands: ["Panam"],
      visual: { img: `${IMG}/hex-nipples.jpg`, alt: "Panam high pressure hex nipple" },
      series: {
        title: "Pick a fitting by type", lead: "Six types. Each one opens its own page, with every size and thread in its product table.",
        items: TYPES.map((t) => {
          const rows = BY_KIND[t.kind], psi = rows.map((r) => r.pressurePsi);
          return { key: t.kind, name: t.name, brand: "Panam", count: rows.length, note: t.note, img: t.img, href: `${B}/${t.kind}`, figure: psiRange(psi), bar: Math.max(...psi) / top, side: sizeRange(rows.flatMap((r) => r.connectionSize.split(" × "))), tags: threads(rows).slice(0, 5) };
        }),
      },
      which: {
        title: "Which pipe fitting for which job",
        rows: [
        { job: "Join two male threads, or change thread type", pick: "Hex nipple (thread-changing types for NPT to BSPP or JIC)", href: `${B}/hex-nipples` },
        { job: "Join two female threads", pick: "Hex coupling", href: `${B}/hex-coupling` },
        { job: "Change size, same thread", pick: "Size adapter, reducing hex coupling or reducing hex nipple", href: `${B}/adapters` },
        { job: "Turn the line 90°", pick: "Elbow: male, female, street or swivel", href: `${B}/elbows` },
        { job: "Branch a line", pick: "Tee (three ports) or female cross (four ports)", href: `${B}/tees-cross` },
        { job: "Close a port or line end", pick: "Hex plug, tube plug or pipe cap", href: `${B}/end-connections` },
        { job: "Run above 1,034 bar (15,000 psi)", pick: "Cone & thread fittings, up to 10,342 bar (150,000 psi)", href: "/high-pressure/fittings" },
        ],
      },
      about: {
        title: "Threaded fittings for high pressure pipe and instrument lines",
        paras: [
        `Panam high pressure pipe fittings join, branch, turn, reduce and close threaded lines. The range covers six types and ${total} parts, all machined from SS 316 and rated 690 bar (10,000 psi) or 1,034 bar (15,000 psi) depending on size and type.`,
        "Connections are NPT (tapered), ISO parallel (BSPP) or 37° JIC, and several hex nipples change from one thread to another, such as NPT to BSPP. Sizes run from 1/8\" up to 2\" on nipples, plugs and caps.",
        "For cone & thread tube connections above 1,034 bar, use the high pressure cone & thread fittings instead. Tell us the line pressure, media and threads and we will confirm the part and quote it.",
        ],
      },
      points: PIPE_POINTS,
      faq: {
        title: "Pipe fitting questions",
        items: [
        { icon: "compare", q: "Pipe fittings or cone & thread fittings?", a: "Pipe fittings use pipe threads (NPT, ISO parallel or 37° JIC) and are rated 690 to 1,034 bar (10,000 to 15,000 psi) in this range. Cone & thread fittings seal metal to metal on a coned and threaded tube end and are used for higher pressures." },
        { icon: "cable", q: "NPT or ISO parallel (BSPP)?", a: "NPT is a tapered thread that seals on the thread itself with a sealant or tape. ISO parallel (BSPP) is a parallel thread that seals with a washer or bonded seal at the face. Match the thread already in your equipment, or use a thread-changing hex nipple." },
        { icon: "speed", q: "What pressure is each fitting rated to?", a: "Each part is rated 690 bar (10,000 psi) or 1,034 bar (15,000 psi), depending on type and size. The rating is in the model table and on every part page." },
        { icon: "verified", q: "Can I get certificates?", a: "Yes. Ask for material or test certificates when you request a quote." },
        ],
      },
      guides: [{ label: "Leak-tight threads for hydrogen fittings", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" }, { label: "High pressure cone & thread fittings", href: "/high-pressure/fittings" }],
      cta: { title: "Not sure which fitting?", text: "Send us the thread, size and working pressure and we’ll match the Panam part and quote it." },
    }} />
  );
}
