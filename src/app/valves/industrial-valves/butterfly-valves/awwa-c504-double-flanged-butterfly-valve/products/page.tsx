'use client'

// VF-264 model list ("View all models"), in the shared model-list design. Rows come from ./items.
import ModelList, { type ListDef } from '../../_bfv/ModelList'
import { ITEMS } from './items'

const DEF: ListDef = {
  title: "VF-264 AWWA Butterfly Valve Models",
  intro: `Value Valves VF-264 double flanged butterfly valves to AWWA C504 and C516 in three classes, 25B, 75B and 150B, DN350–DN2600. Open a class for its full figures, then request a quote.`,
  back: { href: '/valves/industrial-valves/butterfly-valves/awwa-c504-double-flanged-butterfly-valve', label: 'VF-264 series overview' },
  catalog: { href: 'https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/AWWA__Butterfly_Valve.pdf', label: 'catalogue (PDF)' },
  columns: ['AWWA class','Working pressure','Size range','Seat options'],
  facets: [{ key: 'class', title: 'AWWA class', options: ['AWWA Class 25B','AWWA Class 75B','AWWA Class 150B'] }],
  sorts: [{ key: 'model', label: 'Model' }, { key: 'pressure', label: 'Pressure', desc: true }],
  placeholder: 'Search, e.g. 150B',
  items: ITEMS,
  brief: ['Working pressure','Body','Seat options'],
  autoFacets: false,
}

export default function ModelsPage() {
  return <ModelList def={DEF} />
}
