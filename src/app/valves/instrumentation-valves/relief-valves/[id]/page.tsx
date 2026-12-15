// One page per Instrumentation relief valve part number (API data, rendered on first visit and cached for an hour).
import { productRoute } from "../../_kit/route";
import { getReliefModels } from "../../_kit/data/api";

const r = productRoute(getReliefModels, {
  href: "/valves/instrumentation-valves",
  title: "Compare instrumentation valves",
  text: "Needle, ball, check and relief valves side by side, plus DBB valves and manifolds.",
  cta: "Instrumentation valves",
});

export const revalidate = 3600;
export const dynamicParams = true;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
