// Pressure text: bar first, psi in brackets (1 psi = 0.0689476 bar).

const n = (v: number) => v.toLocaleString("en-GB");
const toBar = (psi: number) => {
  const b = psi * 0.0689476;
  return b < 100 ? (Math.round(b * 10) / 10).toLocaleString("en-GB") : n(Math.round(b));
};

/** 6000 → "414 bar (6,000 psi)" */
export const barPsi = (psi: number) => `${toBar(psi)} bar (${n(psi)} psi)`;

/** 50, 350 → "3.4–24.1 bar (50–350 psi)" */
export const barPsiRange = (lo: number, hi: number) => `${toBar(lo)}–${toBar(hi)} bar (${n(lo)}–${n(hi)} psi)`;

/** "6K" / "10K" / "6000 psi" → psi number */
export const psiOf = (s?: string | null) => {
  if (!s) return undefined;
  const k = s.match(/^(\d+(?:\.\d+)?)K$/i);
  if (k) return Number(k[1]) * 1000;
  const p = s.replace(/,/g, "").match(/(\d+)\s*psi/i);
  return p ? Number(p[1]) : undefined;
};

export const ON_REQUEST = "Confirm on request";
