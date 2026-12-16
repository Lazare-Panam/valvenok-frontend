// One product page per model, rendered on first visit and then cached.
import { partRoute } from "@/src/app/_parts/partRoute";
import { S301E_LEVER } from "@/src/app/valves/industrial-valves/butterfly-valves/_s301e/parts";

export const revalidate = 3600;
export const generateStaticParams = () => [];
const route = partRoute(S301E_LEVER);
export const generateMetadata = route.generateMetadata;
export default route.Page;
