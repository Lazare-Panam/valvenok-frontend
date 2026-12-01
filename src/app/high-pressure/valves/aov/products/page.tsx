// Air operated valve models: shared high pressure valve model list (same design as needle valves)
import HPValveModelsPage from '../../_shared/HPValveModelsPage'
import { HP_NEEDLE_VALVE_DATA as DATA } from '../hooks/hpNeedleValveData'

export default function Page() {
  return (
    <HPValveModelsPage
      data={DATA}
      table={{
        base: '/high-pressure/valves/aov/products', noun: 'Air Operated Valve', category: 'Air Operated Valves', categoryId: 'hp-aov',
        labels: { series: 'Type', configurations: 'Pattern' },
      }}
      title="Air operated valve models"
      intro={'High pressure air operated valves from Hiflux, rated 10,000 to 60,000 psi. Normally closed or open, cone & thread, 1/8" to 9/16". Request a quote from our UK team.'}
      overview={{ href: '/high-pressure/valves/aov', label: 'Air operated valves overview' }}
    />
  )
}
