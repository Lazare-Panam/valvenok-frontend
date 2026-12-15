// damper butterfly valve models, moved verbatim from the old products page (15 Dec 2026)
// so the model list and the per-model product pages share one source.
export const IMAGE = 'https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/damper-valve.jpg';

export interface VF3DTO {
  id: string;
  model: string;
  valveType: string;
  connectionType: string;
  seatType: string;
  leakage: string;
  sizeRange: string;
  tempRange: string;
  features: string[];
}

export const DATA: VF3DTO[] = [
  // ── CENTRIC METAL SEAT 3% ─────────────────────────────────────────────
//   {
//     id: 'vf-350',
//     model: 'VF-350',
//     valveType: 'Centric',
//     connectionType: 'Wafer',
//     seatType: 'Stepping Metal Seat',
//     leakage: '3% Max',
//     sizeRange: '2"–24"',
//     tempRange: '-46°C to +1093°C',
//     features: [
//       'Centric design — wafer end connection, face to face per ISO 5752.',
//       'Stepping metal seat — max 3% leakage, any temperature range, clean service.',
//       'Thin profile disc for maximum Cv in open position.',
//       'Self-lubricating fully adjustable shaft packing.',
//     ],
//   },
//   {
//     id: 'vf-356',
//     model: 'VF-356',
//     valveType: 'Centric',
//     connectionType: 'Short Body Flange',
//     seatType: 'Stepping Metal Seat',
//     leakage: '3% Max',
//     sizeRange: '14"–96"',
//     tempRange: '-46°C to +1093°C',
//     features: [
//       'Centric design — short body flange end connection, custom flange drilling available.',
//       'Stepping metal seat — max 3% leakage, any temperature range, clean service.',
//       'Large bore up to 96\" for industrial duct and chimney damper applications.',
//       'Self-lubricating fully adjustable shaft packing.',
//     ],
//   },
//   {
//     id: 'vf-357',
//     model: 'VF-357',
//     valveType: 'Centric',
//     connectionType: 'Long Body Flange',
//     seatType: 'Stepping Metal Seat',
//     leakage: '3% Max',
//     sizeRange: '14"–96"',
//     tempRange: '-46°C to +1093°C',
//     features: [
//       'Centric design — long body flange end connection, custom flange drilling available.',
//       'Stepping metal seat — max 3% leakage, any temperature range, clean service.',
//       'Large bore up to 96\" for industrial duct and chimney damper applications.',
//       'Self-lubricating fully adjustable shaft packing.',
//     ],
//   },
//   // ── CENTRIC METAL SEAT 1% ─────────────────────────────────────────────
//   {
//     id: 'vf-360',
//     model: 'VF-360',
//     valveType: 'Centric',
//     connectionType: 'Wafer',
//     seatType: 'Angle Metal Seat',
//     leakage: '1% Max',
//     sizeRange: '2"–24"',
//     tempRange: '-46°C to +1093°C',
//     features: [
//       'Centric design — wafer end connection, face to face per ISO 5752.',
//       'Angle metal seat — max 1% leakage, clean service to 1093°C.',
//       'Thin profile disc for maximum Cv in open position.',
//       'Self-lubricating fully adjustable shaft packing.',
//     ],
//   },
//   {
//     id: 'vf-366',
//     model: 'VF-366',
//     valveType: 'Centric',
//     connectionType: 'Short Body Flange',
//     seatType: 'Angle Metal Seat',
//     leakage: '1% Max',
//     sizeRange: '14"–96"',
//     tempRange: '-46°C to +1093°C',
//     features: [
//       'Centric design — short body flange, custom flange drilling available.',
//       'Angle metal seat — max 1% leakage, clean service to 1093°C.',
//       'Large bore up to 96\" for industrial duct and chimney damper applications.',
//       'Self-lubricating fully adjustable shaft packing.',
//     ],
//   },
//   {
//     id: 'vf-367',
//     model: 'VF-367',
//     valveType: 'Centric',
//     connectionType: 'Long Body Flange',
//     seatType: 'Angle Metal Seat',
//     leakage: '1% Max',
//     sizeRange: '14"–96"',
//     tempRange: '-46°C to +1093°C',
//     features: [
//       'Centric design — long body flange, custom flange drilling available.',
//       'Angle metal seat — max 1% leakage, clean service to 1093°C.',
//       'Large bore up to 96\" for industrial duct and chimney damper applications.',
//       'Self-lubricating fully adjustable shaft packing.',
//     ],
//   },
//   // ── DOUBLE ECCENTRIC RUBBER ───────────────────────────────────────────
//   {
//     id: 'vf-376',
//     model: 'VF-376',
//     valveType: 'Double Eccentric',
//     connectionType: 'Short Body Flange',
//     seatType: 'Rubber Seat',
//     leakage: 'Bubble Tight',
//     sizeRange: '14"–96"',
//     tempRange: '-20°C to +120°C',
//     features: [
//       'Double eccentric design — short body flange, custom flange drilling available.',
//       'Rubber seat — bubble tight shutoff, clean service to 120°C.',
//       'HVAC and water treatment damper applications.',
//       'ISO 5211 actuator mounting, extended neck option available.',
//     ],
//   },
//   {
//     id: 'vf-377',
//     model: 'VF-377',
//     valveType: 'Double Eccentric',
//     connectionType: 'Long Body Flange',
//     seatType: 'Rubber Seat',
//     leakage: 'Bubble Tight',
//     sizeRange: '14"–96"',
//     tempRange: '-20°C to +120°C',
//     features: [
//       'Double eccentric design — long body flange, custom flange drilling available.',
//       'Rubber seat — bubble tight shutoff, clean service to 120°C.',
//       'HVAC and water treatment damper applications.',
//       'ISO 5211 actuator mounting, extended neck option available.',
//     ],
//   },
//   // ── DOUBLE ECCENTRIC PTFE ─────────────────────────────────────────────
//   {
//     id: 'vf-386',
//     model: 'VF-386',
//     valveType: 'Double Eccentric',
//     connectionType: 'Short Body Flange',
//     seatType: 'PTFE Seat',
//     leakage: 'Bubble Tight',
//     sizeRange: '14"–48"',
//     tempRange: '-29°C to +210°C',
//     features: [
//       'Double eccentric design — short body flange, custom flange drilling available.',
//       'PTFE seat — bubble tight shutoff, clean service to 210°C.',
//       'Chemical gas and corrosive atmosphere damper applications.',
//       'ISO 5211 actuator mounting, extended neck option available.',
//     ],
//   },
  {
    id: 'vf-387',
    model: 'VF-387',
    valveType: 'Double Eccentric',
    connectionType: 'Long Body Flange',
    seatType: 'PTFE Seat',
    leakage: 'Bubble Tight',
    sizeRange: '14"–48"',
    tempRange: '-29°C to +210°C',
    features: [
      'Double eccentric design — long body flange, custom flange drilling available.',
      'PTFE seat — bubble tight shutoff, clean service to 210°C.',
      'Chemical gas and corrosive atmosphere damper applications.',
      'ISO 5211 actuator mounting, extended neck option available.',
    ],
  },
  // ── TRIPLE ECCENTRIC METAL CLASS IV ──────────────────────────────────
  {
    id: 'vf-396',
    model: 'VF-396',
    valveType: 'Triple Eccentric',
    connectionType: 'Short Body Flange',
    seatType: 'Metal Seat — Class IV',
    leakage: 'Class IV',
    sizeRange: '14"–96"',
    tempRange: '-46°C to +1093°C',
    features: [
      'Triple eccentric design — short body flange, custom flange drilling available.',
      'Metal seat — ANSI FCI leakage Class IV, clean service to 1093°C.',
      'Metal seated shutoff for large bore damper isolation.',
      'ISO 5211 actuator mounting, extended neck option available.',
    ],
  },
  {
    id: 'vf-397',
    model: 'VF-397',
    valveType: 'Triple Eccentric',
    connectionType: 'Long Body Flange',
    seatType: 'Metal Seat — Class IV',
    leakage: 'Class IV',
    sizeRange: '14"–96"',
    tempRange: '-46°C to +1093°C',
    features: [
      'Triple eccentric design — long body flange, custom flange drilling available.',
      'Metal seat — ANSI FCI leakage Class IV, clean service to 1093°C.',
      'Metal seated shutoff for large bore damper isolation.',
      'ISO 5211 actuator mounting, extended neck option available.',
    ],
  },
];
