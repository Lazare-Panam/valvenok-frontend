// /hydrogen-cryogenic/industrial-gas/products — the full Youngdo industrial gas model list
// (75 rows, all in the server HTML). The parent page is the selection guide.
import { Box, Typography } from '@mui/material'
import { PageContainer } from "@/src/components/ui";
import { BRAND } from '@/src/theme/brand'
import RangeCopy from '@/src/app/Common/RangeCopy/RangeCopy'
import IGTable from '../IGTable'
import { IG_VALVES, igType } from '../igData'
import { withBar } from '../units'

const SITE = 'https://www.valvenok.com'
const PATH = '/hydrogen-cryogenic/industrial-gas/products'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Youngdo Industrial Gas Cylinder Valve Models',
  numberOfItems: IG_VALVES.length,
  itemListElement: IG_VALVES.map((v, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Product',
      name: `Youngdo ${v.model} ${igType(v)}`,
      sku: v.model,
      mpn: v.model,
      brand: { '@type': 'Brand', name: 'Youngdo' },
      image: v.image,
      url: `${SITE}${PATH}#${v.id}`,
      description: `Industrial gas ${igType(v).toLowerCase()}. Working pressure ${withBar(v.workingPressure)}. Inlet ${v.inletThreads}, outlet ${v.outletThreads}.`,
    },
  })),
}

type Props = { searchParams: Promise<{ type?: string | string[]; ukeu?: string | string[] }> }

// ?type=Acetylene and ?ukeu=1 open the table filtered (links from the type page)
export default async function IndustrialGasProductsPage({ searchParams }: Props) {
  const { type, ukeu } = await searchParams
  return (
    <Box sx={{ bgcolor: BRAND.surface, minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Box sx={{ py: 5, borderBottom: `1px solid ${BRAND.border}`, bgcolor: BRAND.white }}>
        <PageContainer>
          <Typography variant="overline" sx={{ color: BRAND.main, fontWeight: 700, letterSpacing: 2 }}>Youngdo · 75 Models</Typography>
          <Typography variant="h1" fontWeight={800} mb={1} sx={{ color: BRAND.ink }}>Youngdo Industrial Gas Cylinder Valves</Typography>
          <Typography variant="body1" sx={{ maxWidth: 860, color: BRAND.body, mb: 2 }}>
            All 75 Youngdo cylinder, non-return (RPV), acetylene, chlorine / ammonia, tube trailer and piping valves in one
            table, with pressures in bar and the catalogue figure in brackets. Filter by type, by the actual inlet thread, or
            by models that list ISO 10297 or BS 341. For help choosing an outlet standard, see
            the <a href="/hydrogen-cryogenic/industrial-gas" style={{ color: BRAND.hover, fontWeight: 600 }}>industrial gas valve guide</a>.
          </Typography>
          <Typography variant="body2" sx={{ maxWidth: 860, color: BRAND.body, bgcolor: BRAND.surface, border: `1px solid ${BRAND.border}`, borderRadius: 1, p: 2 }}>
            <strong>Cylinder service pressures covered:</strong> working pressures run to 196 bar on the KGS cylinder valves,
            200 bar on BS 341 No.3 / No.4, DIN 477 No.9 and RP1-0325BN models, and 250 bar on NH-02BBN(III) (BS 341 No.2) and
            the YHT-3950NK1 and YHV-28J tube trailer valves. For 230 bar cylinders, NH-02BBN(III) is the only cylinder valve
            listed high enough; no model is listed for 300 bar cylinders. Ask us if you need one.
          </Typography>
        </PageContainer>
      </Box>
      <PageContainer sx={{ py: 4 }}>
        <IGTable key={`${type}-${ukeu}`} initialType={typeof type === 'string' ? type : undefined} initialUkEu={ukeu === '1'} />
      </PageContainer>
      <RangeCopy path="/hydrogen-cryogenic/industrial-gas/products" />
    </Box>
  )
}
