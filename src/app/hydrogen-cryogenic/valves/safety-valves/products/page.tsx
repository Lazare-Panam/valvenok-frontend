'use client'

// Hiflux safety valve, rupture disc and safety head models ("View all models"). Rows come from ../items.
import ModelList, { type ListDef } from '@/src/app/actuators/pneumatic/_series/ModelList'
import { ITEMS, HIFLUX_CATALOG, SAFETY_OVERVIEW } from '../items'

const DEF: ListDef = {
  title: 'High pressure safety valve and rupture disc models',
  intro: `${ITEMS.length} Hiflux relief valves, rupture discs and safety heads, from 1,000 to 60,000 psi, all with UNF high pressure connections. Open any model for its figures, then request a quote.`,
  back: { href: SAFETY_OVERVIEW, label: 'Safety valves overview' },
  catalog: { href: HIFLUX_CATALOG, label: 'Hiflux catalogue (PDF)' },
  columns: ['Type', 'Pressure (psi)', 'Pressure (bar)', 'Service', 'Connection'],
  facets: [
    { key: 'type', title: 'Type', options: ['Relief valve', 'Gas relief valve', 'Rupture disc', 'Safety head'] },
    { key: 'service', title: 'Service', options: ['Water', 'Liquid', 'Gas', 'Liquid and gas', 'Holds the rupture disc'] },
    { key: 'band', title: 'Pressure', options: ['Up to 15,000 psi', '15,000 – 30,000 psi', 'Up to 60,000 psi'] },
  ],
  sorts: [{ key: 'model', label: 'Type' }, { key: 'pressure', label: 'Pressure', desc: true }],
  placeholder: 'Search, e.g. rupture disc or 20,000 psi',
  items: ITEMS,
  autoFacets: false,
  fromParams: (sp): Record<string, string[]> => { const t = sp.get('type'); return t ? { type: [t] } : {} },
}

export default function SafetyValveModelsPage() {
  return <ModelList def={DEF} />
}
