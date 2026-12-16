// Type page (shared TypePage design). Models table at ./products, a page per part number at ./[id].
// Metadata in layout.tsx.
import FittingTypePage, { PIPE_CTA, PIPE_FAQ, PIPE_GUIDES, PIPE_POINTS } from "@/src/app/high-pressure/fittings/_shared/FittingTypePage";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";
import { CFG } from "./config";

export default function Page() {
  return (
    <FittingTypePage cfg={CFG} copy={{
      kicker: "High pressure pipe fittings", h1: ["High pressure", "size adapters"],
      lead: "A size adapter joins two pipe sizes and keeps the same thread at both ends. {n} Panam models in SS 316, up to 1,034 bar (15,000 psi).",
      img: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/adapters.jpg", title: "Pick an adapter by thread",
      byConnection: true, names: { NPT: "NPT size adapters", BSPP: "ISO parallel (BSPP) size adapters" }, notes: { NPT: "NPT at both ends, a different size each side.", BSPP: "ISO parallel at both ends, a different size each side." },
      which: [
        { job: "Change size on an NPT line", pick: "NPT size adapter", to: "conn:NPT" },
        { job: "Change size on an ISO parallel (BSPP) line", pick: "ISO parallel size adapter", to: "conn:BSPP" },
        { job: "Change from NPT to ISO parallel or JIC", pick: "Hex nipple thread changer", to: "/high-pressure/pipe-fittings/hex-nipples" },
        { job: "Reduce between two male threads", pick: "Reducing hex coupling", to: "/high-pressure/pipe-fittings/hex-coupling" },
      ],
      points: PIPE_POINTS,
      faq: { title: "Size adapter questions", items: [{ icon: "compare", q: "Can an adapter change the thread type too?", a: "Not these ones: they change size only. To change thread, use a hex nipple with a different thread at each end." }, PIPE_FAQ.THREADS, PIPE_FAQ.RATING, PIPE_FAQ.CERT] },
      guides: PIPE_GUIDES, cta: PIPE_CTA,
      children: <RangeCopy path="/high-pressure/pipe-fittings/adapters" />,
    }} />
  );
}
