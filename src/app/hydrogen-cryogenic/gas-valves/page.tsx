// Gas & cryogenic valves: category page (menu: Hydrogen & High Pressure > Gas & Cryogenic).
// Counts come from each range's own data. Every model is in the hydrogen, LPG or industrial gas table.
import GasSection from "./GasSection";
import { GAS_VALVE_DATA } from "@/src/app/high-pressure/valves/gas-valves/data";
import { LPG_VALVES } from "../lpg/lpgData";
import { IG_VALVES } from "../industrial-gas/igData";

export default function Page() {
  return <GasSection total={GAS_VALVE_DATA.length} lpg={LPG_VALVES.length} ig={IG_VALVES.length} h2={GAS_VALVE_DATA.length - LPG_VALVES.length - IG_VALVES.length} />;
}
