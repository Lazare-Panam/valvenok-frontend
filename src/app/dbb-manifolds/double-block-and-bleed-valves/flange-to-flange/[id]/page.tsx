// One page per Flange to flange DBB valve part number.
import { productRoute } from "@/src/app/valves/instrumentation-valves/_kit/route";
import { DBB_FXF_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";

const r = productRoute(() => DBB_FXF_MODELS, {
  href: "/dbb-manifolds/double-block-and-bleed-valves",
  title: "DBB vs DIB, and when to use one",
  text: "What double block and bleed means, DBB vs DIB, and when one body beats two separate valves.",
  cta: "DBB valves guide",
});

export const dynamicParams = true;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
