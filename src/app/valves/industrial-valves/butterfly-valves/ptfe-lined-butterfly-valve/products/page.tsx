'use client'

// VF-75 model list ("View all models"), in the shared model-list design. Rows come from ./items.
import ModelList, { type ListDef } from '../../_bfv/ModelList'
import { ITEMS } from './items'

const DEF: ListDef = {
  title: "VF-75 PTFE Lined Butterfly Valve Models",
  intro: `Value Valves VF-75 PTFE / PFA lined butterfly valves in three end connections: VF-750 wafer, VF-753 lugged and VF-757 flanged, DN50–DN600. Open a model for its figures, then request a quote.`,
  back: { href: '/valves/industrial-valves/butterfly-valves/ptfe-lined-butterfly-valve', label: 'VF-75 series overview' },
  catalog: { href: 'https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/PFAPTFE_Lined_Butterfly_Valve_.pdf', label: 'catalogue (PDF)' },
  columns: ['End connection','Lining','Size range','Temperature'],
  facets: [{ key: 'end', title: 'End connection', options: ['Wafer','Lugged','Flanged'] }],
  sorts: [{ key: 'model', label: 'Model' }],
  placeholder: 'Search model, e.g. VF-753',
  items: ITEMS,
  brief: ['Max working pressure','Flange drilling','Standards'],
  autoFacets: false,
}

export default function ModelsPage() {
  return <ModelList def={DEF} />
}
