'use client'

// VF-9A model list ("View all models"), in the shared model-list design. Rows come from ./items.
import ModelList, { type ListDef } from '../../_bfv/ModelList'
import { ITEMS } from './items'

const DEF: ListDef = {
  title: "VF-9A Double Eccentric Butterfly Valve Models",
  intro: `${ITEMS.length} sizes of the Value Valves VF-910A double eccentric wafer butterfly valve, 2" to 12", CF8M body and disc with PTFE seat, with list prices. Open any size for its figures, add it to the basket or request a quote.`,
  back: { href: '/valves/industrial-valves/butterfly-valves/double-eccentric-butterfly-valve', label: 'VF-9A series overview' },
  catalog: { href: 'https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/High-Performance__VF-9A.pdf', label: 'catalogue (PDF)' },
  columns: ['Size','End connection','Rating','Body / seat','Price'],
  facets: [{ key: 'size', title: 'Size', options: Array.from(new Set(ITEMS.map((i) => i.facets.size))) }],
  sorts: [{ key: 'model', label: 'Model' }, { key: 'size', label: 'Size' }, { key: 'price', label: 'Price' }],
  placeholder: 'Search model, e.g. VF-910A-4IN',
  items: ITEMS,
  brief: ['Flange','Stem','Yoke'],
  autoFacets: false,
}

export default function ModelsPage() {
  return <ModelList def={DEF} />
}
