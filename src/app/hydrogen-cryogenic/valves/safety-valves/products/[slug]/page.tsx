// Hiflux safety valve / rupture disc product page, one per model (linked from the model list).
import { detailPage } from "@/src/app/actuators/pneumatic/_series/detailPage";
import { ITEMS, HIFLUX_CATALOG, SAFETY_OVERVIEW, SAFETY_PRODUCTS } from "../../items";

const p = detailPage(ITEMS, {
  name: "Safety & Rupture Disc",
  kind: "", // title comes from the quote name, e.g. "Hiflux Relief Valve, Factory Set (3,000 – 60,000 psi)"
  overview: SAFETY_OVERVIEW,
  products: SAFETY_PRODUCTS,
  catalog: { href: HIFLUX_CATALOG, label: "Hiflux catalogue (PDF)" },
  facts: 6,
  noun: "",
  plainTitle: true,
  picker: false, // several models share a name, so the picker would be ambiguous
  help: "Send the set or burst pressure, media, connection and temperature and we’ll confirm the right Hiflux model, or call +44 7368 137917.",
});

export const dynamicParams = true; // rendered on first visit, then cached (see detailPage)
export const generateStaticParams = p.generateStaticParams;
export const generateMetadata = p.generateMetadata;
export default p.Page;
