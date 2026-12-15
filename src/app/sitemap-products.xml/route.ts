// Every product (SKU) page that is NOT built at build time, so next-sitemap
// can't see it: actuator model pages and the safety valve models (rendered on
// first visit to stay under Azure's size limit) and the client-rendered high
// pressure product pages. Served as /sitemap-products.xml, listed in robots.txt
// and the sitemap index (next-sitemap.config.js).
// Pages next-sitemap already lists (HP needle valves, sanitary ferrules and
// clamps) are left out so no URL appears twice.
import { ITEMS as A0 } from "@/src/app/actuators/electric/iql/products/items";
import { ITEMS as A1 } from "@/src/app/actuators/electric/itl/products/items";
import { ITEMS as A2 } from "@/src/app/actuators/electric/itm/products/items";
import { ITEMS as A3 } from "@/src/app/actuators/electric/itq-micro/products/items";
import { ITEMS as A4 } from "@/src/app/actuators/electric/itq/products/items";
import { ITEMS as A5 } from "@/src/app/actuators/electric/pvae32/products/items";
import { ITEMS as A6 } from "@/src/app/actuators/electric/qs/products/items";
import { ITEMS as A7 } from "@/src/app/actuators/hydraulic/hlda/products/items";
import { ITEMS as A8 } from "@/src/app/actuators/hydraulic/lp-scotch-yoke/products/items";
import { ITEMS as A9 } from "@/src/app/actuators/hydraulic/pa-hx/products/items";
import { ITEMS as A10 } from "@/src/app/actuators/hydraulic/pa/products/items";
import { ITEMS as A11 } from "@/src/app/actuators/hydraulic/panda/products/items";
import { ITEMS as A12 } from "@/src/app/actuators/hydraulic/scotch-yoke/products/items";
import { ITEMS as A13 } from "@/src/app/actuators/limit-switches/its/products/items";
import { ITEMS as A14 } from "@/src/app/actuators/mechanical/itg/products/items";
import { ITEMS as A15 } from "@/src/app/actuators/mechanical/mab/products/items";
import { ITEMS as A16 } from "@/src/app/actuators/mechanical/maw/products/items";
import { ITEMS as A17 } from "@/src/app/actuators/pneumatic/hd/products/items";
import { ITEMS as A18 } from "@/src/app/actuators/pneumatic/mhd/products/items";
import { ITEMS as A19 } from "@/src/app/actuators/pneumatic/mplds/products/items";
import { ITEMS as A20 } from "@/src/app/actuators/pneumatic/pds/products/items";
import { ITEMS as A21 } from "@/src/app/actuators/pneumatic/plds/products/items";
import { ITEMS as A22 } from "@/src/app/hydrogen-cryogenic/valves/safety-valves/items";
import { HP_NEEDLE_VALVE_DATA as BALL } from "@/src/app/high-pressure/valves/ball-valves/hooks/hpNeedleValveData";
import { HP_NEEDLE_VALVE_DATA as CHECK } from "@/src/app/high-pressure/valves/check-valves/hooks/hpNeedleValveData";
import { HP_NEEDLE_VALVE_DATA as AOV } from "@/src/app/high-pressure/valves/aov/hooks/hpNeedleValveData";
import { HP_NEEDLE_VALVE_DATA as DBB } from "@/src/app/high-pressure/valves/dbb-valves/hooks/hpNeedleValveData";
import { HP_FITTINGS_DATA } from "@/src/app/high-pressure/fittings/hooks/hpAllFittingsData";
import { TUBING_DATA } from "@/src/app/fittings-tubing/tubing/components/data";

export const dynamic = "force-static";

const SITE = "https://www.valvenok.com";
const ids = (base: string, rows: { id: string }[]) => rows.map((r) => `${base}/${encodeURIComponent(r.id)}`);

function productPaths(): string[] {
  const models = [A0, A1, A2, A3, A4, A5, A6, A7, A8, A9, A10, A11, A12, A13, A14, A15, A16, A17, A18, A19, A20, A21, A22].flat().map((i) => i.href).filter((h): h is string => !!h && h.startsWith("/"));
  const all = [
    ...models,
    ...ids("/high-pressure/valves/ball-valves/products", BALL),
    ...ids("/high-pressure/valves/check-valves/products", CHECK),
    ...ids("/high-pressure/valves/aov/products", AOV),
    ...ids("/high-pressure/valves/dbb-valves/products", DBB),
    ...ids("/high-pressure/fittings/products", HP_FITTINGS_DATA),
    ...ids("/high-pressure/tubing/products", TUBING_DATA),
  ];
  return Array.from(new Set(all));
}

export function GET() {
  // No lastmod: the request time on every URL tells Google nothing (SEO audit, 14 Dec 2026).
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    productPaths().map((p) => `<url><loc>${SITE}${p}</loc><changefreq>weekly</changefreq><priority>0.6</priority></url>`).join("\n") +
    `\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
