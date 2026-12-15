// One page per Hiflux product line: shared part page + Product JSON-LD (no price, no part number).
import { familyPartRoute } from "@/src/app/high-pressure/fittings/_shared/familyPart";
import { TUBE_CFG, TUBE_ROWS } from "../../parts";

const route = familyPartRoute(TUBE_CFG, TUBE_ROWS);
export const generateMetadata = route.generateMetadata;
export default route.Page;
