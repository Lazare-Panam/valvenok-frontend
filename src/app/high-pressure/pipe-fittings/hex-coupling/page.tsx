// Type page (shared TypePage design). Models table at ./products, a page per part number at ./[id].
// Metadata in layout.tsx.
import FittingTypePage, { PIPE_CTA, PIPE_FAQ, PIPE_GUIDES, PIPE_POINTS } from "@/src/app/high-pressure/fittings/_shared/FittingTypePage";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";
import { CFG } from "./config";

export default function Page() {
  return (
    <FittingTypePage cfg={CFG} copy={{
      kicker: "High pressure pipe fittings", h1: ["High pressure", "hex couplings"],
      lead: "A hex coupling joins two male threads in a straight line. {n} Panam models in SS 316, equal and reducing, up to 1,034 bar (15,000 psi).",
      img: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/hex-coupling.png", title: "Equal or reducing",
      notes: { "Hex Coupling": "Same size at both ends.", "Reducing Hex Coupling": "A different size at each end." },
      which: [
        { job: "Join two male threads of the same size", pick: "Hex coupling", to: "type:Hex Coupling" },
        { job: "Join two male threads of different sizes", pick: "Reducing hex coupling", to: "type:Reducing Hex Coupling" },
        { job: "Join two female ports", pick: "Hex nipple", to: "/high-pressure/pipe-fittings/hex-nipples" },
        { job: "Branch the line", pick: "Tee or cross", to: "/high-pressure/pipe-fittings/tees-cross" },
      ],
      points: PIPE_POINTS,
      faq: { title: "Hex coupling questions", items: [{ icon: "compare", q: "Coupling or nipple?", a: "A coupling is female at both ends and joins two male threads. A nipple is male at both ends and joins two female ports." }, PIPE_FAQ.THREADS, PIPE_FAQ.RATING, PIPE_FAQ.CERT] },
      guides: PIPE_GUIDES, cta: PIPE_CTA,
      children: <RangeCopy path="/high-pressure/pipe-fittings/hex-coupling" />,
    }} />
  );
}
