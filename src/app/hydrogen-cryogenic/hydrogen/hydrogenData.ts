// Youngdo hydrogen cylinder valve data (13 models), shared by /hydrogen-cryogenic/hydrogen,
// its model list and the one-page-per-model routes. Figures as printed in the Youngdo catalogue.
// '국토교통부 고시' is the Korean Ministry of Land, Infrastructure and Transport (MOLIT) notice.

export interface YoungdoValve {
  id: string
  model: string
  series: string
  inletThreads: string
  outletThreads: string
  workingPressure: string
  fuseMetalTemp: string
  glassBulbTemp: string
  standard: string
  certification: string
  image: string
}

export const HYDROGEN_VALVES: YoungdoValve[] = [
  { id: 'hc-700', model: 'HC-700', series: 'HC', inletThreads: '1 1/2"-12UNF', outletThreads: 'M12x1.5P', workingPressure: '70.0 MPa / 35.0 MPa', fuseMetalTemp: '110°C ±5°C', glassBulbTemp: '110°C ±5°C', standard: '국토교통부 고시 / ECE R134', certification: 'KGS, R134, CSEL, KHK', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/HE-700.png' },
  { id: 'he-700', model: 'HE-700', series: 'HE', inletThreads: '1 1/2"-12UNF', outletThreads: '9/16"-18UNF / M12x1.5P', workingPressure: '70.0 MPa / 35.0 MPa', fuseMetalTemp: '110°C ±5°C', glassBulbTemp: '110°C ±5°C', standard: '국토교통부 고시 / ECE R134', certification: 'KGS, EC79, R134, CSEL', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/HE-700.png' },
  { id: 'hk-700', model: 'HK-700', series: 'HK', inletThreads: '1 1/2"-12UNF', outletThreads: '9/16"-18UNF / M12x1.5P', workingPressure: '70.0 MPa / 35.0 MPa', fuseMetalTemp: '110°C ±5°C', glassBulbTemp: '110°C ±5°C', standard: '국토교통부 고시 / ECE R134', certification: 'KGS, EC79', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/HK-700.png' },
  { id: 'hs-700', model: 'HS-700', series: 'HS', inletThreads: '1 1/2"-12UNF', outletThreads: '9/16"-18UNF', workingPressure: '70.0 MPa / 35.0 MPa', fuseMetalTemp: '110°C ±5°C', glassBulbTemp: '110°C ±5°C', standard: '국토교통부 고시 / ECE R134', certification: 'EC79, CSEL', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/HS-700.png' },
  { id: 'hsl-700', model: 'HSL-700', series: 'HSL', inletThreads: '1 1/2"-12UNF', outletThreads: '9/16"-18UNF', workingPressure: '70.0 MPa / 35.0 MPa', fuseMetalTemp: '110°C ±5°C', glassBulbTemp: '110°C ±5°C', standard: '국토교통부 고시 / ECE R134', certification: 'EC79, CSEL', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/HS-700.png' },
  { id: 'ep-70pa', model: 'EP-70PA', series: 'EP', inletThreads: '1 1/2"-12UNF', outletThreads: '9/16"-18UNF', workingPressure: '70.0 MPa / 35.0 MPa', fuseMetalTemp: '110°C ±5°C', glassBulbTemp: '110°C ±5°C', standard: '국토교통부 고시 / ECE R134', certification: 'KGS, EC79, R134', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/HE-700.png' },
  { id: 'ep-70pq', model: 'EP-70PQ', series: 'EP', inletThreads: '1 1/2"-12UNF', outletThreads: '9/16"-18UNF', workingPressure: '70.0 MPa / 35.0 MPa', fuseMetalTemp: '110°C ±5°C', glassBulbTemp: '110°C ±5°C', standard: '국토교통부 고시 / ECE R134', certification: 'KGS, EC79, R134', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/EP-70PQ.png' },
  { id: 'ep-700pb', model: 'EP-700PB', series: 'EP', inletThreads: '9/16"-18UNF', outletThreads: '3/4"-20UNEF', workingPressure: '70.0 MPa / 35.0 MPa', fuseMetalTemp: '110°C ±5°C', glassBulbTemp: '110°C ±5°C', standard: '국토교통부 고시 / ECE R134', certification: 'KGS, EC79, R134', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/EP-700PB.png' },
  { id: 'drv-350', model: 'DRV-350', series: 'DRV', inletThreads: 'M18x1.5P', outletThreads: 'Quick-On-Type', workingPressure: '35 MPa', fuseMetalTemp: '110°C ±5°C', glassBulbTemp: '110°C ±5°C', standard: 'KS B 6214 / KGS AA311', certification: 'KGS', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/DRV-350.png' },
  { id: 'yht-1514l', model: 'YHT-1514L', series: 'YHT', inletThreads: '1 1/2"-12 UNF', outletThreads: '7/16"-20 UNF', workingPressure: '45 MPa', fuseMetalTemp: 'N/A', glassBulbTemp: '105°C ±5°C', standard: 'KS B 6214 / KGS AA311', certification: 'KGS', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YHT-3516L.png' },
  { id: 'yht-3516l', model: 'YHT-3516L', series: 'YHT', inletThreads: 'M35x2.0P', outletThreads: '9/16"-20 UN', workingPressure: '45 MPa', fuseMetalTemp: 'N/A', glassBulbTemp: '105°C ±5°C', standard: 'KS B 6214 / KGS AA311', certification: 'KGS', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YHT-3516L.png' },
  { id: 'yht-3516al', model: 'YHT-3516AL', series: 'YHT', inletThreads: 'M35x2.0P', outletThreads: '9/16"-20 UN', workingPressure: '45 MPa', fuseMetalTemp: 'N/A', glassBulbTemp: '105°C ±5°C', standard: 'KS B 6214 / KGS AA311', certification: 'KGS', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YHT-3516L.png' },
  { id: 'yex-1100', model: 'YEX-1100', series: 'YEX', inletThreads: 'PT1/4', outletThreads: 'PT1/4', workingPressure: '3.0 MPa', fuseMetalTemp: 'N/A', glassBulbTemp: 'N/A', standard: 'IEC60079-0, 1, 18', certification: 'IECEx', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YEX-1100.png' },
]
