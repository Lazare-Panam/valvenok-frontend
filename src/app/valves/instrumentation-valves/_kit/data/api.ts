// Panam ball, check (PCV) and relief valves from the Valvenok product API (the same
// endpoints the old tables used), turned into product pages. Server only.
// Ratings not in the API are Panam's published series figures: 2-way ball valves
// 10,000 psig, 3-way 6,000 psig, PCV check valves in stainless steel 6,000 psig.

import { cache } from "react";
import { getBallValves } from "@/src/api/ballValveApi";
import { getPCVs } from "@/src/api/checkValveApi";
import { getReliefValves } from "@/src/api/reliefValveApi";
import type { Model } from "../types";
import { barPsi, barPsiRange, psiOf, ON_REQUEST } from "../units";

const IV = "/valves/instrumentation-valves";
const thread = (t: string) => (t === "ISO Tapered" ? "ISO tapered (BSPT)" : t === "ISO Parallel" ? "ISO parallel (BSPP)" : t);
const safe = async <T,>(f: () => Promise<T[]>): Promise<T[]> => { try { return await f(); } catch { return []; } };

/* ── Ball valves ─────────────────────────────────────────── */

export const BALL_SERIES: Record<string, { name: string; text: string; psi?: number }> = {
  "2W": { name: "2-way", text: "on/off isolation", psi: 10000 },
  "3W": { name: "3-way", text: "diverting and selecting between two lines", psi: 6000 },
  HB: { name: "High bore", text: "higher flow with a larger bore" },
};

export const getBallModels = cache(async (): Promise<Model[]> => {
  const rows = await safe(() => getBallValves({}));
  return rows.map((r) => {
    const s = BALL_SERIES[r.series] ?? { name: r.series, text: "" };
    const p = psiOf(r.pressureRating) ?? s.psi;
    const psi = p ? barPsi(p) : ON_REQUEST;
    const [a, b] = r.endConnectionType.split("/");
    const ends = b ? `${a} × ${b.toLowerCase()}` : r.endConnectionType;
    const th = r.threadType === "Tube Fitting" ? "Tube fitting" : thread(r.threadType);
    const href = `${IV}/ball-valves/${encodeURIComponent(r.partNumber)}`;
    const name = `Panam ${s.name.toLowerCase()} ball valve, ${r.connectionSize} ${th === "Tube fitting" ? "tube fitting" : `${th} ${ends.toLowerCase()}`}, ${r.configuration.toLowerCase()}`;
    return {
      id: r.partNumber, partNumber: r.partNumber, series: `${s.name} ball valve`, href, listHref: `${IV}/ball-valves/products`, listLabel: "All instrumentation ball valves", name,
      summary: `A ${s.name.toLowerCase()} floating ball valve for ${s.text || "instrument and process lines"}, in 316 stainless steel with a ${r.seatMaterial} seat${p ? `, rated to ${psi}` : "; working pressure confirmed on request"}. Quarter-turn operation with a ${r.handle.toLowerCase()} handle.`,
      image: r.imageUrl, badge: psi, category: "Instrumentation Ball Valves", noun: "ball valve",
      cols: [s.name, r.connectionSize, ends, th, r.configuration, psi],
      filters: { series: s.name, size: r.connectionSize, ends, thread: th, pattern: r.configuration, handle: r.handle, pressure: psi },
      facts: [["Pressure", psi], ["Size", r.connectionSize], ["Ends", ends], ["Pattern", r.configuration]],
      specs: [
        ["Part number", r.partNumber], ["Series", `${s.name} (${r.series})`], ["Connection size", r.connectionSize], ["End connections", ends], ["Thread", th],
        ["Pattern", r.configuration], ["Seat", r.seatMaterial], ["Handle", r.handle], ["Working pressure", psi], ["Body material", "316 stainless steel"], ["Options", r.options],
      ],
    };
  });
});

/* ── Check valves (PCV) ──────────────────────────────────── */

const port = (type?: string, size?: string) => (!type ? "" : type === "OD" ? `${size} tube OD` : `${size} ${type.replace(/^(Female|Male) NPT$/, (_, g: string) => `${g.toLowerCase()} NPT`)}`);

