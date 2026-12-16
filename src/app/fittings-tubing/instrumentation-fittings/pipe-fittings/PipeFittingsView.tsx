"use client";

// Pipe fittings type page (Instrumentation fittings › Pipe fittings). Sizes,
// thread forms and counts come from the Panam data behind the model lists.

import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import HeightOutlinedIcon from "@mui/icons-material/HeightOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import FamilyTypePage from "@/src/app/fittings-tubing/_kit/FamilyTypePage";

const BASE = "/fittings-tubing/instrumentation-fittings/pipe-fittings";
const V = "https://pblol2.blob.core.windows.net/valvenok-images/products/pipe-fittings";
const P = "https://pblol2.blob.core.windows.net/panam-images/products/pipe-fittings";
const fmt = (n: number) => n.toLocaleString("en-GB");

export default function PipeFittingsView({ total, groups }: { total: number; groups: Record<string, number> }) {
  const g = (k: string) => groups[k] ?? 0;
  return (
    <FamilyTypePage
      total={total}
      hero={{
        kicker: "Instrumentation fittings",
        h1: ["SS316", "pipe fittings"],
        lead: <>Threaded stainless steel fittings for instrument and process pipework: nipples, couplings, adapters, bushings, plugs, caps, elbows, tees, crosses and unions. {fmt(total)} Panam part numbers, each with its own page.</>,
        brands: ["Panam"],
        img: `${P}/female-tee-bspp.png`,
        imgAlt: "Panam SS316 female tee pipe fitting",
        facts: [["Material", "Stainless steel 316"], ["Pipe threads", "1/16\" – 2\""], ["Thread forms", "NPT, BSPT, BSPP"], ["Also", "SAE/MS, metric"], ["Types", "30 fitting types"], ["Models", fmt(total)]],
        primary: { label: "View all models", href: `${BASE}/all` },
        secondary: { label: "Request a quote", href: "/contact" },
      }}
      about={{
        kicker: "Overview",
        title: "Threaded fittings for instrument pipework",
        paragraphs: [
          <>Pipe fittings join threaded pipe, valves and instruments where a tube fitting is not used: a nipple between two female ports, a tee to add a gauge or vent, a bushing to step down a size, a plug or cap to close a spare port.</>,
          <>Panam makes the range in stainless steel 316 (part numbers end in -SS) with pipe threads from 1/16&quot; to 2&quot; in NPT, BSPT and BSPP, plus SAE/MS straight threads and metric threads from M14 to M27 on selected parts. Tapered NPT and BSPT seal on the thread with tape or sealant; parallel BSPP, SAE/MS and metric threads need a bonded washer, O-ring or face seal.</>,
          <>The {fmt(total)} part numbers cover 30 fitting types in five groups. Long nipples come in several lengths, shown as a length variant in the part number. Each group opens as a filtered view of the one model list, and each part number has its own page with a quote button.</>,
        ],
        aside: { title: "At a glance", rows: [["Brand", "Panam"], ["Material", "SS316"], ["Inch threads", "1/16\" – 2\""], ["Metric threads", "M14 – M27"], ["Thread forms", "NPT, BSPT, BSPP, SAE/MS, metric"], ["Certificates", "On request"]] },
      }}
      cards={{
        kicker: "Families",
        title: "Every pipe fitting family",
        lead: "Pick a family to see its models, or open the full list and filter by type and thread.",
        cards: [
          { title: "Nipples & couplings", text: "Hex, long, reducing, close and long pipe nipples, plus hex and reducing hex couplings.", tag: "HN · HLN · HRN · CN · HC", count: g("nipples-couplings"), img: `${V}/hex-nipples-bspp-x-bspp-png.png`, href: `${BASE}/nipples-couplings`, brands: ["Panam"] },
          { title: "Adapters, bushings, plugs & caps", text: "Adapters and reducing adapters, reducing bushings, hex and hollow hex plugs and pipe caps.", tag: "A · RA · RB · HP · PC", count: g("adapters-plugs"), img: `${V}/adaptors.jpg`, href: `${BASE}/adapters-plugs`, brands: ["Panam"] },
          { title: "Elbows", text: "Female, male and street elbows for a 90° turn at a threaded port.", tag: "FE · ME · SE", count: g("elbows"), img: `${P}/female-elbow-bspp.png`, href: `${BASE}/elbows`, brands: ["Panam"] },
          { title: "Tees & crosses", text: "Female, male, branch, run, street and union tees and crosses.", tag: "FT · MT · BT · RT · C", count: g("tees-cross"), img: `${P}/female-tee-bspp.png`, href: `${BASE}/tees-cross`, brands: ["Panam"] },
          { title: "Unions & connectors", text: "Unions, bulkhead unions, swivel unions and connectors and union elbows.", tag: "U · BHU · SU · SC · UE", count: g("unions-connectors"), img: `${P}/union-bspt-final.png`, href: `${BASE}/unions-connectors`, brands: ["Panam"] },
        ],
      }}
      which={{
        title: "Which pipe fitting for which job",
        rows: [
          { job: "Join two female threaded ports", pick: "Hex nipple", href: `${BASE}/nipples-couplings`, why: "Male thread both ends; reducing nipples change size too." },
          { job: "Join two male threads", pick: "Hex coupling", href: `${BASE}/nipples-couplings`, why: "Female thread both ends." },
          { job: "Step a port down a size", pick: "Reducing bushing or adapter", href: `${BASE}/adapters-plugs`, why: "Male one size outside, female a smaller size inside." },
          { job: "Close a spare port", pick: "Hex plug or pipe cap", href: `${BASE}/adapters-plugs`, why: "Plug for a female port, cap for a male end." },
          { job: "Add a gauge, switch or vent", pick: "Tee", href: `${BASE}/tees-cross`, why: "Branch or run tee in the thread form of the line." },
          { job: "Break the joint later without turning the pipe", pick: "Union", href: `${BASE}/unions-connectors`, why: "The nut joins two halves, so neither pipe has to rotate." },
        ],
      }}
      faq={[
        { q: "What is the difference between NPT, BSPT and BSPP?", a: "NPT (US) and BSPT (ISO tapered) are tapered threads that seal on the thread with tape or sealant. BSPP (ISO parallel) is a straight thread that needs a bonded washer, O-ring or face seal. NPT and BSPT have different thread angles and pitches, so they should not be mixed.", icon: CompareArrowsOutlinedIcon },
        { q: "How do I read the size in the part number?", a: "For NPT, BSPT and BSPP parts, the number before the thread letter is the size in sixteenths of an inch, so 4N is 1/4\" NPT, 8G is 1/2\" BSPP and 12R is 3/4\" BSPT. The model list and each product page show the size in full.", icon: StraightenOutlinedIcon },
        { q: "What do the L2.0, L3.0 endings mean?", a: "They are the length variants of long nipples. Each length has its own part number and product page.", icon: HeightOutlinedIcon },
        { q: "Which material are the pipe fittings made from?", a: "Stainless steel 316; the part numbers end in -SS. Ask us if you need another material.", icon: ScienceOutlinedIcon },
        { q: "Can I get material certificates?", a: "Yes, material certificates are available on request. Mention it when you ask for a quote.", icon: VerifiedOutlinedIcon },
      ]}
      guides={[
        { label: "Instrumentation fittings for hydrogen", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
        { label: "Tube fittings", href: "/fittings-tubing/instrumentation-fittings/tube-fittings" },
        { label: "JIC fittings", href: "/fittings-tubing/instrumentation-fittings/jic-fittings" },
        { label: "Panam Valves website", href: "https://www.panamvalve.com/" },
      ]}
      cta={{ title: "Need pipe fittings quoted?", text: "Send the part numbers, or the fitting type, thread and quantity, and our UK team will come back with price and lead time." }}
    />
  );
}
