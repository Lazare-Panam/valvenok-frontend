// Bellows sealed check valve product page, one per model (new design, 15 Dec 2026).
import { productRoute } from "@/src/app/valves/industrial-valves/_pv/productRoute";
import { SEALED_CHECK, SEALED_BASE } from "../../../_data";

const r = productRoute(SEALED_CHECK, "id", {
  back: { href: `${SEALED_BASE}/check-valves/products`, label: "All sealed check valves" },
  guides: [
    { k: "How it works", t: "Bellows sealed valves", d: "How the welded bellows and packing backup stop stem leakage, and how to choose a model.", cta: "Sealed valves guide", href: SEALED_BASE },
    { k: "Other patterns", t: "Sealed globe, gate & check", d: "Compare the bellows sealed globe, gate and check valves we supply.", cta: "All sealed valves", href: `${SEALED_BASE}#ranges` },
  ],
  note: "Size, pressure rating, body material and certificates confirmed on your quote.",
  titleOf: (p) => p.name,
});

export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
