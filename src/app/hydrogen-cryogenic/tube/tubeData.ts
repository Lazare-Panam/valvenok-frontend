// Hiflux tube, nipple, tooling and tube-support product lines (Hiflux UK catalogue), shared by
// /hydrogen-cryogenic/tube/products and the one-page-per-line routes. Figures as printed.

export interface HifluxTubing {
  id: string
  name: string
  type: string
  pressurePsi: number
  pressureLabel: string
  description: string
  image: string
}

export const HIFLUX_TUBE_LINES: HifluxTubing[] = [
  { id: 'tube-ultra-100k', name: 'High Pressure Tube - Ultra Pressure', type: 'Tube', pressurePsi: 100000, pressureLabel: '6,895 bar (100,000 psi)', description: 'Ultra high pressure tube rated to 100,000 psi for extreme applications.', image: 'https://pblol2.blob.core.windows.net/hiflux/updated%20images/lok/hiflux_tube.png' },
  { id: 'tube-high-60k', name: 'High Pressure Tube - High Pressure', type: 'Tube', pressurePsi: 60000, pressureLabel: '4,137 bar (60,000 psi)', description: 'High pressure tube rated to 60,000 psi for industrial systems.', image: 'https://pblol2.blob.core.windows.net/hiflux/updated%20images/lok/hiflux_tube.png' },
  { id: 'tube-high-30k', name: 'High Pressure Tube - High Pressure', type: 'Tube', pressurePsi: 30000, pressureLabel: '2,068 bar (30,000 psi)', description: 'High pressure tube rated to 30,000 psi.', image: 'https://pblol2.blob.core.windows.net/hiflux/updated%20images/lok/hiflux_tube.png' },
  { id: 'tube-med-20k', name: 'High Pressure Tube - Medium Pressure', type: 'Tube', pressurePsi: 20000, pressureLabel: '1,379 bar (20,000 psi)', description: 'Medium pressure tube rated to 20,000 psi for standard high-pressure systems.', image: 'https://pblol2.blob.core.windows.net/hiflux/updated%20images/lok/hiflux_tube.png' },
  { id: 'nip-ultra-100k', name: 'High Pressure Nipple - Ultra High Pressure', type: 'Nipple', pressurePsi: 100000, pressureLabel: '6,895 bar (100,000 psi)', description: 'Ultra high pressure nipple rated to 100,000 psi.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/nibul.png' },
  { id: 'nip-high-60k', name: 'High Pressure Nipple - High Pressure', type: 'Nipple', pressurePsi: 60000, pressureLabel: '4,137 bar (60,000 psi)', description: 'High pressure nipple rated to 60,000 psi.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/nibul.png' },
  { id: 'nip-high-30k', name: 'High Pressure Nipple - High Pressure', type: 'Nipple', pressurePsi: 30000, pressureLabel: '2,068 bar (30,000 psi)', description: 'High pressure nipple rated to 30,000 psi.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/nibul.png' },
  { id: 'nip-med-20k', name: 'High Pressure Nipple - Medium Pressure', type: 'Nipple', pressurePsi: 20000, pressureLabel: '1,379 bar (20,000 psi)', description: 'Medium pressure nipple rated to 20,000 psi.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/nibul.png' },
  { id: 'tool-guide-bushing', name: 'Tooling Set - Threading Tool Guide Bushing', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'Threading tool guide bushing for high pressure tube preparation and assembly.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'tool-hss-dies', name: 'Tooling Set - HSS Ground Threading Tool Dies', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'HSS ground threading tool dies for precision high pressure tube threading.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'tool-spare-cutter', name: 'High Pressure Tooling Set - Spare Cutter', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'Spare cutter for high pressure tube cutting tooling sets.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'tool-spare-collet', name: 'High Pressure Tooling Set - Spare Collet', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'Spare collet for high pressure tube tooling sets.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'tool-reseating', name: 'High Pressure Tooling Set - Reseating Tool', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'Reseating tool for restoring high pressure tube and fitting seats.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'tool-threading', name: 'High Pressure Tooling Set - Threading Tool', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'Threading tool for high pressure tube end preparation.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'tool-coning', name: 'High Pressure Tooling Set - Coning Tool', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'Coning tool for forming the cone on high pressure tube ends before threading.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'sup-3line', name: 'High Pressure Tube Support - 3 Line', type: 'Tube Support', pressurePsi: 0, pressureLabel: 'N/A', description: '3-line tube support clamp for securing multiple high pressure tube runs.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube-support.png' },
  { id: 'sup-2line', name: 'High Pressure Tube Support - 2 Line', type: 'Tube Support', pressurePsi: 0, pressureLabel: 'N/A', description: '2-line tube support clamp for securing dual high pressure tube runs.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube-support.png' },
  { id: 'sup-1line', name: 'High Pressure Tube Support - 1 Line', type: 'Tube Support', pressurePsi: 0, pressureLabel: 'N/A', description: 'Single line tube support clamp for securing individual high pressure tubes.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube-support.png' },
]
