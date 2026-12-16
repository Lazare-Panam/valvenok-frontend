'use client'

// High pressure tubing models (Hydrogen & High Pressure › Tubing): the high pressure rows of the
// shared tubing data in the shared tubing model table (same as /fittings-tubing/tubing/products,
// filtered to high pressure tube). Each part number opens its own page ([id]).
import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Box } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import PartNumberIndex from '@/src/app/Common/PartNumberIndex'
import { T, textReset } from '@/src/app/Landing/modern/tokens'
import { UI } from '@/src/theme/brand'
import { materialsFrom } from '@/src/app/fittings-tubing/tubing/components/tubeTypes'
import { TUBING_DATA } from '@/src/app/fittings-tubing/tubing/components/data'
import TubingModelTable, { EMPTY_TUBE_FILTERS, pressureLabel, tubeHref, type TubeFilters } from '@/src/app/fittings-tubing/tubing/components/TubingModelTable'

const HP = TUBING_DATA.filter(t => t.productType === 'High Pressure Tubing')
const SITES = [{ name: 'Panam Valves', url: 'https://www.panamvalve.com/' }, { name: 'Hiflux UK', url: 'https://www.hiflux.uk.com/' }]

function Header() {
  return (
    <Box sx={{ background: `linear-gradient(120deg, ${UI.tintStrong} 0%, ${UI.white} 55%, #EEF5FF 100%)`, borderBottom: `1px solid ${T.border}` }}>
      <Box sx={{ maxWidth: 1536, mx: 'auto', px: { xs: 2, md: 4 }, py: { xs: 4, md: 5.5 } }}>
        <Box component={Link} href="/high-pressure/tubing/high-pressure-tubing" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mb: 1.5, fontSize: '0.88rem', fontWeight: 700, color: T.greenDark, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
          <ArrowBackIcon sx={{ fontSize: 17 }} /> High pressure tubing overview
        </Box>
        <Box component="h1" sx={{ m: 0, fontSize: { xs: '2rem', md: '2.7rem' }, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, color: T.ink }}>
          High pressure tubing models
        </Box>
        <Box component="p" sx={{ m: 0, mt: 1, maxWidth: 720, fontSize: '1rem', lineHeight: 1.6, color: T.body }}>
          {HP.length} seamless high pressure tubes: Panam in 12 materials up to 828 <span className="nocap">bar</span> (12,000 <span className="nocap">psi</span>) and Hiflux STS 316 cold-formed tube up to 10,342 <span className="nocap">bar</span> (150,000 <span className="nocap">psi</span>). Filter by brand, material, outer diameter or wall, then open a part for its full specification or a quote.
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 2.5, rowGap: 0.75, mt: 1.75, fontSize: '0.85rem' }}>
          {SITES.map(s => (
            <Box key={s.url} component="a" href={s.url} target="_blank" rel="noopener" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, color: T.greenDark, fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
              {s.name} website <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} />
            </Box>
          ))}
          <Box component={Link} href="/fittings-tubing/tubing/products" sx={{ color: T.greenDark, fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Standard tubing</Box>
          <Box component={Link} href="/high-pressure/tubing/tube-supports" sx={{ color: T.greenDark, fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Hiflux tube supports</Box>
        </Box>
      </Box>
    </Box>
  )
}

// ?brand=Panam|Hiflux, ?material=Monel,Inconel and ?pressure=20000 (psi) open the table already filtered
function Products({ sp }: { sp: URLSearchParams }) {
  const b = HP.find(t => t.brand.toLowerCase() === (sp.get('brand') ?? '').toLowerCase())?.brand
  const at = HP.find(t => String(t.workingPressurePsi) === sp.get('pressure'))
  const [filters, setFilters] = useState<TubeFilters>({ ...EMPTY_TUBE_FILTERS, brands: b ? [b] : [], materials: materialsFrom(sp.get('material'), HP), pressures: at ? [pressureLabel(at)] : [] })
  return (
    <Box sx={{ maxWidth: 1536, mx: 'auto', px: { xs: 2, md: 4 }, pt: { xs: 3, md: 4 } }}>
      <TubingModelTable data={HP} filters={filters} setFilters={setFilters} />
    </Box>
  )
}

function WithParams() {
  const sp = useSearchParams()
  return <Products key={sp.toString()} sp={new URLSearchParams(sp.toString())} />
}

export default function HighPressureTubingModels() {
  return (
    <Box sx={{ ...textReset, bgcolor: UI.surface, minHeight: '100vh', pb: { xs: 6, md: 10 } }}>
      <Header />
      <Suspense fallback={<Box sx={{ minHeight: 480 }} />}>
        <WithParams />
      </Suspense>
      <Box sx={{ maxWidth: 1536, mx: 'auto', px: { xs: 2, md: 4 } }}>
        <PartNumberIndex links={HP.map(t => ({ href: tubeHref(t), label: t.partNumber }))} />
      </Box>
    </Box>
  )
}
