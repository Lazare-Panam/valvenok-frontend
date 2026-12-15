// Hiflux safety valve / rupture disc product page, one per model (linked from the model list).
import type { Metadata } from "next";
import { detailPage, type Props } from "@/src/app/actuators/pneumatic/_series/detailPage";
import { ITEMS, HIFLUX_CATALOG, SAFETY_OVERVIEW, SAFETY_PRODUCTS } from "../../items";

const p = detailPage(ITEMS, {
  name: "Safety & Rupture Disc",
  kind: "", // title comes from the quote name, e.g. "Hiflux Gas Relief Valve to 1,999 bar (29,000 psi)"
  overview: SAFETY_OVERVIEW,
  products: SAFETY_PRODUCTS,
  catalog: { href: HIFLUX_CATALOG, label: "Hiflux catalogue (PDF)" },
  facts: 6,
  noun: "",
  plainTitle: true,
  picker: false, // several models share a name, so the picker would be ambiguous
  help: "Send the set or burst pressure (with tolerance and temperature for a disc), media, connection and design code and we’ll confirm the right Hiflux model, or call +44 7368 137917.",
});

export const dynamicParams = true; // rendered on first visit, then cached (see detailPage)
export const generateStaticParams = p.generateStaticParams;
// Same metadata as the shared helper, plus twitter:image = og:image (the root layout's is the logo)
export async function generateMetadata(props: Props): Promise<Metadata> {
  const m = await p.generateMetadata(props);
  const { slug } = await props.params;
  const i = ITEMS.find((x) => x.slug === slug);
  return i ? { ...m, twitter: { card: "summary_large_image", images: [i.image] } } : m;
}
export default p.Page;
