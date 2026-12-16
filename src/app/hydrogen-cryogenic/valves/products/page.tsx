// Hiflux high pressure valve range: every type on one list (?type= pre-filters it,
// e.g. Special Valve from the menu). Same design as the needle valve models page.
// Rows are catalogue lines without part numbers; each has its own page at ./[id] (quote only),
// safety valves under ../safety-valves/products. The list canonicalises to hiflux.uk.com (layout.tsx).
import HPValveModelsPage from '@/src/app/high-pressure/valves/_shared/HPValveModelsPage'
import { type HPNeedleValveDTO } from '@/src/app/high-pressure/valves/needle-valves/hooks/hpNeedleValveData'
import { HIFLUX_VALVES } from './hifluxValves'
import { VALVE_LINKS } from './parts'

const DATA: HPNeedleValveDTO[] = HIFLUX_VALVES.map(v => ({
  id: v.id, partNumber: v.name, brand: 'Hiflux', series: v.type,
  pressureRating: v.pressureLabel, pressurePsi: v.pressurePsi, material: '',
  connectionSize: '', connectionType: v.connectionType, configuration: '',
  imageUrl: v.image, description: v.description,
}))

export default function Page() {
  return (
    <HPValveModelsPage
      data={DATA}
      table={{
        base: '/hydrogen-cryogenic/valves/products', noun: 'High Pressure Valve', category: 'Hiflux High Pressure Valves', categoryId: 'hiflux-hp-valves',
        labels: { series: 'Type', configurations: 'Pattern' }, links: VALVE_LINKS, plainNames: true, hide: ['size', 'configurations'],
      }}
      title="Hiflux high pressure valve models"
      intro="Hiflux high pressure check, needle, ball, air operated, safety and special valves, rated up to 150,000 psi. Filter by type and pressure, then request a quote from our UK team."
      overview={{ href: '/high-pressure/valves', label: 'Hydrogen valves overview' }}
      seriesParam="type"
      bySeries={{
        'Special Valve': {
          title: 'Special valve models',
          intro: 'Hiflux high pressure special valves: control, bleed, wellhead gauge, high temperature and 20,000 psi double block and bleed valves. Request a quote from our UK team.',
        },
      }}
    />
  )
}
