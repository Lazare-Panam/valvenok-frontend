// One page per Youngdo model: shared part page + Product JSON-LD (no price).
import { gasPartRoute } from "@/src/app/high-pressure/fittings/_shared/gasRoutes";
import { IG_CFG, IG_ROWS } from "../../parts";

const route = gasPartRoute(IG_CFG, IG_ROWS);
export const generateMetadata = route.generateMetadata;
export default route.Page;
