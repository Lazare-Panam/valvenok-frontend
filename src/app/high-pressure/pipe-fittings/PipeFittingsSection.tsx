"use client";

// HP pipe fittings: section page (shared SectionPage), every type with its model count,
// "which fitting for which job", FAQ with icons. Facts from the Panam pipe-fitting data only.
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import CableOutlinedIcon from "@mui/icons-material/CableOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SectionPage, { type SectionConfig } from "@/src/app/high-pressure/fittings/_shared/SectionPage";

const IMG = "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings";
const B = "/high-pressure/pipe-fittings";

export default function PipeFittingsSection({ counts }: { counts: Record<string, number> }) {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const n = (k: string) => `${counts[k]} models`;
  const config: SectionConfig = {
    kicker: "Hydrogen & High Pressure · Fittings",
    h1: ["High pressure", "pipe fittings"],
    lead: `${total} Panam pipe fittings in SS 316, rated 690 to 1,034 bar (10,000 to 15,000 psi), with NPT, ISO parallel (BSPP) or 37° JIC threads. Every part has its own page with the full specification.`,
    sites: [{ name: "Panam Valves", url: "https://www.panamvalve.com/" }],
    types: [
      { title: "Hex nipples", brands: "Panam", text: "Equal, reducing and swivel nipples, including NPT to BSPP and JIC thread changers.", pressure: n("hex-nipples"), href: `${B}/hex-nipples`, img: `${IMG}/hex-nipples.jpg` },
      { title: "Hex couplings", brands: "Panam", text: "Hex and reducing hex couplings, NPT and ISO parallel.", pressure: n("hex-coupling"), href: `${B}/hex-coupling`, img: `${IMG}/hex-coupling.png` },
      { title: "Size adapters", brands: "Panam", text: "Change size with the same thread at both ends: NPT to NPT or BSPP to BSPP.", pressure: n("adapters"), href: `${B}/adapters`, img: `${IMG}/adapters.jpg` },
      { title: "Elbows", brands: "Panam", text: "Male, female, street, swivel male and swivel union elbows.", pressure: n("elbows"), href: `${B}/elbows`, img: `${IMG}/male-elbow-hp.png` },
      { title: "Tees & crosses", brands: "Panam", text: "Female, male and swivel union tees, and female crosses.", pressure: n("tees-cross"), href: `${B}/tees-cross`, img: `${IMG}/female-tee.png` },
      { title: "Plugs & caps", brands: "Panam", text: "Hex plugs, tube plugs and pipe caps, NPT, ISO parallel and 37° JIC.", pressure: n("end-connections"), href: `${B}/end-connections`, img: `${IMG}/pipe-cap-hp.jpg` },
    ],
    stats: [
      { value: String(total), unit: "parts", label: "Each with its own page" },
      { value: "1,034", unit: "bar", label: "Highest rating (15,000 psi)" },
      { value: "SS 316", label: "Stainless steel throughout" },
      { value: "3", unit: "threads", label: "NPT, ISO parallel (BSPP), 37° JIC" },
    ],
    intro: {
      kicker: "Overview",
      h2: "Threaded fittings for high pressure pipe and instrument lines",
      paras: [
        `Panam high pressure pipe fittings join, branch, turn, reduce and close threaded lines. The range covers six types and ${total} parts, all machined from SS 316 and rated 690 bar (10,000 psi) or 1,034 bar (15,000 psi) depending on size and type.`,
        "Connections are NPT (tapered), ISO parallel (BSPP) or 37° JIC, and several hex nipples change from one thread to another, such as NPT to BSPP. Sizes run from 1/8\" up to 2\" on nipples, plugs and caps.",
        "For cone & thread tube connections above 1,034 bar, use the high pressure cone & thread fittings instead. Tell us the line pressure, media and threads and we will confirm the part and quote it.",
      ],
      img: `${IMG}/hex-nipples.jpg`,
      imgAlt: "Panam high pressure hex nipple",
    },
    which: {
      title: "Which pipe fitting for which job",
      lead: "Start from what the fitting has to do. Each type page lists every size and thread with a filter.",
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
    typesTitle: { kicker: "Fitting types", h2: "Every high pressure pipe fitting", lead: "Pick a type to filter by size, thread and pressure, then open any part for its full specification." },
    faq: {
      title: "Pipe fitting questions",
      items: [
        { icon: CompareArrowsOutlinedIcon, q: "Pipe fittings or cone & thread fittings?", a: "Pipe fittings use pipe threads (NPT, ISO parallel or 37° JIC) and are rated 690 to 1,034 bar (10,000 to 15,000 psi) in this range. Cone & thread fittings seal metal to metal on a coned and threaded tube end and are used for higher pressures." },
        { icon: CableOutlinedIcon, q: "NPT or ISO parallel (BSPP)?", a: "NPT is a tapered thread that seals on the thread itself with a sealant or tape. ISO parallel (BSPP) is a parallel thread that seals with a washer or bonded seal at the face. Match the thread already in your equipment, or use a thread-changing hex nipple." },
        { icon: SpeedOutlinedIcon, q: "What pressure is each fitting rated to?", a: "Each part is rated 690 bar (10,000 psi) or 1,034 bar (15,000 psi), depending on type and size. The rating is in the model table and on every part page." },
        { icon: VerifiedOutlinedIcon, q: "Can I get certificates?", a: "Yes. Ask for material or test certificates when you request a quote." },
      ],
    },
    guides: [
      { label: "Leak-tight threads for hydrogen fittings", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
      { label: "High pressure cone & thread fittings", href: "/high-pressure/fittings" },
    ],
    cta: { title: "Not sure which fitting?", text: "Send us the thread, size and working pressure and we’ll match the Panam part and quote it." },
  };
  return <SectionPage config={config} />;
}
