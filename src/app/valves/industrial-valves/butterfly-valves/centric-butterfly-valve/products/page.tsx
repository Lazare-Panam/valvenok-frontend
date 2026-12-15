'use client'

// VF-7 model list ("View all models"), in the shared model-list design. Rows come from ./items.
import ModelList, { type ListDef } from '../../_bfv/ModelList'
import { ITEMS } from './items'

const DEF: ListDef = {
  title: "VF-7 Centric Butterfly Valve Models",
  intro: `${ITEMS.length} sizes of the Value Valves VF-730A centric wafer butterfly valve, 2" to 24", with list prices. Filter by size, open any size for its materials and figures, add it to the basket or request a quote.`,
  back: { href: '/valves/industrial-valves/butterfly-valves/centric-butterfly-valve', label: 'VF-7 series overview' },
  catalog: { href: 'https://pblol2.blob.core.windows.net/valvenok-images/catalogs/value-valves/butterfly-valves/VF-7_A.pdf', label: 'catalogue (PDF)' },
  columns: ['Size','End connection','Rating','Body / disc / seat','Price'],
  facets: [{ key: 'size', title: 'Size', options: Array.from(new Set(ITEMS.map((i) => i.facets.size))) }],
  sorts: [{ key: 'model', label: 'Model' }, { key: 'size', label: 'Size' }, { key: 'price', label: 'Price' }],
  placeholder: 'Search model, e.g. VF-730A-4IN',
  items: ITEMS,
  brief: ['Flange','Stem','Leakage rate'],
  autoFacets: false,
}

export default function ModelsPage() {
  return <ModelList def={DEF} />
}
