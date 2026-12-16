// /hydrogen-cryogenic/lpg/products — the Youngdo LPG model list. The parent page
// (/hydrogen-cryogenic/lpg) is the type page.
import { Box, Typography } from '@mui/material'
import { PageContainer } from "@/src/components/ui";
import { BRAND } from '@/src/theme/brand'
import RangeCopy from '@/src/app/Common/RangeCopy/RangeCopy'
import LPGTable from '../LPGTable'
import { LPG_VALVES } from '../lpgData'
import { withBar } from '../../industrial-gas/units'

const SITE = 'https://www.valvenok.com'
const PATH = '/hydrogen-cryogenic/lpg/products'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Youngdo LPG Cylinder Valve Models',
  numberOfItems: LPG_VALVES.length,
  itemListElement: LPG_VALVES.map((v, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Product',
      name: `Youngdo ${v.model} LPG ${v.category === 'OPD' ? 'Overfilling Prevention Device' : 'Valve'}`,
      sku: v.model,
      mpn: v.model,
      brand: { '@type': 'Brand', name: 'Youngdo' },
      image: v.image,
      url: `${SITE}${PATH}#${v.id}`,
      description: `${v.category} valve, ${v.series} series. Working pressure ${withBar(v.workingPressure)}. Inlet ${v.inletThreads}, outlet ${v.outletThreads}.`,
    },
  })),
}

type Props = { searchParams: Promise<{ type?: string | string[] }> }

// ?type=OPD opens the table filtered (links from the type page)
export default async function LPGProductsPage({ searchParams }: Props) {
  const type = (await searchParams).type
  return (
    <Box sx={{ bgcolor: BRAND.surface, minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Box sx={{ py: 5, borderBottom: `1px solid ${BRAND.border}`, bgcolor: BRAND.white }}>
        <PageContainer>
          <Typography variant="overline" sx={{ color: BRAND.main, fontWeight: 700, letterSpacing: 2 }}>Youngdo · 20 Models</Typography>
          <Typography variant="h1" fontWeight={800} mb={1} sx={{ color: BRAND.ink }}>LPG Cylinder Valve Models</Typography>
          <Typography variant="body1" sx={{ maxWidth: 820, color: BRAND.body }}>
            Every Youngdo LPG cylinder valve, OPD overfilling prevention device and piping valve we supply: YLC, LP, MT, YBC,
            OPD, YLG and YPC series. Pressures in bar with the catalogue figure in brackets. Approvals are listed per model;
            for help choosing, see the <a href="/hydrogen-cryogenic/lpg" style={{ color: BRAND.hover, fontWeight: 600 }}>LPG valve guide</a>.
          </Typography>
        </PageContainer>
      </Box>
      <PageContainer sx={{ py: 4 }}>
        <LPGTable key={String(type)} initialType={typeof type === 'string' ? type : undefined} />
      </PageContainer>
      <RangeCopy path="/hydrogen-cryogenic/lpg/products" />
    </Box>
  )
}
