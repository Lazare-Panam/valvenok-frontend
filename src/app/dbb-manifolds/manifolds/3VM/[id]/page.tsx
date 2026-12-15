// One page per 3-valve manifold part number.
import { productRoute } from "@/src/app/valves/instrumentation-valves/_kit/route";
import { M3_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";

const r = productRoute(() => M3_MODELS, {
  href: "/dbb-manifolds/manifolds",
  title: "2, 3 or 5-valve manifold?",
  text: "What each valve count does, mounting options and when to use a manifold rather than a DBB valve.",
  cta: "Manifolds guide",
});

export const dynamicParams = true;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
