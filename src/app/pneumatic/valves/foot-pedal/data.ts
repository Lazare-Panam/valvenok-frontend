export interface FootPedalDTO {
  partNumber: string
  description: string
  wayType: string
  thread: string
  feature: string
}

export const FOOT_PEDAL_VALVES: FootPedalDTO[] = [
  { partNumber: 'TG23J-08',   description: '3/2 Way Foot Pedal Valve BSP 1/4"',                   wayType: '3/2 Way', thread: 'BSP 1/4"', feature: 'Standard'      },
  { partNumber: 'TG24J-08',   description: '4/2 Way Foot Pedal Valve BSP 1/4"',                   wayType: '4/2 Way', thread: 'BSP 1/4"', feature: 'Standard'      },
  { partNumber: 'TG25J-08',   description: '5/2 Way Foot Pedal Valve BSP 1/4"',                   wayType: '5/2 Way', thread: 'BSP 1/4"', feature: 'Standard'      },
  { partNumber: 'TG25J-08L',  description: '5/2 Way Foot Pedal Valve BSP 1/4" with Lock',         wayType: '5/2 Way', thread: 'BSP 1/4"', feature: 'Lock'          },
  { partNumber: 'TG25J-08G',  description: '5/2 Way Foot Pedal Valve BSP 1/4" with Guard',        wayType: '5/2 Way', thread: 'BSP 1/4"', feature: 'Guard'         },
  { partNumber: 'TG25J-08LG', description: '5/2 Way Foot Pedal Valve BSP 1/4" with Lock & Guard', wayType: '5/2 Way', thread: 'BSP 1/4"', feature: 'Lock & Guard'  },
]

export const FOOT_PEDAL_IMAGE = 'https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/foot-pedal.webp'
