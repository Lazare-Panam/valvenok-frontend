// Type page (shared TypePage design). Models table at ./products, a page per part number at ./[id].
// Metadata in layout.tsx.
import FittingTypePage, { PIPE_CTA, PIPE_FAQ, PIPE_GUIDES, PIPE_POINTS } from "@/src/app/high-pressure/fittings/_shared/FittingTypePage";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";
import { CFG } from "./config";

export default function Page() {
  return (
    <FittingTypePage cfg={CFG} copy={{
      kicker: "High pressure pipe fittings", h1: ["High pressure", "plugs & caps"],
      lead: "Plugs and caps close off ports and line ends that are not in use. {n} Panam models in SS 316, up to 1,034 bar (15,000 psi).",
      img: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/pipe-cap-hp.jpg", title: "Pick a plug or cap",
      notes: { "Hex Plug": "Male thread, closes a female port.", "Tube Plug": "37° JIC, closes a flare connection.", "Pipe Cap": "Female thread, covers a male pipe end." },
      which: [
        { job: "Close an unused female port", pick: "Hex plug", to: "type:Hex Plug" },
        { job: "Cover a male pipe end", pick: "Pipe cap", to: "type:Pipe Cap" },
        { job: "Close a 37° JIC flare connection", pick: "Tube plug", to: "type:Tube Plug" },
      ],
      points: PIPE_POINTS,
      faq: { title: "Plug and cap questions", items: [{ icon: "compare", q: "Plug or cap?", a: "A plug has a male thread and goes into a port. A cap has a female thread and goes over a pipe end." }, PIPE_FAQ.THREADS, PIPE_FAQ.RATING, PIPE_FAQ.CERT] },
      guides: PIPE_GUIDES, cta: PIPE_CTA,
      children: <RangeCopy path="/high-pressure/pipe-fittings/end-connections" />,
    }} />
  );
}
