'use client'

// Tubing models: every tube in one filterable table (Tubings overview › View all models),
// in the same style as the sanitary fittings model lists. Each part number opens
// its own page (/high-pressure/tubing/products/[id], shared TubingDetail template).

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Box } from '@mui/material'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import PartNumberIndex from '@/src/app/Common/PartNumberIndex'
import { groupSite } from '@/src/app/Common/group'
import { T, textReset } from '@/src/app/Landing/modern/tokens'
import { TUBING_DATA } from '../components/data'
import TubingModelTable, { EMPTY_TUBE_FILTERS, tubeHref, type TubeFilters } from '../components/TubingModelTable'

const LOGOS = [
  { name: 'Panam', src: 'https://pblol2.blob.core.windows.net/valvenok-images/brands/panam-logo.png', h: 30 },
  { name: 'Hiflux', src: 'https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png', h: 18 },
]
const MATERIAL_COUNT = new Set(TUBING_DATA.map(t => t.material)).size

// Rendered outside the Suspense boundary so the H1 and intro are in the HTML
function Header() {
  const sites = [groupSite('Panam Valves'), groupSite('Hiflux UK')]
  return (
    <Box sx={{ background: 'linear-gradient(120deg, #EEF9EA 0%, #FFFFFF 55%, #EEF5FF 100%)', borderBottom: `1px solid ${T.border}` }}>
      <Box sx={{ maxWidth: 1400, mx: 'auto', px: { xs: 2, md: 4 }, py: { xs: 4, md: 5.5 }, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'flex-end' }, gap: 3 }}>
        <Box>
          <Box component={Link} href="/fittings-tubing/tubing" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mb: 1.5, fontSize: '0.88rem', fontWeight: 700, color: T.greenDark, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
            <ArrowBackIcon sx={{ fontSize: 17 }} /> Tubing overview
          </Box>
          <Box component="h1" sx={{ m: 0, fontSize: { xs: '2rem', md: '2.7rem' }, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, color: T.ink }}>
            Seamless tubing models
          </Box>
          <Box component="p" sx={{ m: 0, mt: 1, maxWidth: 700, fontSize: '1rem', lineHeight: 1.6, color: T.body }}>
            {TUBING_DATA.length} seamless tubes from Panam and Hiflux in {MATERIAL_COUNT} materials: SS 316, Monel, copper, duplex and super duplex, Inconel 625 and 825, 6Mo and Hastelloy, in standard and high pressure ratings, imperial and metric sizes. Filter by material, outer diameter or wall, then open a part for its full specification or a quote.
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 2.5, rowGap: 0.75, mt: 1.75, fontSize: '0.85rem' }}>
            {sites.map(s => (
              <Box key={s.url} component="a" href={s.url} target="_blank" rel="noopener" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, color: T.greenDark, fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                {s.name} website <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} />
              </Box>
            ))}
            <Box component={Link} href="/high-pressure/tubing/tube-supports" sx={{ color: T.greenDark, fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
              Hiflux tube supports
            </Box>
          </Box>
        </Box>
        <Box sx={{ alignSelf: { xs: 'flex-start', md: 'auto' }, display: 'inline-flex', alignItems: 'center', gap: 2, px: 2, py: 1.1, borderRadius: 999, bgcolor: '#fff', border: `1px solid ${T.border}` }}>
          {LOGOS.map(l => <Box key={l.name} component="img" src={l.src} alt={l.name} sx={{ height: l.h, width: 'auto', mixBlendMode: 'multiply' }} />)}
        </Box>
      </Box>
    </Box>
  )
}

// ?material=Copper, ?type=high-pressure|standard, ?unit=metric|imperial and ?brand=Panam|Hiflux open the table already filtered
function Products({ sp }: { sp: URLSearchParams }) {
  const fromUrl = (): TubeFilters => {
    const m = sp.get('material')
    const material = m ? TUBING_DATA.find(t => t.material.toLowerCase().startsWith(m.toLowerCase()))?.material : undefined
    const type = sp.get('type')
    const unit = sp.get('unit')
    const brand = TUBING_DATA.find(t => t.brand.toLowerCase() === (sp.get('brand') ?? '').toLowerCase())?.brand
    return {
      ...EMPTY_TUBE_FILTERS,
      brands: brand ? [brand] : [],
      materials: material ? [material] : [],
      types: type === 'high-pressure' ? ['High pressure'] : type === 'standard' ? ['Standard'] : [],
      units: unit === 'metric' ? ['Metric'] : unit === 'imperial' ? ['Imperial'] : [],
    }
  }
  const [filters, setFilters] = useState<TubeFilters>(fromUrl)
  return (
    <Box sx={{ maxWidth: 1400, mx: 'auto', px: { xs: 2, md: 4 }, pt: { xs: 3, md: 4 } }}>
      <TubingModelTable data={TUBING_DATA} filters={filters} setFilters={setFilters} />
    </Box>
  )
}

function WithParams() {
  const sp = useSearchParams()
  return <Products key={sp.toString()} sp={new URLSearchParams(sp.toString())} />
}

export default function TubingModelsPage() {
  return (
    <Box sx={{ ...textReset, bgcolor: '#F7FAF7', minHeight: '100vh', pb: { xs: 6, md: 10 } }}>
      <Header />
      <Suspense fallback={<Box sx={{ minHeight: 480 }} />}>
        <WithParams />
      </Suspense>
      {/* Outside Suspense so every part link is in the pre-built HTML */}
      <Box sx={{ maxWidth: 1400, mx: 'auto', px: { xs: 2, md: 4 } }}>
        <PartNumberIndex links={TUBING_DATA.map(t => ({ href: tubeHref(t), label: t.partNumber }))} />
      </Box>
    </Box>
  )
}
