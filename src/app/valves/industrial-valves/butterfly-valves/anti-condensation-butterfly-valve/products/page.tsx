'use client'

// VF-9A Anti-Condensation model list ("View all models"), in the shared model-list design. Rows come from ./items.
import ModelList, { type ListDef } from '../../_bfv/ModelList'
import { ITEMS } from './items'

const DEF: ListDef = {
  title: "VF-9A Anti-Condensation Butterfly Valve Models",
  intro: `${ITEMS.length} Value Valves VF-9A double eccentric models in ANSI 150LB with the anti-condensation jacket option: wafer, lugged and flanged, in soft seat, fire safe and full metal seat. Filter, open any model, then request a quote.`,
  back: { href: '/valves/industrial-valves/butterfly-valves/anti-condensation-butterfly-valve', label: 'VF-9A Anti-Condensation series overview' },
  catalog: { href: 'https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/Anti_Condensation_Butterfly_Valves.pdf', label: 'catalogue (PDF)' },
  columns: ['End connection','Seat','Size range','Temperature'],
  facets: [{ key: 'end', title: 'End connection', options: ['Wafer','Lugged','Flanged'] }, { key: 'seat', title: 'Seat', options: ['Soft seat','Fire safe metal + PTFE','Full metal seat'] }],
  sorts: [{ key: 'model', label: 'Model' }],
  placeholder: 'Search model, e.g. VF-913A',
  items: ITEMS,
  brief: ['Seat','Temperature','Certifications'],
}

export default function ModelsPage() {
  return <ModelList def={DEF} />
}
