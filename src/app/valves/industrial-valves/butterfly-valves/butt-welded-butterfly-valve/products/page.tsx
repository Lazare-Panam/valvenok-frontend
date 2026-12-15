'use client'

// Cryogenic model list ("View all models"), in the shared model-list design. Rows come from ./items.
import ModelList, { type ListDef } from '../../_bfv/ModelList'
import { ITEMS } from './items'

const DEF: ListDef = {
  title: "Cryogenic Butterfly Valve Models",
  intro: `${ITEMS.length} Value Valves cryogenic butterfly valves for −196 °C service: double eccentric VF-923AL, VF-925AL and VF-926AL, and triple offset VF-875L and VF-876L, with butt welding, lugged and flanged ends. Open any model, then request a quote.`,
  back: { href: '/valves/industrial-valves/butterfly-valves/butt-welded-butterfly-valve', label: 'Cryogenic series overview' },
  catalog: { href: 'https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/ButtWelded_Butterfly_Valve.pdf', label: 'catalogue (PDF)' },
  columns: ['Design','End connection','Size range','Temperature'],
  facets: [{ key: 'design', title: 'Design', options: ['Double Eccentric','Triple Offset'] }],
  sorts: [{ key: 'model', label: 'Model' }, { key: 'size', label: 'Largest size', desc: true }],
  placeholder: 'Search model, e.g. VF-925AL',
  items: ITEMS,
  brief: ['Seat','Temperature','Certifications'],
}

export default function ModelsPage() {
  return <ModelList def={DEF} />
}
