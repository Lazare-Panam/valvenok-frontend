// Check valve models: shared high pressure valve model list (same design as needle valves)
import HPValveModelsPage from '../../_shared/HPValveModelsPage'
import { HP_NEEDLE_VALVE_DATA as DATA } from '../hooks/hpNeedleValveData'

export default function Page() {
  return (
    <HPValveModelsPage
      data={DATA}
      table={{
        base: '/high-pressure/valves/check-valves/products', noun: 'Check Valve', category: 'High Pressure Check Valves', categoryId: 'hp-check-valves',
        labels: { series: 'Series', configurations: 'Seal' },
      }}
      title="Check valve models"
      intro={'Hiflux high pressure check valves, 10,000 to 100,000 psi. Ball or O-ring seal, cone & thread, 1/8" to 1". Stops backflow in high pressure lines. Request a quote from our UK team.'}
      overview={{ href: '/high-pressure/valves/check-valves', label: 'Check valves overview' }}
    />
  )
}
