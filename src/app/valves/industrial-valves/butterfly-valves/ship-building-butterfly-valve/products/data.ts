// ship-building butterfly valve models, moved verbatim from the old products page (15 Dec 2026)
// so the model list and the per-model product pages share one source.
export const IMAGE = 'https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/vf-265-ship-building.jpg'

export interface VF265ASeriesDTO {
  id: string
  model: string
  pressureRating: string
  pressureCode: string
  sizeRange: string
  flangeStandard: string
  seatOptions: string
  certifications: string[]
  features: string[]
  imageUrl: string
}

export const DATA: VF265ASeriesDTO[] = [
  {
    id: 'vf-265a-0',
    model: 'VF-265A (10 Bar)',
    pressureRating: '10 Bar',
    pressureCode: '0',
    sizeRange: 'DN50–DN600 (2"–24")',
    flangeStandard: 'JIS 10K · ASME B16.5 150LB · ISO 7005-1 PN10',
    seatOptions: 'NBR · EPDM · Neoprene · Silicon · FKM',
    certifications: ['ABS', 'LR', 'BV', 'DNV', 'CR', 'CCS'],
    features: [
      'Bi-directional bubble tight shutoff to 10 bar across DN50–DN600 (2"–24").',
      'Closure test pressure 18 bar (260 psi) per ISO 5208.',
      'Shell test pressure 24 bar (340 psi) per ISO 5208.',
      'JIS 10K flanged — flat face or raised face, face to face per JIS F 7480.',
    ],
    imageUrl: IMAGE,
  },
  {
    id: 'vf-265a-6',
    model: 'VF-265A (16 Bar)',
    pressureRating: '16 Bar',
    pressureCode: '6',
    sizeRange: 'DN50–DN600 (2"–24")',
    flangeStandard: 'JIS 10K · ASME B16.5 150LB · ISO 7005-1 PN10',
    seatOptions: 'NBR · EPDM · Neoprene · Silicon · FKM',
    certifications: ['ABS', 'LR', 'BV', 'DNV', 'CR', 'CCS'],
    features: [
      'Bi-directional bubble tight shutoff to 16 bar (230 psi) across DN50–DN600 (2"–24").',
      'Closure test pressure 18 bar (260 psi) per ISO 5208.',
      'Shell test pressure 24 bar (340 psi) per ISO 5208.',
      'JIS 10K flanged — flat face or raised face, face to face per JIS F 7480.',
    ],
    imageUrl: IMAGE,
  },
]
