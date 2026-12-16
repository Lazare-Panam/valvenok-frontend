// One product page per model, rendered on first visit and then cached.
import { partRoute } from "@/src/app/_parts/partRoute";
import { SDNC } from "@/src/app/pneumatic/parts";

export const revalidate = 3600;
export const generateStaticParams = () => [];
const route = partRoute(SDNC);
export const generateMetadata = route.generateMetadata;
export default route.Page;
