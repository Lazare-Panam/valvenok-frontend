// One page per Hiflux valve line: shared part page + Product JSON-LD (no price, no part number).
import { familyPartRoute } from "@/src/app/high-pressure/fittings/_shared/familyPart";
import { VALVE_CFG, VALVE_ROWS } from "../parts";

const route = familyPartRoute(VALVE_CFG, VALVE_ROWS);
export const generateMetadata = route.generateMetadata;
export default route.Page;
