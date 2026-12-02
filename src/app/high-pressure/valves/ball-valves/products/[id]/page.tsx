'use client'

// Single model page: shared hydrogen / high pressure valve template (_shared/HPValveDetail.tsx).
import HPValveDetail from '../../../_shared/HPValveDetail'
import { HP_NEEDLE_VALVE_DATA as DATA } from '../../hooks/hpNeedleValveData'

export default function Page() {
  return (
    <HPValveDetail
      cfg={{
        base: '/high-pressure/valves/ball-valves', data: DATA, noun: "ball valve", category: "High Pressure Ball Valves", categoryId: 'hp-ball-valves',
        seriesLabel: 'Series', configLabel: 'Pattern',
        guide: { k: "New to ball valves?", t: "See how they work and compare the series", d: "An animated cut-away, every series by pressure, and 2-way versus 3-way patterns.", cta: "Ball valves guide" },
      }}
    />
  )
}
