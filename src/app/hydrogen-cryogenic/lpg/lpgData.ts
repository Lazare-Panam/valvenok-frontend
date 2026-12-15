// Youngdo LPG valve data (20 models), shared by /hydrogen-cryogenic/lpg and /lpg/products.
// Figures are as printed in the Youngdo catalogue. CGA V-1 is a connection standard,
// so it sits under "standard", not "certification".

export interface LPGValve {
  id: string
  model: string
  series: string
  category: string
  inletThreads: string
  outletThreads: string
  workingPressure: string
  fuseMetalTemp: string
  burstDiscPressure: string
  springWorkingPressure: string
  standard: string
  certification: string
  image: string
}

export const LPG_VALVES: LPGValve[] = [
  // Cylinders
  { id: 'ylc-2820-50', model: 'YLC-2820-50', series: 'YLC', category: 'Cylinder', inletThreads: 'W28-14th / KS B 6212, V2', outletThreads: 'W22.5-14th-LH', workingPressure: '1.82 MPa', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: '2.03 – 2.43 MPa', standard: 'KS B 6212, KGS AA312', certification: 'KGS, KS', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2820-50.png' },
  { id: 'ylc-2820', model: 'YLC-2820(C)', series: 'YLC', category: 'Cylinder', inletThreads: 'W28-14th / KS B 6212, V2', outletThreads: 'W22.5-14th-LH', workingPressure: '1.82 MPa', fuseMetalTemp: '97.8°C – 105.7°C', burstDiscPressure: 'N/A', springWorkingPressure: '2.04 – 2.43 MPa', standard: 'KS B 6212, KGS AA312', certification: 'KGS' , image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2820-50.png' },
  { id: 'ylc-2831', model: 'YLC-2831', series: 'YLC', category: 'Cylinder', inletThreads: 'W28-14th / KS B 6212, V2', outletThreads: 'W22.5-14th-LH', workingPressure: '1.82 MPa', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: '2.03 – 2.43 MPa', standard: 'KS B 6212, KGS AA312', certification: 'KGS, KS', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2831.png' },
  { id: 'ylc-2832', model: 'YLC-2832', series: 'YLC', category: 'Cylinder', inletThreads: 'W28-14th / KS B 6212, V2', outletThreads: 'W22.5-14th-LH', workingPressure: '1.82 MPa', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: '2.03 – 2.43 MPa', standard: 'KS B 6212, KGS AA312', certification: 'KGS, KS', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2831.png' },
  { id: 'ylc-2863-1', model: 'YLC-2863-1', series: 'YLC', category: 'Cylinder', inletThreads: 'W28-14th / KS B 6212, V2', outletThreads: 'W22.5-14th-LH', workingPressure: '1.82 MPa', fuseMetalTemp: '97.8°C – 105.7°C', burstDiscPressure: 'N/A', springWorkingPressure: '2.03 – 2.43 MPa', standard: 'KS B 6212, KGS AA312', certification: 'KGS', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2863-1.png' },
  { id: 'ylc-2021', model: 'YLC-2021', series: 'YLC', category: 'Cylinder', inletThreads: 'W20-14th / KS B 6214, V1', outletThreads: 'W22.5-14th-LH', workingPressure: '1.83 MPa', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: '1.96 – 2.35 MPa', standard: 'KS B 6212, KGS AA312', certification: 'KGS', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2021.png' },
  { id: 'lp-2010', model: 'LP-2010', series: 'LP', category: 'Cylinder', inletThreads: 'W20-14th / KS B 6214, V1', outletThreads: 'W22.5-14th-LH', workingPressure: '1.82 MPa', fuseMetalTemp: '97.8°C – 105.7°C', burstDiscPressure: 'N/A', springWorkingPressure: '1.96 – 2.35 MPa', standard: 'KGS AA312', certification: 'KGS', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2021.png' },
  { id: 'ylc-2821', model: 'YLC-2821', series: 'YLC', category: 'Cylinder', inletThreads: '3/4-14 NGT', outletThreads: '0.885-14NGO-LH-INT (CGA 510)', workingPressure: '250 psi', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: '375 psi', standard: 'CGA V-1 (outlet connection)', certification: 'N/A', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2821.png' },
  { id: 'ylc-2821-1', model: 'YLC-2821-1', series: 'YLC', category: 'Cylinder', inletThreads: '3/4-14 NGT', outletThreads: '0.885-14NGO-LH-INT (CGA 510)', workingPressure: '250 psi', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: '375 psi', standard: 'CGA V-1 (outlet connection)', certification: 'N/A', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2821-1.png' },
  { id: 'mt-2000', model: 'MT-2000', series: 'MT', category: 'Cylinder', inletThreads: '3/4-14 NGT', outletThreads: '0.885-14NGO-LH-INT (CGA 510)', workingPressure: '250 psi', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: '375 psi', standard: 'CGA V-1 (outlet connection)', certification: 'N/A', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/MT-2000.png' },
  { id: 'mt-4200', model: 'MT-4200', series: 'MT', category: 'Cylinder', inletThreads: '1"-11 1/2 NGT', outletThreads: '0.885-14NGO-LH-INT (CGA 510)', workingPressure: '250 psi', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: '375 psi', standard: 'CGA V-1 (outlet connection)', certification: 'N/A', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/MT-4200.png' },
  { id: 'ybc-2600', model: 'YBC-2600', series: 'YBC', category: 'Cylinder', inletThreads: '3/4-14 NGT', outletThreads: 'Quick-ON Type', workingPressure: '0.7 MPa', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: '2.0 – 2.2 MPa', standard: 'KGS AA312', certification: 'KGS', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YBC-2600.png' },
  { id: 'ybc-4021', model: 'YBC-4021', series: 'YBC', category: 'Cylinder', inletThreads: '3/4-14 NGT', outletThreads: 'Quick-ON Type', workingPressure: '7 – 255 psi', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: '375 psi', standard: 'N/A', certification: 'N/A', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YBC-4021.png' },
  // OPD
  { id: 'opd-3000', model: 'OPD-3000', series: 'OPD', category: 'OPD', inletThreads: '3/4-14 NGT', outletThreads: '1312-S ACME-RH-EXT (CGA 791)', workingPressure: '250 psi', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: '375 psi', standard: 'UL 2227 / CGA V-1', certification: 'UL', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/OPD-3000.png' },
  { id: 'y2700', model: 'Y2700', series: 'OPD', category: 'OPD', inletThreads: 'PT1/8-25th', outletThreads: 'PT1/8-28th', workingPressure: 'N/A', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: 'N/A', standard: 'UL 2227', certification: 'UL', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/Y2700.png' },
  { id: 'y1800', model: 'Y1800', series: 'OPD', category: 'OPD', inletThreads: 'PT1/8-25th', outletThreads: 'PT1/8-28th', workingPressure: 'N/A', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: 'N/A', standard: 'UL 2227', certification: 'N/A', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/Y2700.png' },
  // Piping Connection
  { id: 'ylg-1220', model: 'YLG-1220', series: 'YLG', category: 'Piping', inletThreads: 'PT1/2-14th', outletThreads: 'PT1/2-14th', workingPressure: '2.35 MPa', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: 'N/A', standard: 'KGS AA335', certification: 'KGS', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLG-1220.png' },
  { id: 'ylg-1420', model: 'YLG-1420', series: 'YLG', category: 'Piping', inletThreads: 'PT1/4-19th', outletThreads: 'PT1/4-19th', workingPressure: '2.35 MPa', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: 'N/A', standard: 'KGS AA335', certification: 'KGS', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLG-1420.png' },
  // YPC
  { id: 'ypc-0409', model: 'YPC-0409', series: 'YPC', category: 'Piping', inletThreads: 'N/A', outletThreads: 'N/A', workingPressure: 'N/A', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: 'N/A', standard: 'N/A', certification: 'N/A', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YPC-0409.png' },
  { id: 'ypc-2820', model: 'YPC-2820', series: 'YPC', category: 'Piping', inletThreads: 'N/A', outletThreads: 'N/A', workingPressure: 'N/A', fuseMetalTemp: 'N/A', burstDiscPressure: 'N/A', springWorkingPressure: 'N/A', standard: 'N/A', certification: 'N/A', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YPC-2820.png' },
]


/** Which market's approvals a model lists. UK/EU conformity is never listed in the catalogue. */
export function lpgMarket(v: LPGValve): string {
  const m: string[] = []
  if (/KGS|KS/.test(v.certification + v.standard)) m.push('Korea (KGS / KS)')
  if (/UL|CGA/.test(v.certification + v.standard)) m.push('North America (CGA / UL)')
  return m.length ? m.join(' · ') : 'Confirm on request'
}

export const certLabel = (c: string) => (c === 'N/A' ? 'None listed' : c)
