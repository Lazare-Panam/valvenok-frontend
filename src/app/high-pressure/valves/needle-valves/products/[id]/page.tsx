'use client'

// Single model page: shared hydrogen / high pressure valve template (_shared/HPValveDetail.tsx).
import HPValveDetail from '../../../_shared/HPValveDetail'
import { HP_NEEDLE_VALVE_DATA as DATA } from '../../hooks/hpNeedleValveData'

export default function Page() {
  return (
    <HPValveDetail
      cfg={{
        base: '/high-pressure/valves/needle-valves', data: DATA, noun: "needle valve", category: "High Pressure Needle Valves", categoryId: 'needle-valves',
        seriesLabel: 'Series', configLabel: 'Pattern',
        guide: { k: "New to needle valves?", t: "See how they work and compare the series", d: "An animated cut-away, every series by pressure, and H70 hydrogen refuelling valves.", cta: "Needle valves guide" },
      }}
    />
  )
}
