"use client";

// Quick couplings type page (menu: Tubings & Fittings › Quick couplings).
// Series, materials, threads and sizes from ./quick-coupling/components/data.

import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import TypePage from "@/src/app/fittings-tubing/_kit/TypePage";

const LIST = "/quick-coupling-and-hoses/quick-coupling";
const Q = "https://pblol2.blob.core.windows.net/panam-images/products/quick-coupling";
const fmt = (n: number) => n.toLocaleString("en-GB");

export default function QuickCouplingsView({ total, bySeries }: { total: number; bySeries: Record<string, number> }) {
  const s = (k: string) => bySeries[k] ?? 0;
  return (
    <TypePage
      hero={{
        kicker: "Tubings & fittings",
        h1: ["Hydraulic", "quick couplings"],
        lead: <>Six Panam quick coupling series, ISO-A, ISO 16028, ISO 7241A, ISO 7241B, ISO 5675 and screw type, in carbon steel with BSPP and NPT threads from 1/4&quot; to 1&quot;. {fmt(total)} part numbers, each with its own page.</>,
        brands: ["Panam"],
        img: `${Q}/iso-a`,
        imgAlt: "Panam ISO-A hydraulic quick coupling",
        facts: [["Series", "6"], ["Body", "Carbon steel"], ["Threads", "BSPP, NPT"], ["Sizes", "1/4\" – 1\""], ["Supplied as", "Socket, plug or set"], ["Models", fmt(total)]],
        primary: { label: "View all models", href: LIST },
        secondary: { label: "Request a quote", href: "/contact" },
      }}
      about={{
        kicker: "Overview",
        title: "Connect and disconnect hydraulic lines by hand",
        paragraphs: [
          <>A quick coupling joins two hydraulic lines without tools: the plug goes into the socket and locks, and the two halves come apart again when the line has to be moved. Couplings are made to the interface of a series, so a socket and plug must be from the same series to connect.</>,
          <>Panam quick couplings come in six series for industrial, mobile and agricultural hydraulics: ISO-A, ISO 16028, ISO 7241A, ISO 7241B, ISO 5675 and screw type. All have carbon steel bodies and BSPP or NPT threads in 1/4&quot;, 3/8&quot;, 1/2&quot;, 3/4&quot; and 1&quot;.</>,
          <>ISO-A, ISO 16028 and screw type are sold as a socket or a plug. ISO 7241A, ISO 7241B and ISO 5675 are supplied as a matched set of socket and plug. Each part number has its own page with the series, thread and type, and a quote button.</>,
        ],
        aside: { title: "Part numbers per series", rows: [["ISO-A", fmt(s("ISOA"))], ["ISO 16028", fmt(s("ISO 16028"))], ["ISO 7241A", fmt(s("ISO 7241A"))], ["ISO 7241B", fmt(s("ISO 7241B"))], ["ISO 5675", fmt(s("ISO 5675"))], ["Screw type", fmt(s("Screw Type"))]] },
      }}
      cards={{
        kicker: "Series",
        title: "Every quick coupling series",
        lead: "All six series are in one model list; filter it by series, thread and type.",
        cards: [
          { title: "ISO-A", text: "Socket or plug, carbon steel, BSPP or NPT 1/4\" to 1\".", tag: "Socket · plug", count: s("ISOA"), img: `${Q}/iso-a`, href: LIST, brands: ["Panam"] },
          { title: "ISO 16028", text: "Socket or plug, carbon steel, BSPP or NPT 1/4\" to 1\".", tag: "Socket · plug", count: s("ISO 16028"), img: `${Q}/iso-16028`, href: LIST, brands: ["Panam"] },
          { title: "Screw type", text: "Socket or plug that screws together, carbon steel, BSPP or NPT 1/4\" to 1\".", tag: "Socket · plug", count: s("Screw Type"), img: `${Q}/screw_type`, href: LIST, brands: ["Panam"] },
          { title: "ISO 7241A", text: "Supplied as a matched set, carbon steel, BSPP or NPT 1/4\" to 1\".", tag: "Set", count: s("ISO 7241A"), img: `${Q}/iso-7214A`, href: LIST, brands: ["Panam"] },
          { title: "ISO 7241B", text: "Supplied as a matched set, carbon steel, BSPP or NPT 1/4\" to 1\".", tag: "Set", count: s("ISO 7241B"), img: `${Q}/iso-7241-b`, href: LIST, brands: ["Panam"] },
          { title: "ISO 5675", text: "Supplied as a matched set, carbon steel, BSPP or NPT 1/4\" to 1\".", tag: "Set", count: s("ISO 5675"), img: `${Q}/iso-5675`, href: LIST, brands: ["Panam"] },
        ],
      }}
      which={{
        title: "Which coupling for which job",
        rows: [
          { job: "Replacing a coupling on existing equipment", pick: "Same series as the mating half", href: LIST, why: "Halves from different series do not connect." },
          { job: "Buying socket and plug separately", pick: "ISO-A, ISO 16028 or screw type", href: LIST, why: "These series are sold as single halves." },
          { job: "Buying a complete pair", pick: "ISO 7241A, ISO 7241B or ISO 5675", href: LIST, why: "Supplied as a matched set." },
          { job: "Port thread", pick: "BSPP or NPT", href: LIST, why: "Every series comes in both, 1/4\" to 1\"." },
        ],
      }}
      faq={[
        { q: "Will any socket fit any plug?", a: "No. A socket and plug connect only within the same series, so match the series of the half already on your equipment. If you are not sure which series it is, send us a photo and the dimensions.", icon: LinkOutlinedIcon },
        { q: "Which threads and sizes are available?", a: "Every series comes with BSPP or NPT threads in 1/4\", 3/8\", 1/2\", 3/4\" and 1\".", icon: CompareArrowsOutlinedIcon },
        { q: "Are they sold in pairs?", a: "ISO 7241A, ISO 7241B and ISO 5675 are supplied as a matched set of socket and plug. ISO-A, ISO 16028 and screw type are sold as a socket or a plug.", icon: Inventory2OutlinedIcon },
        { q: "What are they made of?", a: "The bodies are carbon steel. Ask us if you need another material and we will check what Panam can supply.", icon: ScienceOutlinedIcon },
      ]}
      guides={[
        { label: "Instrumentation tubing", href: "/fittings-tubing/tubing" },
        { label: "Tubings & fittings", href: "/fittings-tubing" },
        { label: "Pipe fittings", href: "/fittings-tubing/instrumentation-fittings/pipe-fittings" },
        { label: "Panam Valves website", href: "https://www.panamvalve.com/" },
      ]}
      cta={{ title: "Need quick couplings quoted?", text: "Send the series, thread and size, or the part numbers and quantities, and our UK team will come back with price and lead time." }}
    />
  );
}
