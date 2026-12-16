// 2-valve manifolds: shared high pressure valve model list (same design as needle valves).
// Every part number links to its own page (../[id]). The type page is one level up.
import HPValveModelsPage from '@/src/app/high-pressure/valves/_shared/HPValveModelsPage'
import { type HPNeedleValveDTO } from '@/src/app/high-pressure/valves/needle-valves/hooks/hpNeedleValveData'
import { HP_MANIFOLD_DATA } from '../hooks/hpManifoldData'
import { barPsi } from '@/src/app/high-pressure/fittings/_shared/partNames'

// Same columns as the valve tables: Panam, one series, 2-valve pattern
const DATA: HPNeedleValveDTO[] = HP_MANIFOLD_DATA.map(m => ({
  ...m, pressureRating: barPsi(m.pressurePsi), brand: 'Panam', series: '2VM', configuration: '2-valve manifold',
}))

export default function Page() {
  return (
    <HPValveModelsPage
      data={DATA}
      table={{
        base: '/high-pressure/manifolds', noun: '2-Valve Manifold', category: 'High Pressure 2-Valve Manifolds', categoryId: 'hp-manifolds',
        labels: { series: 'Series', configurations: 'Type' }, hide: ['series', 'configurations'],
      }}
      title="2-valve manifold models"
      intro={'Panam 2-valve high pressure manifolds in SS 316: 1,034 bar (15,000 psi) with NPT female ends or 1,379 bar (20,000 psi) with MP cone & thread, 1/4" to 1/2", for gauges and transmitters. Request a quote from our UK team.'}
      overview={{ href: '/high-pressure/manifolds', label: '2-valve manifolds overview' }}
    />
  )
}
