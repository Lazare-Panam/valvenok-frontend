// DBB valve models: shared high pressure valve model list (same design as needle valves)
import HPValveModelsPage from '../../_shared/HPValveModelsPage'
import { HP_NEEDLE_VALVE_DATA as DATA } from '../hooks/hpNeedleValveData'

export default function Page() {
  return (
    <HPValveModelsPage
      data={DATA}
      table={{
        base: '/high-pressure/valves/dbb-valves/products', noun: 'Double Block & Bleed Valve', category: 'High Pressure DBB Valves', categoryId: 'hp-dbb-valves',
        labels: { series: 'Series', configurations: 'Valve design' },
      }}
      title="DBB valve models"
      intro={'Panam high pressure double block and bleed valves, up to 20,000 psi. Ball-needle-ball or needle-needle, MP cone & thread or NPT. Request a quote from our UK team.'}
      overview={{ href: '/high-pressure/valves/dbb-valves', label: 'DBB valves overview' }}
    />
  )
}
