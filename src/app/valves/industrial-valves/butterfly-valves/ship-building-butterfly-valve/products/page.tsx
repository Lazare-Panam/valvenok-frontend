'use client'

// VF-265A model list ("View all models"), in the shared model-list design. Rows come from ./items.
import ModelList, { type ListDef } from '../../_bfv/ModelList'
import { ITEMS } from './items'

const DEF: ListDef = {
  title: "VF-265A Marine Butterfly Valve Models",
  intro: `The Value Valves VF-265A ship-building butterfly valve in its two pressure series: 0 series rated 10 bar and 6 series rated 16 bar, DN50–DN600, JIS 10K. Open a series for its figures, then request a quote.`,
  back: { href: '/valves/industrial-valves/butterfly-valves/ship-building-butterfly-valve', label: 'VF-265A series overview' },
  catalog: { href: 'https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/Ship-Building_VF-265A.pdf', label: 'catalogue (PDF)' },
  columns: ['Series','Rating','Size range','Class approvals'],
  facets: [{ key: 'rating', title: 'Rating', options: ['10 bar','16 bar'] }],
  sorts: [{ key: 'model', label: 'Model' }],
  placeholder: 'Search, e.g. 16 bar',
  items: ITEMS,
  brief: ['Flange standard','Seat options','Closure test'],
  autoFacets: false,
}

export default function ModelsPage() {
  return <ModelList def={DEF} />
}
