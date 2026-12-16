// SPAC pneumatic cylinders, valves and air guns: one product page per part number.
// Cylinders and air guns are sold online (same price and cart line as the tables); valves are quote only.
import { cache } from "react";
import { getAirGuns, getESCCylinders } from "@/src/api/pneumaticApi";
import { partSlug } from "@/src/app/_parts/slug";
import type { Part, PartCfg } from "@/src/app/_parts/partRoute";
import { SDNC_CYLINDERS } from "./cylinders/sdnc/hooks/sdncData";
import { ESNC_CYLINDERS } from "./cylinders/esnc/hooks/esncData";
import { SDNU_CYLINDERS } from "./cylinders/sdnu/hooks/sdnuData";
import { FG_VALVE_DATA } from "./valves/fg/hooks/fgValveData";
import { TG_VALVES } from "./valves/tg/hooks/tgData";
import { FOOT_PEDAL_IMAGE, FOOT_PEDAL_VALVES } from "./valves/foot-pedal/data";

const SPAC = "https://pblol2.blob.core.windows.net/spac-images/products";
const CYL = "/pneumatic/cylinders", VAL = "/pneumatic/valves";
const CYL_GUIDE = { k: "Choosing a cylinder?", t: "Pneumatic cylinders overview", d: "The SPAC cylinder series side by side.", cta: "Cylinders overview", href: CYL };
const VAL_GUIDE = { k: "Choosing a valve?", t: "Pneumatic valves overview", d: "FG, TG and foot pedal valves side by side.", cta: "Valves overview", href: VAL };

type Cyl = { partNumber: string; series: string; boreSize: number; stroke: number; magnetic: boolean; price: number; cushion?: boolean; throughRod?: boolean };
function cylinder(r: Cyl, o: { type: string; standard?: string; image: string }): Part {
  const size = `${r.boreSize} × ${r.stroke} mm`;
  const mag = r.magnetic ? "Magnetic" : "Non-magnetic";
  const extra = [r.cushion ? "adjustable cushioning" : "", r.throughRod ? "a through rod" : ""].filter(Boolean).join(" and ");
  return {
    id: partSlug(r.partNumber), code: r.partNumber, name: `${o.standard ? `${o.standard} ` : ""}Pneumatic Cylinder, ${size}`, titles: [`SPAC ${r.partNumber} Pneumatic Cylinder, ${size}`, `${r.partNumber} Pneumatic Cylinder, ${size}`], brand: "SPAC", group: `${r.series} series`, image: o.image,
    intro: `${r.partNumber} is a double-acting ${o.type} from the SPAC ${r.series} series with ${[8, 80].includes(r.boreSize) ? "an" : "a"} ${r.boreSize} mm bore and ${r.stroke} mm stroke. It has a ${mag.toLowerCase()} piston${extra ? ` and ${extra}` : ""}.`,
    facts: [["Bore", `${r.boreSize} mm`], ["Stroke", `${r.stroke} mm`], ["Piston", mag], o.standard ? ["Standard", o.standard] : ["Action", "Double acting"]],
    specs: [
      ["Part number", r.partNumber], ["Brand", "SPAC"], ["Series", r.series], ["Type", o.type], ["Action", "Double acting"], ...(o.standard ? [["Standard", o.standard] as [string, string]] : []),
      ["Bore size", `${r.boreSize} mm`], ["Stroke", `${r.stroke} mm`], ["Piston", mag],
      ...(r.cushion !== undefined ? [["Adjustable cushioning", r.cushion ? "Yes" : "No"] as [string, string]] : []),
      ...(r.throughRod !== undefined ? [["Rod", r.throughRod ? "Through rod" : "Standard"] as [string, string]] : []),
    ],
    sub: `${size} · ${mag}`,
    cart: {
      id: r.partNumber, name: `${r.series} Cylinder — ${r.partNumber}`, partNumber: r.partNumber, price: Number(r.price), quantity: 1, cloudinaryId: o.image,
      description: `Series: ${r.series}, Bore: ${r.boreSize}mm, Stroke: ${r.stroke}mm, ${r.magnetic ? "Magnetic" : "Non-Magnetic"}`,
    },
  };
}
const cylCfg = (s: string, load: PartCfg["load"]): PartCfg => ({ base: `${CYL}/${s.toLowerCase()}`, category: "Pneumatic Cylinders", categoryId: "pneumatic-cylinders", listLabel: `All ${s} cylinders`, guide: CYL_GUIDE, load });

export const SDNC = cylCfg("SDNC", () => SDNC_CYLINDERS.map((r) => cylinder(r, { type: "profile cylinder", standard: "ISO 15552", image: `${SPAC}/cylinder/SDNC/SDNC_no_bg.png` })));
export const ESNC = cylCfg("ESNC", () => ESNC_CYLINDERS.map((r) => cylinder(r, { type: "tie rod profile cylinder", standard: "ISO 15552", image: `${SPAC}/cylinder/DSNC_7050.png` })));
export const SDNU = cylCfg("SDNU", () => SDNU_CYLINDERS.map((r) => cylinder(r, { type: "stainless steel round body cylinder", standard: "ISO 6432", image: `${SPAC}/cylinder/DSC_7890_SDNU_rb.png` })));
export const ESC = cylCfg("ESC", cache(async () => (await getESCCylinders({})).map((r) => cylinder(r, { type: "tie rod profile cylinder", image: `${SPAC}/cylinder/DSNC_7050.png` }))));

