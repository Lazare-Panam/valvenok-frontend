// Type page (shared TypePage design). Models table at ./products, a page per part number at ./[id].
// Metadata in layout.tsx.
import FittingTypePage, { PIPE_CTA, PIPE_FAQ, PIPE_GUIDES, PIPE_POINTS } from "@/src/app/high-pressure/fittings/_shared/FittingTypePage";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";
import { CFG } from "./config";

export default function Page() {
  return (
    <FittingTypePage cfg={CFG} copy={{
      kicker: "High pressure pipe fittings", h1: ["High pressure", "tees & crosses"],
      lead: "Tees split a line three ways and crosses split it four ways. {n} Panam models in SS 316, up to 1,034 bar (15,000 psi).",
      img: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/female-tee.png", title: "Pick a tee or cross",
      notes: { "Female Tee": "Three female ports.", "Male Tee": "Three male ends.", "Swivel Union Tee": "Swivel ends, for lines that cannot be turned.", "Female Cross": "Four female ports." },
      which: [
        { job: "Branch a line into male pipe ends", pick: "Female tee", to: "type:Female Tee" },
        { job: "Branch a line into female ports", pick: "Male tee", to: "type:Male Tee" },
        { job: "Branch a line that cannot rotate", pick: "Swivel union tee", to: "type:Swivel Union Tee" },
        { job: "Split a line four ways", pick: "Female cross", to: "type:Female Cross" },
      ],
      points: PIPE_POINTS,
      faq: { title: "Tee and cross questions", items: [{ icon: "hub", q: "Can I close a branch I am not using?", a: "Yes. Fit a hex plug in a female port or a pipe cap over a male end." }, PIPE_FAQ.THREADS, PIPE_FAQ.RATING, PIPE_FAQ.CERT] },
      guides: PIPE_GUIDES, cta: PIPE_CTA,
      children: <RangeCopy path="/high-pressure/pipe-fittings/tees-cross" />,
    }} />
  );
}
