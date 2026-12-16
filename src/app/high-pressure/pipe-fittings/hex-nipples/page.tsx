// Type page (shared TypePage design). Models table at ./products, a page per part number at ./[id].
// Metadata in layout.tsx.
import FittingTypePage, { PIPE_CTA, PIPE_FAQ, PIPE_GUIDES, PIPE_POINTS } from "@/src/app/high-pressure/fittings/_shared/FittingTypePage";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";
import { CFG } from "./config";

export default function Page() {
  return (
    <FittingTypePage cfg={CFG} copy={{
      kicker: "High pressure pipe fittings", h1: ["High pressure", "hex nipples"],
      lead: "A hex nipple joins two female ports, and can change size or thread at the same time. {n} Panam models in SS 316, up to 1,034 bar (15,000 psi).",
      img: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/hex-nipples.jpg", title: "Pick a nipple by type",
      notes: { "Hex Nipple": "Equal nipples and thread changers between NPT, ISO parallel and 37° JIC.", "Reducing Hex Nipple": "A smaller size at one end.", "Hex Nipple Swivel": "A swivel end, so the line does not have to turn." },
      which: [
        { job: "Join two female ports", pick: "Hex nipple", to: "type:Hex Nipple" },
        { job: "Change from NPT to ISO parallel or 37° JIC", pick: "Hex nipple with two thread types", to: "type:Hex Nipple" },
        { job: "Step down to a smaller port", pick: "Reducing hex nipple", to: "type:Reducing Hex Nipple" },
        { job: "Connect a line that cannot rotate", pick: "Swivel hex nipple", to: "type:Hex Nipple Swivel" },
      ],
      points: PIPE_POINTS,
      faq: { title: "Hex nipple questions", items: [{ icon: "swap", q: "Can a nipple change the thread type?", a: "Yes. Some models have NPT at one end and ISO parallel or 37° JIC at the other. Filter the product table by connection to see the pairs." }, PIPE_FAQ.THREADS, PIPE_FAQ.RATING, PIPE_FAQ.CERT] },
      guides: PIPE_GUIDES, cta: PIPE_CTA,
      children: <RangeCopy path="/high-pressure/pipe-fittings/hex-nipples" />,
    }} />
  );
}
