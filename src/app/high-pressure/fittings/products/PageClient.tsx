'use client'
import { Suspense, useState, useMemo } from 'react'
import PartNumberIndex from "@/src/app/Common/PartNumberIndex"
import { HP_FITTINGS_DATA as ALL_MODELS } from '../hooks/hpAllFittingsData'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Box, Typography, Button } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import {
  HP_FITTINGS_DATA, HP_FITTINGS_DESCRIPTION,
  type FittingFilters, EMPTY_FITTING_FILTERS,
  applyFilters, countBy, type AvailableCounts,
} from '../hooks/hpAllFittingsData'
import { FittingsActiveFilters } from '../components/FittingsActiveFilters'
import FittingsTable from '../components/FittingsTable'
import { GroupSiteLinks, groupSitesIn } from '@/src/app/Common/GroupVisitLinks'

const BRAND_GREEN = '#61D649'
const PRIMARY_FONT = '"Inter", "Roboto", "Helvetica", Arial, sans-serif'
const VALID_BRANDS = ['Panam', 'Hiflux']

// Static heading, also used as the Suspense fallback so it is server-rendered
// (useSearchParams below makes everything inside Suspense client-only).
function PageHeader() {
  return (
    <Box sx={{ p: 4, borderBottom: '1px solid rgba(0,0,0,0.08)', bgcolor: 'background.paper' }}>
      <Button component={Link} href="/high-pressure/fittings" startIcon={<ArrowBackIcon />}
        sx={{ mb: 1, fontWeight: 700, color: 'text.secondary', textTransform: 'capitalize' }}>
        Fittings overview
      </Button>
      <Typography variant="h1" fontWeight={800} mb={1} sx={{ color: "text.primary", fontFamily: PRIMARY_FONT, fontSize: '1.8rem' }}>
        {HP_FITTINGS_DESCRIPTION.title} — Products
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ fontFamily: PRIMARY_FONT }}>
        {'High pressure and hydrogen fittings in 316 stainless, up to 150,000 psi. Panam and Hiflux elbows, tees, unions and adapters, 1/8" to 1". UK stock.'}
      </Typography>
      <GroupSiteLinks variant="inline" sites={groupSitesIn("Panam & Hiflux")} />
    </Box>
  )
}

function HPFittingsProductsInner() {
  const searchParams = useSearchParams()
  const brandParam = searchParams.get('brand')
  // ?type=Tee,Cross from the type page and product guides
  const types = (searchParams.get('type') ?? '').split(',').filter((t) => HP_FITTINGS_DATA.some((r) => r.fittingType === t))
  const [filters, setFilters] = useState<FittingFilters>({
    ...EMPTY_FITTING_FILTERS,
    brands: brandParam && VALID_BRANDS.includes(brandParam) ? [brandParam] : [],
    fittingTypes: types,
  })

  const models = useMemo(() => applyFilters(HP_FITTINGS_DATA, filters, ''), [filters])

  const availableCounts = useMemo<AvailableCounts>(() => ({
    brands:          countBy(applyFilters(HP_FITTINGS_DATA, filters, 'brands'),          c => c.brand),
    fittingTypes:    countBy(applyFilters(HP_FITTINGS_DATA, filters, 'fittingTypes'),    c => c.fittingType),
    pressureRatings: countBy(applyFilters(HP_FITTINGS_DATA, filters, 'pressureRatings'), c => c.pressureRating),
    sizes:           countBy(applyFilters(HP_FITTINGS_DATA, filters, 'sizes'),           c => c.p1Size),
    materials:       countBy(applyFilters(HP_FITTINGS_DATA, filters, 'materials'),       c => c.material),
  }), [filters])

  const activeCount = Object.values(filters).reduce((acc, v) => acc + v.length, 0)

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f8f9fa' }}>
      <PageHeader />

      <Box sx={{ p: { xs: 2, md: 3 }, flex: 1 }}>
        <FittingsActiveFilters filters={filters} setFilters={setFilters} />
        <Typography variant="caption" fontWeight={700} color="text.disabled"
          sx={{ display: 'block', mb: 1, fontFamily: PRIMARY_FONT }}>
          {`${models.length} CONFIGURATIONS`}
        </Typography>
        <FittingsTable
          models={models}
          filters={filters}
          setFilters={setFilters}
          availableCounts={availableCounts}
          activeCount={activeCount}
        />
      </Box>
    </Box>
  )
}

export default function HPFittingsProductsPage() {
  return (
    <>
      <Suspense fallback={<PageHeader />}>
        <HPFittingsProductsInner />
      </Suspense>
      {/* Outside Suspense: the list reads the URL, so it is browser-only on a pre-built page; this keeps every model link in the HTML */}
      <Box sx={{ bgcolor: '#f8f9fa', px: { xs: 2, md: 3 }, pb: 3 }}>
        <PartNumberIndex links={ALL_MODELS.map(m => ({ href: `/high-pressure/fittings/products/${m.id}`, label: m.partNumber }))} />
      </Box>
    </>
  )
}
