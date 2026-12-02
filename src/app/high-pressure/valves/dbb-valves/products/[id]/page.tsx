'use client'

// Single model page: shared hydrogen / high pressure valve template (_shared/HPValveDetail.tsx).
import HPValveDetail from '../../../_shared/HPValveDetail'
import { HP_NEEDLE_VALVE_DATA as DATA } from '../../hooks/hpNeedleValveData'

export default function Page() {
  return (
    <HPValveDetail
      cfg={{
        base: '/high-pressure/valves/dbb-valves', data: DATA, noun: "double block & bleed valve", category: "High Pressure DBB Valves", categoryId: 'hp-dbb-valves',
        seriesLabel: 'Series', configLabel: 'Valve design',
        guide: { k: "New to DBB valves?", t: "Compare double block & bleed valves", d: "Valve designs, pressures and connections across the range.", cta: "DBB valves guide" },
      }}
    />
  )
}
