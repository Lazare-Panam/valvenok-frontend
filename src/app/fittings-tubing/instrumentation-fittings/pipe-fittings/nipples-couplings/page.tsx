import { SubTypeRoute } from "@/src/app/fittings-tubing/_kit/routes";

// Sub-type page (level 3), refreshed hourly. Copy in _kit/subtypes.ts; models table at ./products;
// a page per part number at pipe-fittings/products/[id].
export const revalidate = 3600;

export default function Page() {
  return <SubTypeRoute fam="pipe" group="nipples-couplings" />;
}
