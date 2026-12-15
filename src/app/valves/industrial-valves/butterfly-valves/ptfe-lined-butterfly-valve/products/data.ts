// ptfe-lined butterfly valve models, moved verbatim from the old products page (15 Dec 2026)
// so the model list and the per-model product pages share one source.
export const IMAGE = 'https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/ptfe_lined_butterfly.png';

export interface VF75DTO {
  id: string;
  model: string;
  connectionType: string;
  lining: string;
  sizeRange: string;
  pressure: string;
  tempRange: string;
  flangeOptions: string;
  certifications: string[];
  features: string[];
}

export const DATA: VF75DTO[] = [
  {
    id: 'vf-750',
    model: 'VF-750',
    connectionType: 'Wafer',
    lining: 'PTFE · PFA',
    sizeRange: 'DN50–DN600 (2"–24")',
    pressure: 'DN50–DN300: 16 bar · DN350–DN450: 10 bar · DN500–DN600: 6 bar',
    tempRange: '-35°C to +200°C',
    flangeOptions: 'ANSI 150LB · PN10 · PN16 · JIS 10K · JIS 16K · AS Table E',
    certifications: ['EN 593', 'API 609', 'BS 5155', 'ISO 5208', 'ISO 5211'],
    features: [
      'Wafer end connection — compact face to face per DIN 558-1 / API 609 / ISO 5752 / BS 5155.',
      '3mm pure virgin PTFE or PFA encapsulated disc — chemical resistance, no metal-to-media contact.',
      'Curvature machined PTFE/PFA body seat with silicone seat energizer — consistent bubble tight shutoff.',
      'Two-piece epoxy coated body — Ductile Iron, Carbon Steel WCB or Stainless Steel CF8M.',
      'ISO 5211 mounting flange — direct actuator mounting, no adapter bracket required.',
    ],
  },
  {
    id: 'vf-753',
    model: 'VF-753',
    connectionType: 'Lugged',
    lining: 'PTFE · PFA',
    sizeRange: 'DN50–DN600 (2"–24")',
    pressure: 'DN50–DN300: 16 bar · DN350–DN450: 10 bar · DN500–DN600: 6 bar',
    tempRange: '-35°C to +200°C',
    flangeOptions: 'ANSI 150LB · PN10 · PN16 · JIS 10K · JIS 16K · AS Table E',
    certifications: ['EN 593', 'API 609', 'BS 5155', 'ISO 5208', 'ISO 5211'],
    features: [
      'Lugged end connection — suitable for dead-end service and line isolation.',
      '3mm pure virgin PTFE or PFA encapsulated disc — chemical resistance, no metal-to-media contact.',
      'Curvature machined PTFE/PFA body seat with silicone seat energizer — consistent bubble tight shutoff.',
      'Two-piece epoxy coated body — Ductile Iron, Carbon Steel WCB or Stainless Steel CF8M.',
      'ISO 5211 mounting flange — direct actuator mounting, no adapter bracket required.',
    ],
  },
  {
    id: 'vf-757',
    model: 'VF-757',
    connectionType: 'Flanged',
    lining: 'PTFE · PFA',
    sizeRange: 'DN50–DN600 (2"–24")',
    pressure: 'DN50–DN300: 16 bar · DN350–DN450: 10 bar · DN500–DN600: 6 bar',
    tempRange: '-35°C to +200°C',
    flangeOptions: 'ANSI 150LB · PN10 · PN16 · JIS 10K · JIS 16K · AS Table E',
    certifications: ['EN 593', 'API 609', 'BS 5155', 'ISO 5208', 'ISO 5211'],
    features: [
      'Flanged end connection — high-integrity bolted connection per ASME B16.5 / EN 1092.',
      '3mm pure virgin PTFE or PFA encapsulated disc — chemical resistance, no metal-to-media contact.',
      'Curvature machined PTFE/PFA body seat with silicone seat energizer — consistent bubble tight shutoff.',
      'Two-piece epoxy coated body — Ductile Iron, Carbon Steel WCB or Stainless Steel CF8M.',
      'ISO 5211 mounting flange — direct actuator mounting, no adapter bracket required.',
    ],
  },
];
