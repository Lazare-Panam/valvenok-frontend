// One page per gland / collar: shared part page + Product JSON-LD (no price).
import { fittingPartRoute } from "@/src/app/high-pressure/fittings/_shared/fittingRoutes";
import { CFG } from "../config";

const route = fittingPartRoute(CFG);
export const generateMetadata = route.generateMetadata;
export default route.Page;
