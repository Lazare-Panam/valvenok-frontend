// Type page (shared TypePage design). Models table at ./products, a page per model at ./[slug].
// Metadata in ./layout.
import FiltrationType from "./FiltrationType";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";

export default function FiltrationPage() {
  return (
    <FiltrationType>
      <RangeCopy path="/filters-sight-glass/filtration" />
    </FiltrationType>
  );
}
