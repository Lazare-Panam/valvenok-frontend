// 2-valve manifolds: shared high pressure valve model list (same design as needle valves).
// No product pages yet, so the table has no links (quote only).
import HPValveModelsPage from '@/src/app/high-pressure/valves/_shared/HPValveModelsPage'
import { type HPNeedleValveDTO } from '@/src/app/high-pressure/valves/needle-valves/hooks/hpNeedleValveData'
import { HP_MANIFOLD_DATA } from './hooks/hpManifoldData'

// Same columns as the valve tables: Panam, one series, 2-valve pattern
const DATA: HPNeedleValveDTO[] = HP_MANIFOLD_DATA.map(m => ({
  ...m, brand: 'Panam', series: '2VM', configuration: '2-valve manifold',
}))

export default function Page() {
  return (
    <HPValveModelsPage
      data={DATA}
      table={{
        base: '/high-pressure/manifolds', noun: '2-Valve Manifold', category: 'High Pressure 2-Valve Manifolds', categoryId: 'hp-manifolds',
        labels: { series: 'Series', configurations: 'Type' }, detail: false, hide: ['series', 'configurations'],
      }}
      title="2-valve manifold models"
      intro={'Panam 2-valve high pressure manifolds in SS316, 15,000 and 20,000 psi. NPT or MP cone & thread, 1/4" to 1/2", for gauges and transmitters. Request a quote from our UK team.'}
      overview={{ href: '/hydrogen-cryogenic/valves', label: 'Hydrogen valves overview' }}
    />
  )
}
