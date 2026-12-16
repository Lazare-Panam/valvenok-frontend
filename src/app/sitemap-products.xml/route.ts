// Every product (SKU) page that is NOT built at build time, so next-sitemap
// can't see it: actuator model pages and the safety valve models (rendered on
// first visit to stay under Azure's size limit) and the client-rendered high
// pressure product pages. Served as /sitemap-products.xml, listed in robots.txt
// and the sitemap index (next-sitemap.config.js).
// Pages next-sitemap already lists (HP needle valves, sanitary ferrules and
// clamps) are left out so no URL appears twice.
// 15 Dec 2026: plus every product page added in the redesign that renders on first visit
// (newProductPaths). Pages built ahead (_pv process/sealed/marine/MARS, _range regulators,
// water meters, filters, sight glass) are listed by next-sitemap and left out here.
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
import { ITEMS as BF0 } from "@/src/app/valves/industrial-valves/butterfly-valves/anti-condensation-butterfly-valve/products/items";
import { ITEMS as BF1 } from "@/src/app/valves/industrial-valves/butterfly-valves/awwa-c504-double-flanged-butterfly-valve/products/items";
import { ITEMS as BF2 } from "@/src/app/valves/industrial-valves/butterfly-valves/butt-welded-butterfly-valve/products/items";
import { ITEMS as BF3 } from "@/src/app/valves/industrial-valves/butterfly-valves/centric-butterfly-valve/products/items";
import { ITEMS as BF4 } from "@/src/app/valves/industrial-valves/butterfly-valves/damper-butterfly-valve/products/items";
import { ITEMS as BF5 } from "@/src/app/valves/industrial-valves/butterfly-valves/double-eccentric-butterfly-valve/products/items";
import { ITEMS as BF6 } from "@/src/app/valves/industrial-valves/butterfly-valves/ptfe-lined-butterfly-valve/products/items";
import { ITEMS as BF7 } from "@/src/app/valves/industrial-valves/butterfly-valves/ship-building-butterfly-valve/products/items";
import { ITEMS as BF8 } from "@/src/app/valves/industrial-valves/butterfly-valves/triple-offset-butterfly-valve/products/items";
// New product pages of 15 Dec 2026 that render on first visit
import { NEEDLE_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/needle";
import { DBB_FXF_MODELS, DBB_FXP_MODELS, DBB_PXP_MODELS, M2_MODELS, M3_MODELS, M5_MODELS } from "@/src/app/valves/instrumentation-valves/_kit/data/dbb";
import { getBallModels, getCheckModels, getReliefModels } from "@/src/app/valves/instrumentation-valves/_kit/data/api";
import { FAMILIES, loadFamily, type FamilyKey } from "@/src/app/fittings-tubing/_kit/data";
import { CFG as HP_ADAPTERS } from "@/src/app/high-pressure/pipe-fittings/adapters/config";
import { CFG as HP_ELBOWS } from "@/src/app/high-pressure/pipe-fittings/elbows/config";
import { CFG as HP_END } from "@/src/app/high-pressure/pipe-fittings/end-connections/config";
import { CFG as HP_COUPLING } from "@/src/app/high-pressure/pipe-fittings/hex-coupling/config";
import { CFG as HP_HEX_NIPPLES } from "@/src/app/high-pressure/pipe-fittings/hex-nipples/config";
import { CFG as HP_TEES } from "@/src/app/high-pressure/pipe-fittings/tees-cross/config";
import { CFG as HP_SEALS } from "@/src/app/high-pressure/seals-glands/config";
import { HP_NIPPLE_DATA } from "@/src/app/high-pressure/cone-threaded-nipples/hooks/hpNippleData";
import { HP_MANIFOLD_DATA } from "@/src/app/high-pressure/manifolds/hooks/hpManifoldData";
import { H2_CFG, H2_ROWS } from "@/src/app/hydrogen-cryogenic/hydrogen/parts";
import { LPG_CFG, LPG_ROWS } from "@/src/app/hydrogen-cryogenic/lpg/parts";
import { IG_CFG, IG_ROWS } from "@/src/app/hydrogen-cryogenic/industrial-gas/parts";
import { TUBE_CFG, TUBE_ROWS } from "@/src/app/hydrogen-cryogenic/tube/parts";
import { PNEUMATIC } from "@/src/app/pneumatic/parts";
import { S301E } from "@/src/app/valves/industrial-valves/butterfly-valves/_s301e/parts";
import { HP_NEEDLE_VALVE_DATA as HP_NEEDLE } from "@/src/app/high-pressure/valves/needle-valves/hooks/hpNeedleValveData";
import { ENDS, ENDS_BASE } from "@/src/app/fittings-tubing/sanitary-fittings/ferrules-end-caps/ends";
import { CLAMPS, CLAMP_BASE } from "@/src/app/fittings-tubing/sanitary-fittings/tri-clamp-clamps/clamps";
import { FIT_CFG, FIT_ROWS } from "@/src/app/hydrogen-cryogenic/fittings/parts";

export const dynamic = "force-static";

const SITE = "https://www.valvenok.com";
const ids = (base: string, rows: { id: string }[]) => rows.map((r) => `${base}/${encodeURIComponent(r.id)}`);

const parts = (base: string, rows: { partNumber: string }[]) => rows.map((r) => `${base}/${encodeURIComponent(r.partNumber)}`);
const hrefs = (rows: { href: string }[]) => rows.map((r) => r.href);
/** A data source that fails (e.g. the product API) leaves its URLs out instead of failing the sitemap */
const safe = async (f: () => Promise<string[]>): Promise<string[]> => { try { return await f(); } catch { return []; } };

/** Product pages added in the 15 Dec 2026 redesign; all render on first visit (none built ahead) */
async function newProductPaths(): Promise<string[]> {
  const fittings = await Promise.all((Object.keys(FAMILIES) as FamilyKey[]).map((k) =>
    safe(async () => (await loadFamily(k)).map((m) => `${FAMILIES[k].productBase}/${m.id}`))));
  const api = await Promise.all([getBallModels, getCheckModels, getReliefModels].map((f) => safe(async () => hrefs(await f()))));
  // 16 Dec 2026: families that only had a table before
  const tables = await Promise.all([...PNEUMATIC, ...S301E].map((c) => safe(async () => ids(c.base, await c.load()))));
  return [
    ...tables.flat(),
    // Instrumentation valves, DBB valves and manifolds (Panam)
    ...Object.values(NEEDLE_MODELS).flatMap(hrefs),
    ...[DBB_FXF_MODELS, DBB_FXP_MODELS, DBB_PXP_MODELS, M2_MODELS, M3_MODELS, M5_MODELS].flatMap(hrefs),
    ...api.flat(),
    // Tube, pipe, JIC and weld fittings, swivel gauge adaptors, pneumatic fittings and tubing, quick couplings
    ...fittings.flat(),
    // Butterfly valve series models
    ...[BF0, BF1, BF2, BF3, BF4, BF5, BF6, BF7, BF8].flat().map((i) => i.href),
    // High pressure pipe fittings, seals & glands, nipples and manifolds
    ...[HP_ADAPTERS, HP_ELBOWS, HP_END, HP_COUPLING, HP_HEX_NIPPLES, HP_TEES, HP_SEALS].flatMap((c) => parts(c.base, c.data)),
    ...parts("/high-pressure/cone-threaded-nipples", HP_NIPPLE_DATA),
    ...parts("/high-pressure/manifolds", HP_MANIFOLD_DATA),
    // Hydrogen, LPG and industrial gas valves (Youngdo); Hiflux tube and fitting lines
    ...[[H2_CFG, H2_ROWS], [LPG_CFG, LPG_ROWS], [IG_CFG, IG_ROWS]].flatMap(([c, rows]) => ids((c as { base: string }).base, rows as { id: string }[])),
    ...ids(TUBE_CFG.base, TUBE_ROWS),
    ...ids(FIT_CFG.base, FIT_ROWS),
  ].filter((h): h is string => !!h && h.startsWith("/"));
}

function productPaths(): string[] {
  const models = [A0, A1, A2, A3, A4, A5, A6, A7, A8, A9, A10, A11, A12, A13, A14, A15, A16, A17, A18, A19, A20, A21, A22].flat().map((i) => i.href).filter((h): h is string => !!h && h.startsWith("/"));
  const all = [
    ...models,
    ...ids("/high-pressure/valves/needle-valves/products", HP_NEEDLE),
    ...ids(`${ENDS_BASE}/products`, ENDS),
    ...ids(`${CLAMP_BASE}/products`, CLAMPS),
    ...ids("/high-pressure/valves/ball-valves/products", BALL),
    ...ids("/high-pressure/valves/check-valves/products", CHECK),
    ...ids("/high-pressure/valves/aov/products", AOV),
    ...ids("/high-pressure/valves/dbb-valves/products", DBB),
    ...ids("/high-pressure/fittings/products", HP_FITTINGS_DATA),
    ...ids("/high-pressure/tubing/products", TUBING_DATA),
  ];
  return all;
}

export async function GET() {
  // No lastmod: the request time on every URL tells Google nothing (SEO audit, 14 Dec 2026).
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    Array.from(new Set([...productPaths(), ...(await newProductPaths())])).map((p) => `<url><loc>${SITE}${p}</loc><changefreq>weekly</changefreq><priority>0.6</priority></url>`).join("\n") +
    `\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
