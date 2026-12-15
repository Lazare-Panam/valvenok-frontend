// awwa-c504-double-flanged butterfly valve models, moved verbatim from the old products page (15 Dec 2026)
// so the model list and the per-model product pages share one source.
export const IMAGE = 'https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/awwaa.jpg'

export interface AWWASeriesDTO {
  id: string
  pressureClass: string
  awwaStandard: string
  sizeRange: string
  bodyMaterials: string
  discMaterials: string
  seatOptions: string
  features: string[]
  imageUrl: string
}

export const DATA: AWWASeriesDTO[] = [
  {
    id: 'vf-264-25b',
    pressureClass: 'AWWA Class 25B',
    awwaStandard: 'AWWA C504 / C516',
    sizeRange: 'DN350–DN2600 (14"–104")',
    bodyMaterials: 'Cast Iron (A126-B) · Ductile Iron (A536-65-45-12)',
    discMaterials: 'Ductile Iron · Stainless Steel CF8 / CF8M · WCB',
    seatOptions: 'NBR · EPDM · Neoprene · FKM',
    features: [
      'AWWA Class 25B — rated to 25 psi working pressure across the full size range.',
      'Double eccentric disc geometry — 360° continuous sealing, disc leaves seat on opening for long service life.',
      'Full size range DN350–DN2600 (14"–104") to AWWA C504 and C516 short type.',
      'Hard rubber lining for body and disc available on request for seawater service.',
    ],
    imageUrl: IMAGE,
  },
  {
    id: 'vf-264-75b',
    pressureClass: 'AWWA Class 75B',
    awwaStandard: 'AWWA C504 / C516',
    sizeRange: 'DN350–DN2600 (14"–104")',
    bodyMaterials: 'Cast Iron (A126-B) · Ductile Iron (A536-65-45-12)',
    discMaterials: 'Ductile Iron · Stainless Steel CF8 / CF8M · WCB',
    seatOptions: 'NBR · EPDM · Neoprene · FKM',
    features: [
      'AWWA Class 75B — rated to 75 psi working pressure across the full size range.',
      'Double eccentric disc geometry — 360° continuous sealing, disc leaves seat on opening for long service life.',
      'Full size range DN350–DN2600 (14"–104") to AWWA C504 and C516 short type.',
      'In-line seat ring replacement for DN750 (30") and above without removing valve from pipeline.',
    ],
    imageUrl: IMAGE,
  },
  {
    id: 'vf-264-150b',
    pressureClass: 'AWWA Class 150B',
    awwaStandard: 'AWWA C504 / C516',
    sizeRange: 'DN350–DN2600 (14"–104")',
    bodyMaterials: 'Cast Iron (A126-B) · Ductile Iron (A536-65-45-12)',
    discMaterials: 'Ductile Iron · Stainless Steel CF8 / CF8M · WCB',
    seatOptions: 'NBR · EPDM · Neoprene · FKM',
    features: [
      'AWWA Class 150B — rated to 150 psi working pressure across the full size range.',
      'Double eccentric disc geometry — 360° continuous sealing, disc leaves seat on opening for long service life.',
      'Full size range DN350–DN2600 (14"–104") to AWWA C504 and C516 short type.',
      'Bi-directional tight shutoff — suitable for high pressure water works and water treatment service.',
    ],
    imageUrl: IMAGE,
  },
]
