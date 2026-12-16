// Hydrogen fittings: category page (menu: Hydrogen & High Pressure > Hydrogen Fittings).
// Counts come from each range's own data. Metadata in layout.tsx.
import FittingsHub from "./FittingsHub";
import { HP_FITTINGS_DESCRIPTION } from "@/src/app/high-pressure/fittings/hooks/hpAllFittingsData";
import { nippleRows } from "@/src/app/high-pressure/cone-threaded-nipples/parts";
import { CFG as GLANDS } from "@/src/app/high-pressure/seals-glands/config";
import { CFG as ADAPTERS } from "@/src/app/high-pressure/pipe-fittings/adapters/config";
import { CFG as ELBOWS } from "@/src/app/high-pressure/pipe-fittings/elbows/config";
import { CFG as ENDS } from "@/src/app/high-pressure/pipe-fittings/end-connections/config";
import { CFG as COUPLINGS } from "@/src/app/high-pressure/pipe-fittings/hex-coupling/config";
import { CFG as NIPPLES } from "@/src/app/high-pressure/pipe-fittings/hex-nipples/config";
import { CFG as TEES } from "@/src/app/high-pressure/pipe-fittings/tees-cross/config";
import { FIT_ROWS } from "./parts";

export default function Page() {
  return (
    <FittingsHub
      cone={HP_FITTINGS_DESCRIPTION.total}
      pipe={[ADAPTERS, ELBOWS, ENDS, COUPLINGS, NIPPLES, TEES].reduce((n, c) => n + c.data.length, 0)}
      nipples={nippleRows().length}
      glands={GLANDS.data.length}
      blocks={FIT_ROWS.filter((r) => r.type === "Manifold Block").length}
    />
  );
}
