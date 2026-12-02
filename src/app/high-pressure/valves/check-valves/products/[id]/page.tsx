'use client'

// Single model page: shared hydrogen / high pressure valve template (_shared/HPValveDetail.tsx).
import HPValveDetail from '../../../_shared/HPValveDetail'
import { HP_NEEDLE_VALVE_DATA as DATA } from '../../hooks/hpNeedleValveData'

export default function Page() {
  return (
    <HPValveDetail
      cfg={{
        base: '/high-pressure/valves/check-valves', data: DATA, noun: "check valve", category: "High Pressure Check Valves", categoryId: 'hp-check-valves',
        seriesLabel: 'Series', configLabel: 'Seal',
        guide: { k: "New to check valves?", t: "Compare check valves", d: "Seal types, pressures and connections across the range.", cta: "Check valves guide" },
      }}
    />
  )
}
