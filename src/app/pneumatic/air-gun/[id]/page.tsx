// One product page per model, rendered on first visit and then cached.
import { partRoute } from "@/src/app/_parts/partRoute";
import { AIR_GUN } from "@/src/app/pneumatic/parts";

export const revalidate = 3600;
export const generateStaticParams = () => [];
const route = partRoute(AIR_GUN);
export const generateMetadata = route.generateMetadata;
export default route.Page;
