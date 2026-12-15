// One page per Youngdo model: shared part page + Product JSON-LD (no price).
import { gasPartRoute } from "@/src/app/high-pressure/fittings/_shared/gasRoutes";
import { LPG_CFG, LPG_ROWS } from "../../parts";

const route = gasPartRoute(LPG_CFG, LPG_ROWS);
export const generateMetadata = route.generateMetadata;
export default route.Page;