const sentence = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

export const AIR_GUN: PartCfg = {
  base: "/pneumatic/air-gun", category: "Pneumatic Air Guns", categoryId: "air-guns", listLabel: "All air blow guns",
  guide: { k: "More pneumatics", t: "Pneumatics overview", d: "Cylinders, valves and air guns.", cta: "Pneumatics overview", href: "/pneumatic" },
  load: cache(async () => (await getAirGuns()).map((r): Part => {
    const image = r.imageUrl ?? `${SPAC}/air-gun/air-gun.png`;
    const type = sentence(r.description);
    return {
      id: partSlug(r.partNumber), code: r.partNumber, name: type.replace(/\b[a-z]/g, (c) => c.toUpperCase()), titles: [`SPAC ${r.partNumber} Air Blow Gun`], brand: "SPAC", group: "Air blow gun", image,
      intro: `${r.partNumber} is a SPAC ${type.toLowerCase()}, for industrial cleaning and drying with compressed air.`,
      facts: [["Type", type], ["Brand", "SPAC"]], specs: [["Part number", r.partNumber], ["Brand", "SPAC"], ["Type", type]], sub: type,
      cart: { id: r.partNumber, name: `Air Gun — ${r.partNumber}`, description: r.description, partNumber: r.partNumber, price: Number(r.price), quantity: 1, cloudinaryId: image },
    };
  })),
};

const valCfg = (slug: string, label: string, load: PartCfg["load"]): PartCfg => ({ base: `${VAL}/${slug}`, category: "Pneumatic Valves", categoryId: "pneumatic-valves", listLabel: label, guide: VAL_GUIDE, load });
const BSP: Record<string, string> = { "06": '1/8"', "08": '1/4"', "10": '3/8"', "15": '1/2"', "20": '3/4"', "25": '1"' };

export const FG = valCfg("fg", "All FG series valves", () => FG_VALVE_DATA.map((r): Part => {
  const way = r.valveType === "35" ? "5/3 way" : "5/2 way", port = `BSP ${BSP[r.portSize] ?? r.portSize}`, centre = r.workingMode === "CL";
  return {
    id: partSlug(r.partNumber), code: r.partNumber, name: `${way} Solenoid Valve, ${port}`, brand: "SPAC", group: "FG series", image: `${SPAC}/pneumatic-valves/pneumatic-valves2.png`,
    intro: `${r.partNumber} is a ${way} ${r.control.toLowerCase()} solenoid pneumatic valve from the FG series with ${port} ports${centre ? " and a closed centre position" : ""}. Confirm the coil voltage with your quote.`,
    facts: [["Function", way], ["Control", `${r.control} solenoid`], ["Ports", port], ["Series", "FG"]],
    specs: [["Part number", r.partNumber], ["Series", "FG"], ["Function", way], ["Control", `${r.control} solenoid`], ["Port size", port], ...(centre ? [["Centre position", "Closed (CL)"] as [string, string]] : []), ["Coil voltage", r.coilVoltage ?? "Confirmed with your quote"]],
    sub: `${way} · ${port}`,
  };
}));

export const TG = valCfg("tg", "All TG series valves", () => TG_VALVES.map((r): Part => ({
  id: partSlug(r.partNumber), code: r.partNumber, name: `${r.wayType} Way Solenoid Valve, ${r.thread}`, brand: "SPAC", group: "TG series", image: `${SPAC}/pneumatic-valves/pneumatic-valves.png`,
  intro: `${r.partNumber} is a ${r.wayType} way pneumatic valve from the TG series, ${r.config.toLowerCase()} version, with ${r.thread} ports. Confirm the coil voltage and working pressure with your quote.`,
  facts: [["Function", `${r.wayType} way`], ["Version", r.config], ["Ports", r.thread], ["Series", "TG"]],
  specs: [["Part number", r.partNumber], ["Series", "TG"], ["Function", `${r.wayType} way`], ["Version", r.config], ["Port size", r.thread]],
  sub: `${r.wayType} way · ${r.thread}`,
})));

export const FOOT_PEDAL = valCfg("foot-pedal", "All foot pedal valves", () => FOOT_PEDAL_VALVES.map((r): Part => ({
  id: partSlug(r.partNumber), code: r.partNumber, name: `${r.wayType} Foot Pedal Valve, ${r.thread}${r.feature === "Standard" ? "" : `, ${r.feature}`}`, titles: [`${r.partNumber} ${r.wayType} Foot Pedal Valve, ${r.feature}`, `${r.partNumber} Foot Pedal Valve, ${r.feature}`], brand: "SPAC", group: "Foot pedal valve", image: FOOT_PEDAL_IMAGE,
  intro: `${r.partNumber} is a ${r.wayType.toLowerCase()} pneumatic foot pedal valve with ${r.thread} ports${r.feature === "Standard" ? "" : `, ${r.feature.toLowerCase()} version`}. It is pressed by foot, leaving both hands free.`,
  facts: [["Function", r.wayType], ["Ports", r.thread], ["Version", r.feature], ["Operation", "Foot pedal"]],
  specs: [["Part number", r.partNumber], ["Function", r.wayType], ["Port size", r.thread], ["Version", r.feature], ["Operation", "Foot pedal"]],
  sub: `${r.wayType} · ${r.feature}`,
})));

export const PNEUMATIC = [SDNC, ESNC, SDNU, ESC, AIR_GUN, FG, TG, FOOT_PEDAL];
