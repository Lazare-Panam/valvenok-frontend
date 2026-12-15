// Plug and cap models: shared HP model list; every part number links to its own page ([id]).
// Metadata lives in layout.tsx.
import { FittingList } from "@/src/app/high-pressure/fittings/_shared/fittingRoutes";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";
import { CFG } from "./config";

export default function Page() {
  return (
    <>
      <FittingList cfg={CFG} />
      <RangeCopy path="/high-pressure/pipe-fittings/end-connections" />
    </>
  );
}
