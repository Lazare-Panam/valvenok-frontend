// One product page per model, rendered on first visit and then cached.
import { partRoute } from "@/src/app/_parts/partRoute";
import { SDNU } from "@/src/app/pneumatic/parts";

export const revalidate = 3600;
export const generateStaticParams = () => [];
const route = partRoute(SDNU);
export const generateMetadata = route.generateMetadata;
export default route.Page;
