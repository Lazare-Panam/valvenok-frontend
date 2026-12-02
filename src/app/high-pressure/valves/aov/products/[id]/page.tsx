'use client'

// Single model page: shared hydrogen / high pressure valve template (_shared/HPValveDetail.tsx).
import HPValveDetail from '../../../_shared/HPValveDetail'
import { HP_NEEDLE_VALVE_DATA as DATA } from '../../hooks/hpNeedleValveData'

export default function Page() {
  return (
    <HPValveDetail
      cfg={{
        base: '/high-pressure/valves/aov', data: DATA, noun: "air operated valve", category: "Air Operated Valves", categoryId: 'hp-aov',
        seriesLabel: 'Type', configLabel: 'Pattern',
        guide: { k: "New to air operated valves?", t: "Compare air operated valves", d: "Normally closed and normally open types, patterns and pressures.", cta: "Air operated valves guide" },
      }}
    />
  )
}
