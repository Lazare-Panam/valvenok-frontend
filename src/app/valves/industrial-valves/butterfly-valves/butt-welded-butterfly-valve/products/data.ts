// butt-welded butterfly valve models, moved verbatim from the old products page (15 Dec 2026)
// so the model list and the per-model product pages share one source.
export const IMAGE = 'https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/butterfly-weld.jpg';

export interface CryoValveDTO {
  id: string;
  model: string;
  type: string;
  connectionType: string;
  seatType: string;
  sizeRange: string;
  tempRange: string;
  certifications: string[];
  features: string[];
}

export const DATA: CryoValveDTO[] = [
  {
    id: 'vf-923al',
    model: 'VF-923AL',
    type: 'Double Eccentric',
    connectionType: 'Lugged',
    seatType: 'Soft Seat (PCTFE) · Metal Seat (SS316 / Inconel 625)',
    sizeRange: 'DN50–DN600 (2"–24")',
    tempRange: '-196°C to +160°C',
    certifications: ['API 609', 'API 607', 'BS 6364', 'SIL2/3', 'TUV PED(H)', 'ATEX', 'LR', 'ABS', 'CR'],
    features: [
      'Double eccentric design — lugged (多耳式) end connection, suitable for dead-end service.',
      'PCTFE soft seat and SS316 / Inconel 625 metal seat options — bi-directional bubble tight shutoff.',
      'Patented floating retainer ring — 100% body-to-retainer sealing, no seat deformation in closed position.',
      'XM-19 splined shaft — no taper pin drilling, thermal cycling resistance from -196°C to +160°C.',
      'Extension bonnet keeps gland packing away from cryogenic zone — prevents icing and gland freeze-up.',
    ],
  },
  {
    id: 'vf-925al',
    model: 'VF-925AL',
    type: 'Double Eccentric',
    connectionType: 'Butt Welding',
    seatType: 'Soft Seat (PCTFE) · Metal Seat (SS316 / Inconel 625)',
    sizeRange: 'DN150–DN900 (6"–36")',
    tempRange: '-196°C to +160°C',
    certifications: ['API 609', 'API 607', 'BS 6364', 'SIL2/3', 'TUV PED(H)', 'ATEX', 'LR', 'ABS'],
    features: [
      'Double eccentric design — butt welding end connection per ASME B16.25, eliminates flanged joint leakage risk.',
      'PCTFE soft seat and SS316 / Inconel 625 metal seat options — bi-directional bubble tight shutoff.',
      'Patented floating retainer ring — 100% body-to-retainer sealing, no seat deformation in closed position.',
      'XM-19 splined shaft — no taper pin drilling, thermal cycling resistance from -196°C to +160°C.',
      'Extension bonnet keeps gland packing away from cryogenic zone — prevents icing and gland freeze-up.',
    ],
  },
  {
    id: 'vf-926al',
    model: 'VF-926AL',
    type: 'Double Eccentric',
    connectionType: 'Flanged Short Pattern',
    seatType: 'Soft Seat (PCTFE) · Metal Seat (SS316 / Inconel 625)',
    sizeRange: 'DN80–DN600 (3"–24")',
    tempRange: '-196°C to +160°C',
    certifications: ['API 609', 'API 607', 'BS 6364', 'SIL2/3', 'TUV PED(H)', 'ATEX', 'LR', 'ABS', 'CR'],
    features: [
      'Double eccentric design — flanged short pattern end connection per ASME B16.5 / EN 1092.',
      'PCTFE soft seat and SS316 / Inconel 625 metal seat options — bi-directional bubble tight shutoff.',
      'Patented floating retainer ring — 100% body-to-retainer sealing, no seat deformation in closed position.',
      'XM-19 splined shaft — no taper pin drilling, thermal cycling resistance from -196°C to +160°C.',
      'Extension bonnet keeps gland packing away from cryogenic zone — prevents icing and gland freeze-up.',
    ],
  },
  {
    id: 'vf-875l',
    model: 'VF-875L',
    type: 'Triple Offset',
    connectionType: 'Butt Welding',
    seatType: 'Metal Seat — Weld Overlay Hard Face',
    sizeRange: 'DN100–DN600 (4"–24")',
    tempRange: '-196°C to +760°C',
    certifications: ['API 609', 'API 607', 'BS 6364', 'SIL2/3', 'TUV PED(H)', 'ATEX', 'TSG'],
    features: [
      'Triple offset design — butt welding end connection per ASME B16.25, no flanged joint leak path.',
      'Weld overlay hard face metal seat — ANSI FCI 70-2 Class V leakage, -196°C to +760°C service.',
      'Graphite soft seal on body reduces seat wear and risk of internal leakage at extreme temperatures.',
      'XM-19 splined shaft and pin-less disc — easy maintenance, no special tooling required.',
      'Dual shaft stop and bottom cover blow-out protection — stainless steel, full cryogenic integrity.',
    ],
  },
  {
    id: 'vf-876l',
    model: 'VF-876L',
    type: 'Triple Offset',
    connectionType: 'Short Flanged',
    seatType: 'Metal Seat — Weld Overlay Hard Face',
    sizeRange: 'DN100–DN600 (4"–24")',
    tempRange: '-196°C to +760°C',
    certifications: ['API 609', 'API 607', 'BS 6364', 'SIL2/3', 'TUV PED(H)', 'ATEX', 'TSG'],
    features: [
      'Triple offset design — short flanged end connection per ASME B16.5 / EN 1092.',
      'Weld overlay hard face metal seat — ANSI FCI 70-2 Class V leakage, -196°C to +760°C service.',
      'Graphite soft seal on body reduces seat wear and risk of internal leakage at extreme temperatures.',
      'XM-19 splined shaft and pin-less disc — easy maintenance, no special tooling required.',
      'Dual shaft stop and bottom cover blow-out protection — stainless steel, full cryogenic integrity.',
    ],
  },
];
