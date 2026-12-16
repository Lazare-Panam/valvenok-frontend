// Type page (shared TypePage design). Models table at ./products, a page per model at ./[slug].
// Metadata in ./layout.
import SightGlassType from "./SightGlassType";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";

export default function FlangedSightGlassPage() {
  return (
    <SightGlassType>
      <RangeCopy path="/filters-sight-glass/sight-glass" />
    </SightGlassType>
  );
}
