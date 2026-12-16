// SIRCA S301E butterfly valves (wafer gearbox, lugged gearbox, wafer lever): one product page per article number.
import { partSlug } from "@/src/app/_parts/slug";
import type { Part, PartCfg } from "@/src/app/_parts/partRoute";
import { S301E_DATA } from "../s301e-wafer-butterfly-valve/products/hooks/s301eData";
import { S301E_LUGGED_DATA } from "../s301e-lugged-butterfly-valve/products/hooks/s301eLuggedData";
import { S301E_WAFER_LEVER_DATA } from "../s301e-wafer-lever-butterfly-valve/products/hooks/s301eWaferLeverData";

type Row = { articleNo: string; size: string; sizeDN: string; liner: string; gearRatio?: string; faceToFace: string; weightKg: string; imageUrl: string; description: string };
const BF = "/valves/industrial-valves/butterfly-valves";

function range(slug: string, pattern: "Wafer" | "Lugged", op: "Gearbox" | "Lever", data: Row[]): PartCfg {
  return {
    base: `${BF}/${slug}/products`, category: "Butterfly Valves", categoryId: "butterfly-valves", listLabel: `All S301E ${pattern.toLowerCase()} ${op.toLowerCase()} valves`,
    guide: { k: "About the series", t: `S301E ${pattern.toLowerCase()} butterfly valve, ${op.toLowerCase()} operated`, d: "Construction, materials and where the series is used.", cta: "Series overview", href: `${BF}/${slug}` },
    load: () => data.map((r): Part => ({
      id: partSlug(r.articleNo), code: r.articleNo, name: `S301E ${r.sizeDN} ${pattern} Butterfly Valve, ${r.liner}, ${op}`, titles: [`S301E ${r.sizeDN} ${pattern} Butterfly Valve, ${r.articleNo}`], brand: "SIRCA", group: `S301E ${pattern.toLowerCase()} ${op.toLowerCase()}`, image: r.imageUrl,
      intro: `SIRCA S301E ${pattern.toLowerCase()} butterfly valve, article ${r.articleNo}, in ${r.size} (${r.sizeDN}) with ${/^[AEIOU]/.test(r.liner) ? "an" : "a"} ${r.liner} liner and ${op.toLowerCase()} operation. Resilient seated, with a 316 stainless steel disc and ductile iron body.`,
      facts: [["Size", `${r.size} (${r.sizeDN})`], ["Liner", r.liner], ["Operation", op], ["Weight", `${r.weightKg} kg`]],
      specs: [["Article number", r.articleNo], ["Series", "SIRCA S301E"], ["Supplied by", "ISIS Fluid Control"], ["Body pattern", pattern], ["Size", `${r.size} (${r.sizeDN})`], ["Liner", r.liner], ["Disc", "316 stainless steel"], ["Body", "Ductile iron"],
        ["Flange ratings", "PN6 · PN10 · PN16 · ANSI 150"], ["Operation", op], ...(r.gearRatio ? [["Gear ratio", r.gearRatio] as [string, string]] : []), ["Face to face", r.faceToFace], ["Weight", `${r.weightKg} kg`], ["Features", r.description]],
      sub: `${r.sizeDN} · ${r.liner} · ${op}`,
    })),
  };
}
export const S301E_WAFER = range("s301e-wafer-butterfly-valve", "Wafer", "Gearbox", S301E_DATA);
export const S301E_LUGGED = range("s301e-lugged-butterfly-valve", "Lugged", "Gearbox", S301E_LUGGED_DATA);
export const S301E_LEVER = range("s301e-wafer-lever-butterfly-valve", "Wafer", "Lever", S301E_WAFER_LEVER_DATA);
export const S301E = [S301E_WAFER, S301E_LUGGED, S301E_LEVER];
