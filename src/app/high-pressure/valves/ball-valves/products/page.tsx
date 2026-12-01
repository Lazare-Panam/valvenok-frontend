'use client'
import { Suspense, useState, useMemo } from 'react'
import PartNumberIndex from "@/src/app/Common/PartNumberIndex"
import { HP_NEEDLE_VALVE_DATA as ALL_MODELS } from '../hooks/hpNeedleValveData'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Box, Typography, Button } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import {
  HP_NEEDLE_VALVE_DATA, HP_NV_DESCRIPTION,
  type HPNeedleValveFilters, EMPTY_HP_FILTERS,
  applyFilters, countBy, type AvailableCountsHP,
} from '../hooks/hpNeedleValveData'
import { HPNVActiveFilters } from '../components/HPNVActiveFilters'
import HPNVTable from '../components/HPNVTable'
import { GroupSiteLinks, groupSitesIn } from '@/src/app/Common/GroupVisitLinks'

const BRAND_GREEN = '#61D649'
const PRIMARY_FONT = '"Inter", "Roboto", "Helvetica", Arial, sans-serif'

const KNOWN_BRANDS = Array.from(new Set(HP_NEEDLE_VALVE_DATA.map(v => v.brand)))

// Static heading, also used as the Suspense fallback so it is server-rendered
// (useSearchParams below makes everything inside Suspense client-only).
function PageHeader() {
  return (
    <Box sx={{ p: 4, borderBottom: '1px solid rgba(0,0,0,0.08)', bgcolor: 'background.paper' }}>
      <Button component={Link} href="/high-pressure/valves/ball-valves" startIcon={<ArrowBackIcon />}
        sx={{ mb: 1, fontWeight: 700, color: 'text.secondary', textTransform: 'capitalize' }}>
        Ball Valves overview
      </Button>
      <Typography variant="h1" fontWeight={800} mb={1} sx={{ color: BRAND_GREEN, fontFamily: PRIMARY_FONT, fontSize: '1.8rem' }}>
        {HP_NV_DESCRIPTION.title} — Products
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ fontFamily: PRIMARY_FONT }}>
        {HP_NEEDLE_VALVE_DATA.length} models across Panam & Hiflux — filter by brand, series, pressure, connection & configuration.
      </Typography>
      <GroupSiteLinks variant="inline" sites={groupSitesIn("Panam & Hiflux")} />
    </Box>
  )
}

function HPNeedleValveProducts() {
  const searchParams = useSearchParams()
  const initialBrand = searchParams.get('brand')
  const [filters, setFilters] = useState<HPNeedleValveFilters>(() => ({
    ...EMPTY_HP_FILTERS,
    brands: initialBrand && KNOWN_BRANDS.includes(initialBrand) ? [initialBrand] : [],
  }))

  const models = useMemo(() => applyFilters(HP_NEEDLE_VALVE_DATA, filters, ''), [filters])

  const availableCounts = useMemo<AvailableCountsHP>(() => ({
    brands:          countBy(applyFilters(HP_NEEDLE_VALVE_DATA, filters, 'brands'),          c => c.brand),
    series:          countBy(applyFilters(HP_NEEDLE_VALVE_DATA, filters, 'series'),          c => c.series),
    pressureRatings: countBy(applyFilters(HP_NEEDLE_VALVE_DATA, filters, 'pressureRatings'), c => c.pressureRating),
    connectionSizes: countBy(applyFilters(HP_NEEDLE_VALVE_DATA, filters, 'connectionSizes'), c => c.connectionSize),
    connectionTypes: countBy(applyFilters(HP_NEEDLE_VALVE_DATA, filters, 'connectionTypes'), c => c.connectionType),
    configurations:  countBy(applyFilters(HP_NEEDLE_VALVE_DATA, filters, 'configurations'),  c => c.configuration),
  }), [filters])

  const activeCount = Object.values(filters).reduce((acc, v) => acc + v.length, 0)

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f8f9fa' }}>
      <PageHeader />

      <Box sx={{ p: { xs: 2, md: 3 }, flex: 1 }}>
        <HPNVActiveFilters filters={filters} setFilters={setFilters} />
        <Typography variant="caption" fontWeight={700} color="text.disabled"
          sx={{ display: 'block', mb: 1, fontFamily: PRIMARY_FONT }}>
          {`${models.length} CONFIGURATIONS`}
        </Typography>
        <HPNVTable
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

export default function HPNeedleValveProductsPage() {
  return (
    <>
      <Suspense fallback={<PageHeader />}>
        <HPNeedleValveProducts />
      </Suspense>
      {/* Outside Suspense: the list reads the URL, so it is browser-only on a pre-built page; this keeps every model link in the HTML */}
      <Box sx={{ bgcolor: '#f8f9fa', px: { xs: 2, md: 3 }, pb: 3 }}>
        <PartNumberIndex links={ALL_MODELS.map(m => ({ href: `/high-pressure/valves/ball-valves/products/${m.id}`, label: m.partNumber }))} />
      </Box>
    </>
  )
}
