// Helpers for single-part pages in the hydrogen & high pressure group (HP fittings,
// pipe fittings, nipples, seals, manifolds, tubing, hydrogen-cryogenic parts).
// Plain functions, no React: used by server layouts (metadata, JSON-LD) and pages.
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

// Standard pressure classes, rounded as on the rest of the site (1 psi = 0.0689476 bar)
const BAR: Record<number, number> = {
  10000: 690, 15000: 1034, 20000: 1379, 30000: 2068, 40000: 2758, 60000: 4137, 100000: 6895, 150000: 10342,
};
export const psiToBar = (psi: number) => BAR[psi] ?? Math.round(psi * 0.0689476);
const n = (v: number) => v.toLocaleString("en-GB");
/** "690 bar (10,000 psi)" */
export const barPsi = (psi: number) => `${n(psiToBar(psi))} bar (${n(psi)} psi)`;
/** "690 bar" */
export const barOnly = (psi: number) => `${n(psiToBar(psi))} bar`;
/** MPa figure as printed in a catalogue -> "700 bar (70 MPa)" */
export const mpaToBar = (mpa: number) => `${n(Math.round(mpa * 10))} bar`;

// Connection codes used in the Panam HP data (MF, HM, N …) written out in full
const LONG: Record<string, string> = {
  "NPT Male": "NPT male", "NPT Female": "NPT female",
  MF: "MP cone & thread female", MM: "MP cone & thread male", HF: "HP cone & thread female", HM: "HP cone & thread male", N: "NPT",
  "Medium Pressure Female": "MP cone & thread female", "Medium Pressure Male": "MP cone & thread male", "Medium Pressure Tube": "MP tube",
  "High Pressure Female": "HP cone & thread female", "High Pressure Male": "HP cone & thread male", "High Pressure Tube": "HP tube",
  "Medium Pressure": "MP cone & thread", "High Pressure": "HP cone & thread",
  "ISO Parallel": "ISO parallel (BSPP)", "ISO Parallel Swivel": "ISO parallel (BSPP) swivel",
};
export const threadLong = (t: string) => LONG[t] ?? t;

/** Short connection name for titles: "HP", "MP", "NPT", "BSPP", "JIC", "cone & thread" */
export function threadShort(t: string): string {
  if (/^(H[MF]|High Pressure)/.test(t)) return "HP";
  if (/^(M[MF]|Medium Pressure)/.test(t)) return "MP";
  if (/^(N|NPT)\b/.test(t)) return "NPT";
  if (/^ISO Parallel/i.test(t)) return "BSPP";
  if (/JIC/.test(t)) return "JIC";
  return t;
}

/** "9/16\" HP × 1\" NPT", or one end only when both ends match or there is no second end */
export function endsShort(p1Size: string, p1Thread: string, p2Size?: string, p2Thread?: string): string {
  const a = `${p1Size} ${threadShort(p1Thread)}`;
  if (!p2Size || !p2Thread) return a;
  const b = `${p2Size} ${threadShort(p2Thread)}`;
  return a === b ? a : `${a} × ${b}`;
}

const SUFFIX = " | Valvenok";
/** First candidate whose full title fits 60 characters (else the last, shortest one) */
export const fitTitle = (candidates: string[]) =>
  candidates.find((t) => (t + SUFFIX).length <= 60) ?? candidates[candidates.length - 1];

/** Metadata for a single-part page: descriptive title (fitted to 60 chars), description ≤ 160, product photo as og:image */
export function partMetadata({ path, titles, description, image }: { path: string; titles: string[]; description: string; image: string }): Metadata {
  // Over 160: drop the closing sentence first, then cut at a word as a last resort
  const noTail = description.replace(/\s+[^.]+\.$/, "");
  const d = description.length <= 160 ? description : noTail.length <= 160 ? noTail : noTail.slice(0, 157).replace(/[ ,.;:]+\S*$/, "") + "…";
  const m = pageMetadata({ title: fitTitle(titles), description: d, path, image });
  return { ...m, twitter: { card: "summary_large_image", title: m.openGraph?.title as string, description: d, images: [image] } };
}

/** pageMetadata plus twitter:image = og:image (the root layout's twitter image is the logo) */
export function metaWithImage(input: { title: string; description: string; path: string; image: string }): Metadata {
  return { ...pageMetadata(input), twitter: { card: "summary_large_image", images: [input.image] } };
}
