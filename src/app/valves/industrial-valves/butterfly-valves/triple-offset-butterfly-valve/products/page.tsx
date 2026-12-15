'use client'

// VF-8A model list ("View all models"), in the shared model-list design. Rows come from ./items.
import ModelList, { type ListDef } from '../../_bfv/ModelList'
import { ITEMS } from './items'

const DEF: ListDef = {
  title: "VF-8A Triple Offset Butterfly Valve Models",
  intro: `${ITEMS.length} Value Valves VF-8A triple offset models across ANSI 150LB, 300LB and 600LB, each in wafer, lug and three flanged patterns. Filter by class and end connection, open any model for its full figures, then request a quote.`,
  back: { href: '/valves/industrial-valves/butterfly-valves/triple-offset-butterfly-valve', label: 'VF-8A series overview' },
  catalog: { href: 'https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/VF-8A.pdf', label: 'catalogue (PDF)' },
  columns: ['Class','End connection','Size range','Rating at ambient'],
  facets: [{ key: 'class', title: 'Class', options: ['ANSI 150LB','ANSI 300LB','ANSI 600LB'] }, { key: 'end', title: 'End connection', options: ['Wafer','Lug','Flange (Short)','Flange (Long)','Flange (Gate)'] }],
  sorts: [{ key: 'model', label: 'Model' }, { key: 'size', label: 'Largest size', desc: true }],
  placeholder: 'Search model, e.g. VF-873A',
  items: ITEMS,
  brief: ['Rating at ambient','Temperature, metal seat','Leakage class'],
}

export default function ModelsPage() {
  return <ModelList def={DEF} />
}