export const getCheckModels = cache(async (): Promise<Model[]> => {
  const rows = await safe(() => getPCVs({}));
  const seen = new Set<string>();
  return rows.filter((r) => (seen.has(r.partNumber) ? false : (seen.add(r.partNumber), true))).map((r) => {
    const inlet = port(r.inlet, r.inletTubeOD);
    const outlet = r.outlet ? port(r.outlet, r.outletTubeOD) : inlet;
    const psi = barPsi(6000);
    const ends = `${r.inlet === "OD" ? "Tube OD" : r.inlet} × ${(r.outlet ?? r.inlet) === "OD" ? "tube OD" : (r.outlet ?? r.inlet).toLowerCase()}`;
    return {
      id: r.partNumber, partNumber: r.partNumber, series: "PCV check valve", href: `${IV}/check-valves/${encodeURIComponent(r.partNumber)}`,
      listHref: `${IV}/check-valves/products`, listLabel: "All PCV check valves",
      name: `Panam PCV inline check valve, ${inlet} inlet × ${outlet} outlet`,
      summary: `An inline check valve that lets flow pass one way and closes against reverse flow, in 316 stainless steel, rated to ${psi}. Tell us the cracking pressure you need when you ask for a quote.`,
      image: r.imageUrl ?? "https://pblol2.blob.core.windows.net/panam-images/products/check-valves/c1.png", badge: psi, category: "Instrumentation Check Valves", noun: "check valve",
      cols: [r.inletTubeOD, inlet, outlet, psi],
      filters: { size: r.inletTubeOD, inlet: r.inlet === "OD" ? "Tube OD" : r.inlet, outlet: (r.outlet ?? r.inlet) === "OD" ? "Tube OD" : (r.outlet ?? r.inlet) },
      facts: [["Pressure", psi], ["Size", r.inletTubeOD], ["Inlet", inlet], ["Outlet", outlet]],
      specs: [
        ["Part number", r.partNumber], ["Series", "PCV"], ["Inlet", inlet], ["Outlet", outlet], ["Ends", ends], ["Working pressure", psi],
        ["Body material", "316 stainless steel"], ["Cracking pressure", "Specify when ordering"],
      ],
      note: "Panam lists cracking pressure options from 1/3 psi to 100 psi (0.02 to 6.9 bar). Confirm the option for your line on request.",
    };
  });
});

/* ── Relief valves ───────────────────────────────────────── */

export const SPRINGS: Record<string, { colour: string; lo: number; hi: number }> = {
  A: { colour: "White", lo: 50, hi: 350 }, B: { colour: "Blue", lo: 350, hi: 750 }, C: { colour: "Gold", lo: 750, hi: 1500 }, D: { colour: "Black", lo: 1500, hi: 2250 },
  E: { colour: "Green", lo: 2250, hi: 3000 }, F: { colour: "Yellow", lo: 3000, hi: 4000 }, G: { colour: "Brown", lo: 4000, hi: 5000 }, H: { colour: "Orange", lo: 5000, hi: 6000 },
  I: { colour: "Pink", lo: 5000, hi: 10000 }, J: { colour: "Red", lo: 7500, hi: 15000 },
};
const SIZE: Record<string, string> = { "04": '1/4"', "06": '3/8"', "08": '1/2"', "10": '5/8"', "12": '3/4"', "16": '1"', M06: "6mm", M08: "8mm", M10: "10mm", M12: "12mm", "20M": "M20x1.5" };
const RELIEF_ENDS: Record<string, string> = { FF: "Female × female", MF: "Male × female", MOD: "Male × tube OD", OD: "Tube OD × tube OD" };
export const RELIEF_SERIES: Record<string, string> = { RVL: "RVL low pressure", RVH: "RVH high pressure", "PRVH-10K": "PRVH-10K high pressure", "PRVH-15K": "PRVH-15K high pressure" };

export const getReliefModels = cache(async (): Promise<Model[]> => {
  const rows = await safe(() => getReliefValves({}));
  return rows.map((r) => {
    const sp = SPRINGS[r.spring];
    const set = sp ? barPsiRange(sp.lo, sp.hi) : ON_REQUEST;
    const size = SIZE[r.connectionSize] ?? r.connectionSize;
    const ends = RELIEF_ENDS[r.connectionType] ?? r.connectionType;
    const th = r.connectionType === "OD" ? "Tube fitting" : r.threadType;
    const s = RELIEF_SERIES[r.series] ?? r.series;
    return {
      id: r.partNumber, partNumber: r.partNumber, series: `${r.series} relief valve`, href: `${IV}/relief-valves/${encodeURIComponent(r.partNumber)}`,
      listHref: `${IV}/relief-valves/products`, listLabel: "All instrumentation relief valves",
      name: `Panam ${s} relief valve, ${size} ${th === "Tube fitting" ? "tube fitting" : `${th} ${ends.toLowerCase()}`}, spring ${r.spring}`,
      summary: `A spring-loaded relief valve in 316 stainless steel with ${r.sealMaterial} seals. Spring ${r.spring}${sp ? ` (${sp.colour.toLowerCase()}) covers set pressures of ${set}` : ""}; the valve is adjusted to your set point within that range.`,
      image: r.imageUrl ?? "https://pblol2.blob.core.windows.net/panam-images/products/reflief-valves/relief-cover.jpg", badge: set, category: "Instrumentation Relief Valves", noun: "relief valve",
      cols: [r.series, size, ends, th, `${r.spring}${sp ? ` · ${sp.colour}` : ""}`, set],
      filters: { series: r.series, size, ends, thread: th, spring: `${r.spring}${sp ? ` · ${sp.colour}` : ""}` },
      facts: [["Set range", set], ["Size", size], ["Ends", ends], ["Spring", `${r.spring}${sp ? ` (${sp.colour})` : ""}`]],
      specs: [
        ["Part number", r.partNumber], ["Series", s], ["Connection size", size], ["End connections", ends], ["Thread", th],
        ["Spring", `${r.spring}${sp ? ` (${sp.colour})` : ""}`], ["Set pressure range", set], ["Seals", r.sealMaterial], ["Body material", "316 stainless steel"],
      ],
      note: "Instrumentation relief valves protect instrument, sampling and hydraulic lines. Where a code calls for a certified safety valve (boilers, pressure vessels), use a code-certified safety valve instead.",
    };
  });
});
