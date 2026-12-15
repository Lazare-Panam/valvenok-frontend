// Pressure display helpers for the Youngdo gas valve tables (LPG and industrial gas).
// UK buyers think in bar, so every pressure leads with bar and keeps the
// catalogue figure (MPa or psi) in brackets exactly as printed.

const PSI_TO_BAR = 0.0689476;

function fmt(n: number): string {
  // 1 decimal below 100 bar, whole numbers above; thousands separators.
  const v = n < 100 ? Math.round(n * 10) / 10 : Math.round(n);
  return v.toLocaleString("en-GB", { maximumFractionDigits: 1 });
}

const num = (s: string) => parseFloat(s.replace(/,/g, ""));

/**
 * "14.7 MPa" → "147 bar (14.7 MPa)"; "1800 – 2400 psi" → "124 – 165 bar (1800 – 2400 psi)";
 * "12.4 MPa (1800 psi)" → "124 bar (12.4 MPa / 1800 psi)". Anything else is returned unchanged.
 */
export function withBar(raw: string): string {
  const s = raw.trim();
  const dual = s.match(/^([\d.,]+)(?:\s*[–-]\s*([\d.,]+))?\s*MPa\s*\(([^)]*psi)\)$/);
  if (dual) {
    const [, a, b] = dual;
    const bar = b ? `${fmt(num(a) * 10)} – ${fmt(num(b) * 10)}` : fmt(num(a) * 10);
    return `${bar} bar (${s.replace(/\s*\(/, " / ").replace(/\)$/, "")})`;
  }
  const m = s.match(/^([\d.,]+)(?:\s*[–-]\s*([\d.,]+))?\s*(MPa|psi)$/);
  if (!m) return raw;
  const [, a, b, unit] = m;
  const k = unit === "MPa" ? 10 : PSI_TO_BAR;
  const bar = b ? `${fmt(num(a) * k)} – ${fmt(num(b) * k)}` : fmt(num(a) * k);
  return `${bar} bar (${s})`;
}
