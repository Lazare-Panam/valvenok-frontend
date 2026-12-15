'use client'

// VF-3 model list ("View all models"), in the shared model-list design. Rows come from ./items.
import ModelList, { type ListDef } from '../../_bfv/ModelList'
import { ITEMS } from './items'

const DEF: ListDef = {
  title: "VF-3 Butterfly Damper Valve Models",
  intro: `Value Valves VF-3 butterfly damper valves listed for quotation: double eccentric VF-387 with PTFE seat, and triple eccentric VF-396 and VF-397 with metal seat to 1093 °C. Open a model for its figures, then request a quote.`,
  back: { href: '/valves/industrial-valves/butterfly-valves/damper-butterfly-valve', label: 'VF-3 series overview' },
  catalog: { href: 'https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/Damper_Valve_VF-3.pdf', label: 'catalogue (PDF)' },
  columns: ['Design','End connection','Size range','Leakage'],
  facets: [{ key: 'design', title: 'Design', options: ['Double Eccentric','Triple Eccentric'] }],
  sorts: [{ key: 'model', label: 'Model' }],
  placeholder: 'Search model, e.g. VF-396',
  items: ITEMS,
  brief: ['Seat','Temperature','Max shutoff pressure'],
  autoFacets: false,
}

export default function ModelsPage() {
  return <ModelList def={DEF} />
}
