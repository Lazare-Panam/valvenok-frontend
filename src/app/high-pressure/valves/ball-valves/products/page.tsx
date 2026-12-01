// Ball valve models: shared high pressure valve model list (same design as needle valves)
import HPValveModelsPage from '../../_shared/HPValveModelsPage'
import { HP_NEEDLE_VALVE_DATA as DATA } from '../hooks/hpNeedleValveData'

export default function Page() {
  return (
    <HPValveModelsPage
      data={DATA}
      table={{
        base: '/high-pressure/valves/ball-valves/products', noun: 'Ball Valve', category: 'High Pressure Ball Valves', categoryId: 'hp-ball-valves',
        labels: { series: 'Series', configurations: 'Pattern' },
      }}
      title="Ball valve models"
      intro={'Panam and Hiflux high pressure ball valves, 10,000 to 60,000 psi. Quarter-turn, 2-way and 3-way, for high pressure gas lines. Request a quote from our UK team.'}
      overview={{ href: '/high-pressure/valves/ball-valves', label: 'Ball valves overview' }}
    />
  )
}
