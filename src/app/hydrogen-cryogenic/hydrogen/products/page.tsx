// Youngdo hydrogen cylinder valve models: every model in one server-rendered table,
// each linking to its own page ([id]). Metadata lives in layout.tsx.
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";
import GasModelList from "@/src/app/high-pressure/fittings/_shared/GasModelList";
import { gasPressure } from "@/src/app/high-pressure/fittings/_shared/gasPart";
import { H2_CFG, H2_ROWS } from "../parts";

export default function Page() {
  return (
    <>
    <GasModelList
      rows={H2_ROWS.map((r) => ({ ...r, pressureBar: gasPressure(r.workingPressure) }))}
      base={H2_CFG.base}
      title="Hydrogen cylinder valve models"
      intro={`All ${H2_ROWS.length} Youngdo hydrogen cylinder valves: 700 and 350 bar (70 and 35 MPa) cylinder valves, 450 bar (45 MPa) YHT valves, the DRV-350 quick-connect valve and the YEX-1100 explosion-proof valve. Approvals vary by model. Open a model for its full specification or a quote.`}
      overview={{ href: "/hydrogen-cryogenic/hydrogen", label: "Hydrogen cylinder valves overview" }}
      groupLabel="Series"
      logo="https://pblol2.blob.core.windows.net/valvenok-images/brands/youngdo-logo.png"
    />
    <RangeCopy path="/hydrogen-cryogenic/hydrogen/products" />
    </>
  );
}
