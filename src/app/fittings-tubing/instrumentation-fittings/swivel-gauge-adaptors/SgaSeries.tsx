"use client";

// Swivel gauge adaptors: the sections under the series hero (level-3 type page; models at ./products). Facts from the
// Panam PSGA data in ./components (types, threads, dimensions, material).

import ThreeSixtyOutlinedIcon from "@mui/icons-material/ThreeSixtyOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import { SeriesSections } from "@/src/app/fittings-tubing/_kit/TypePage";

const BASE = "/fittings-tubing/instrumentation-fittings/swivel-gauge-adaptors";

export default function SgaSeries() {
  return (
    <SeriesSections
      about={{
        kicker: "About the range",
        title: "Set the gauge face, then lock it",
        paragraphs: [
          "A pressure gauge on a threaded port rarely finishes tightening with its dial facing the operator. A swivel gauge adaptor sits between the port and the gauge: the inlet is tightened into the port, then the gauge end turns through 360° to face the right way and is locked by its nut, so neither the gauge nor the line is twisted.",
          "Panam PSGA adaptors are stainless steel 316 with silver-plated anti-gall threads. Type M seals metal to metal without an O-ring; Type S is a soft-sealing version with PTFE/Grafoil. Each comes with a 1/2\" NPT, BSPP or BSPT, or M20 × 1.5 inlet, as male × female or male × male (part numbers ending in -MM).",
          "Body length is 69 to 77 mm depending on the thread and outlet, with 1-1/4\" across flats on the nut and cap. Every part number in the list has its own page with the full dimensions and a quote button.",
        ],
        aside: { title: "At a glance", rows: [["Brand", "Panam"], ["Material", "SS316"], ["Types", "M (metal) · S (soft seal)"], ["Inlets", "1/2\" NPT, BSPP, BSPT, M20 × 1.5"], ["Outlets", "Male or female"], ["Length L", "69 – 77 mm"]] },
      }}
      which={{
        title: "Which adaptor for which job",
        rows: [
          { job: "General service, no elastomer wanted", pick: "Type M", href: `${BASE}/products`, why: "Metal-to-metal seal, no O-ring." },
          { job: "Seal that is easier to make tight", pick: "Type S", href: `${BASE}/products`, why: "Soft seal with PTFE/Grafoil." },
          { job: "Gauge has a male thread", pick: "Male × female (no -MM)", href: `${BASE}/products`, why: "Female outlet takes the gauge directly." },
          { job: "Outlet must go into a female port or fitting", pick: "Male × male (-MM)", href: `${BASE}/products`, why: "Male on both ends." },
        ],
      }}
      faq={[
        { q: "What does a swivel gauge adaptor do?", a: "It lets you turn a pressure gauge to face the right way after the adaptor is tightened into the port, then lock it, without twisting the gauge or the line.", icon: ThreeSixtyOutlinedIcon },
        { q: "Type M or Type S?", a: "Type M seals metal to metal and has no O-ring. Type S is a soft-sealing version with PTFE/Grafoil. Both are stainless steel 316.", icon: WaterDropOutlinedIcon },
        { q: "Which threads are available?", a: "1/2\" NPT, 1/2\" BSPP, 1/2\" BSPT and M20 × 1.5, each as male × female or male × male (part numbers ending in -MM).", icon: CompareArrowsOutlinedIcon },
        { q: "What size are the adaptors?", a: "Body length L is 69 to 77 mm depending on thread and outlet, width W is 3/4\" and both the nut and the cap are 1-1/4\" across flats. Each product page lists its own dimensions.", icon: StraightenOutlinedIcon },
      ]}
      guides={[
        { label: "Instrumentation fittings", href: "/fittings-tubing/instrumentation-fittings" },
        { label: "Pipe fittings", href: "/fittings-tubing/instrumentation-fittings/pipe-fittings" },
        { label: "Instrumentation fittings for hydrogen", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
      ]}
      cta={{ title: "Need swivel gauge adaptors quoted?", text: "Send the part number, or the thread and outlet you need and the quantity, and our UK team will come back with price and lead time." }}
    />
  );
}
