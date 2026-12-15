// triple-offset butterfly valve models, moved verbatim from the old products page (15 Dec 2026)
// so the model list and the per-model product pages share one source.
export const IMAGE = 'https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/butter-val.jpg'

export interface TOBVModelDTO {
  id: string
  modelCode: string
  pressureClass: '150LB' | '300LB' | '600LB'
  endConnection: 'Wafer' | 'Lug' | 'Flange (Short)' | 'Flange (Long)' | 'Flange (Gate)'
  sizeRange: string
  tempRange: string
  features: string[]
  imageUrl: string
}

export const TEMP_RANGE = '-75°C to +550°C (Laminated) / -100°C to +760°C (Metal Seat)'

export const FEATURES_BASE = [
  'Bubble tight Class V shutoff — laminated and solid metal seat options available.',
  'API 607 fire safe, ISO 15848 fugitive emission approved, SIL 3 capable.',
]

export const DATA: TOBVModelDTO[] = [
  // 150LB — DN100-DN1200 (4"-48")
  { id: 'vf-870a', modelCode: 'VF-870A', pressureClass: '150LB', endConnection: 'Wafer',           sizeRange: 'DN100–DN1200 (4"–48")', tempRange: TEMP_RANGE, features: ['ANSI Class 150LB rated to 19.6 bar at ambient temperature.', 'Wafer type end connection.', ...FEATURES_BASE], imageUrl: IMAGE },
  { id: 'vf-873a', modelCode: 'VF-873A', pressureClass: '150LB', endConnection: 'Lug',              sizeRange: 'DN100–DN1200 (4"–48")', tempRange: TEMP_RANGE, features: ['ANSI Class 150LB rated to 19.6 bar at ambient temperature.', 'Lug type end connection.', ...FEATURES_BASE], imageUrl: IMAGE },
  { id: 'vf-876a', modelCode: 'VF-876A', pressureClass: '150LB', endConnection: 'Flange (Short)',   sizeRange: 'DN100–DN1200 (4"–48")', tempRange: TEMP_RANGE, features: ['ANSI Class 150LB rated to 19.6 bar at ambient temperature.', 'Flanged, short face-to-face pattern.', ...FEATURES_BASE], imageUrl: IMAGE },
  { id: 'vf-877a', modelCode: 'VF-877A', pressureClass: '150LB', endConnection: 'Flange (Long)',    sizeRange: 'DN100–DN1200 (4"–48")', tempRange: TEMP_RANGE, features: ['ANSI Class 150LB rated to 19.6 bar at ambient temperature.', 'Flanged, long face-to-face pattern.', ...FEATURES_BASE], imageUrl: IMAGE },
  { id: 'vf-878a', modelCode: 'VF-878A', pressureClass: '150LB', endConnection: 'Flange (Gate)',    sizeRange: 'DN100–DN1200 (4"–48")', tempRange: TEMP_RANGE, features: ['ANSI Class 150LB rated to 19.6 bar at ambient temperature.', 'Flanged gate type — also available as a jacketed valve.', ...FEATURES_BASE], imageUrl: IMAGE },

  // 300LB — DN100-DN900 (4"-36")
  { id: 'vf-880a', modelCode: 'VF-880A', pressureClass: '300LB', endConnection: 'Wafer',           sizeRange: 'DN100–DN900 (4"–36")', tempRange: TEMP_RANGE, features: ['ANSI Class 300LB rated to 51.1 bar at ambient temperature.', 'Wafer type end connection.', ...FEATURES_BASE], imageUrl: IMAGE },
  { id: 'vf-883a', modelCode: 'VF-883A', pressureClass: '300LB', endConnection: 'Lug',             sizeRange: 'DN100–DN900 (4"–36")', tempRange: TEMP_RANGE, features: ['ANSI Class 300LB rated to 51.1 bar at ambient temperature.', 'Lug type end connection.', ...FEATURES_BASE], imageUrl: IMAGE },
  { id: 'vf-886a', modelCode: 'VF-886A', pressureClass: '300LB', endConnection: 'Flange (Short)',  sizeRange: 'DN100–DN900 (4"–36")', tempRange: TEMP_RANGE, features: ['ANSI Class 300LB rated to 51.1 bar at ambient temperature.', 'Flanged, short face-to-face pattern.', ...FEATURES_BASE], imageUrl: IMAGE },
  { id: 'vf-887a', modelCode: 'VF-887A', pressureClass: '300LB', endConnection: 'Flange (Long)',   sizeRange: 'DN100–DN900 (4"–36")', tempRange: TEMP_RANGE, features: ['ANSI Class 300LB rated to 51.1 bar at ambient temperature.', 'Flanged, long face-to-face pattern.', ...FEATURES_BASE], imageUrl: IMAGE },
  { id: 'vf-888a', modelCode: 'VF-888A', pressureClass: '300LB', endConnection: 'Flange (Gate)',   sizeRange: 'DN100–DN900 (4"–36")', tempRange: TEMP_RANGE, features: ['ANSI Class 300LB rated to 51.1 bar at ambient temperature.', 'Flanged gate type.', ...FEATURES_BASE], imageUrl: IMAGE },

  // 600LB — DN100-DN600 (4"-24")
  { id: 'vf-890a', modelCode: 'VF-890A', pressureClass: '600LB', endConnection: 'Wafer',           sizeRange: 'DN100–DN600 (4"–24")', tempRange: TEMP_RANGE, features: ['ANSI Class 600LB rated to 102.1 bar at ambient temperature.', 'Wafer type end connection.', ...FEATURES_BASE], imageUrl: IMAGE },
  { id: 'vf-893a', modelCode: 'VF-893A', pressureClass: '600LB', endConnection: 'Lug',             sizeRange: 'DN100–DN600 (4"–24")', tempRange: TEMP_RANGE, features: ['ANSI Class 600LB rated to 102.1 bar at ambient temperature.', 'Lug type end connection.', ...FEATURES_BASE], imageUrl: IMAGE },
  { id: 'vf-896a', modelCode: 'VF-896A', pressureClass: '600LB', endConnection: 'Flange (Short)',  sizeRange: 'DN100–DN600 (4"–24")', tempRange: TEMP_RANGE, features: ['ANSI Class 600LB rated to 102.1 bar at ambient temperature.', 'Flanged, short face-to-face pattern.', ...FEATURES_BASE], imageUrl: IMAGE },
  { id: 'vf-897a', modelCode: 'VF-897A', pressureClass: '600LB', endConnection: 'Flange (Long)',   sizeRange: 'DN100–DN600 (4"–24")', tempRange: TEMP_RANGE, features: ['ANSI Class 600LB rated to 102.1 bar at ambient temperature.', 'Flanged, long face-to-face pattern.', ...FEATURES_BASE], imageUrl: IMAGE },
  { id: 'vf-898a', modelCode: 'VF-898A', pressureClass: '600LB', endConnection: 'Flange (Gate)',   sizeRange: 'DN100–DN600 (4"–24")', tempRange: TEMP_RANGE, features: ['ANSI Class 600LB rated to 102.1 bar at ambient temperature.', 'Flanged gate type.', ...FEATURES_BASE], imageUrl: IMAGE },
]
