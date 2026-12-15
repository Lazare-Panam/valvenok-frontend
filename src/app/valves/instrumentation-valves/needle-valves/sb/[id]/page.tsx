// One page per SB series needle valve part number.
import { productRoute } from "../../../_kit/route";
import { NEEDLE_MODELS } from "../../../_kit/data/needle";

const r = productRoute(() => NEEDLE_MODELS.SB, {
  href: "/valves/instrumentation-valves/needle-valves",
  title: "Compare the needle valve series",
  text: "IB, HB, HP and SB series side by side: pressure, body style, block & bleed versions and ends.",
  cta: "Needle valves guide",
});

export const dynamicParams = true;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
