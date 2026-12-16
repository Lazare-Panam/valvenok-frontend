// Type page (shared TypePage design). Models table at ./products, a page per part number at ./[id].
// Metadata in layout.tsx.
import FittingTypePage, { PIPE_CTA, PIPE_FAQ, PIPE_GUIDES, PIPE_POINTS } from "@/src/app/high-pressure/fittings/_shared/FittingTypePage";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";
import { CFG } from "./config";

export default function Page() {
  return (
    <FittingTypePage cfg={CFG} copy={{
      kicker: "High pressure pipe fittings", h1: ["High pressure", "pipe elbows"],
      lead: "Elbows turn a threaded line through 90° without bending pipe. {n} Panam models in SS 316: male, female, street and swivel, up to 1,034 bar (15,000 psi).",
      img: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/male-elbow-hp.png", title: "Pick an elbow by type",
      notes: { "Male Elbow": "Male thread at both ends.", "Female Elbow": "Female thread at both ends.", "Street Elbow": "Male one end, female the other, so it screws straight into a port.", "Swivel Male Elbow": "A swivel end lets you set the direction before tightening.", "Swivel Union Elbow": "Swivels at both ends, for lines that cannot be turned." },
      which: [
        { job: "Turn between two female ports", pick: "Male elbow", to: "type:Male Elbow" },
        { job: "Turn between two male pipe ends", pick: "Female elbow", to: "type:Female Elbow" },
        { job: "Turn straight out of a port, without a nipple", pick: "Street elbow", to: "type:Street Elbow" },
        { job: "Point the outlet exactly where you need it", pick: "Swivel male elbow", to: "type:Swivel Male Elbow" },
        { job: "Join two lines that cannot rotate", pick: "Swivel union elbow", to: "type:Swivel Union Elbow" },
      ],
      points: PIPE_POINTS,
      faq: { title: "Pipe elbow questions", items: [{ icon: "swap", q: "When do I need a swivel elbow?", a: "When the fitting has to point a set way once it is tight. A plain threaded elbow ends up wherever the thread stops; a swivel end is lined up first and then tightened." }, PIPE_FAQ.THREADS, PIPE_FAQ.RATING, PIPE_FAQ.CERT] },
      guides: PIPE_GUIDES, cta: PIPE_CTA,
      children: <RangeCopy path="/high-pressure/pipe-fittings/elbows" />,
    }} />
  );
}
