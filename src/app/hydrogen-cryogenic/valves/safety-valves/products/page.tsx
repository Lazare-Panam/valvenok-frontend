// Model list for the Hiflux high pressure safety valves, rupture discs and safety heads.
// Server page: the table (SafetyModelsView) renders in full in the HTML, with an
// ItemList of Product entries for the 13 models. The selection guide is the parent page.
import SafetyModelsView from "./SafetyModelsView";
import { RAW, SAFETY_PRODUCTS, imgOf, rating, CONNECTION } from "../items";

const SITE = "https://www.valvenok.com";
const PAGE = `${SITE}${SAFETY_PRODUCTS}`;

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE}#webpage`,
      url: PAGE,
      name: "Hiflux Relief Valve & Rupture Disc Models",
      inLanguage: "en-GB",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: RAW.length,
        itemListElement: RAW.map((r, k) => ({
          "@type": "ListItem",
          position: k + 1,
          item: {
            "@type": "Product",
            name: `Hiflux ${r.name}`,
            url: `${SITE}${SAFETY_PRODUCTS}/${r.slug}`,
            image: imgOf(r),
            brand: { "@type": "Brand", name: "Hiflux" },
            category: r.type,
            description: `Hiflux high pressure ${r.type.toLowerCase()}, ${rating(r)}, ${r.service.toLowerCase()} service, ${CONNECTION.toLowerCase()} connection.`,
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Hydrogen & High Pressure", item: `${SITE}/hydrogen-cryogenic` },
        { "@type": "ListItem", position: 3, name: "High Pressure Safety Valves", item: `${SITE}/hydrogen-cryogenic/valves/safety-valves` },
        { "@type": "ListItem", position: 4, name: "Models", item: PAGE },
      ],
    },
  ],
};

export default function SafetyValveModelsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <SafetyModelsView />
    </>
  );
}
