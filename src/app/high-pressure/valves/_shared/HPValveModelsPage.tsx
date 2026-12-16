'use client'
// One model-list page for every high pressure valve type (ball, check, AOV,
// DBB), in the same design as the needle valve models page: header with the
// SEO intro and brand website links, then the shared filter table, then every
// part number as a plain link (outside Suspense, so it is in the HTML).
import { Suspense, useState, useMemo } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Box } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import {
  type HPNeedleValveDTO, type HPNeedleValveFilters, EMPTY_HP_FILTERS,
  applyFilters, countBy, type AvailableCountsHP,
} from '../needle-valves/hooks/hpNeedleValveData'
import HPNVTable, { type HPValveTableConfig } from '../needle-valves/components/HPNVTable'
import PartNumberIndex from '@/src/app/Common/PartNumberIndex'
import { T, textReset } from '@/src/app/Landing/modern/tokens'
import { UI } from '@/src/theme/brand'

const SITES: Record<string, [logo: string, url: string]> = {
  Panam: ['https://pblol2.blob.core.windows.net/valvenok-images/brands/panam-logo.png', 'https://www.panamvalve.com/'],
  Hiflux: ['https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png', 'https://www.hiflux.uk.com/'],
}

export type HPValveModelsProps = {
  data: HPNeedleValveDTO[]
  table: HPValveTableConfig
  title: string                         // H1, e.g. "Ball valve models"
  intro: string                         // SEO description under the H1
  overview: { href: string; label: string }
  /** URL parameter that pre-selects a series/type filter (default 'series') */
  seriesParam?: string
  /** Title and intro for a page opened filtered to one series/type, e.g. ?type=Special Valve */
  bySeries?: Record<string, { title: string; intro: string }>
}

// Title and intro for ?<seriesParam>=X when bySeries has X; the defaults are
// server-rendered (Suspense fallback) and swapped in the browser.
function TitleIntro({ title, intro, seriesParam = 'series', bySeries }: Pick<HPValveModelsProps, 'title' | 'intro' | 'seriesParam' | 'bySeries'>) {
  const sp = useSearchParams()
  const pick = bySeries?.[sp.get(seriesParam) ?? '']
  return <TitleIntroView title={pick?.title ?? title} intro={pick?.intro ?? intro} />
}
function TitleIntroView({ title, intro }: { title: string; intro: string }) {
  return (
    <>
      <Box component="h1" sx={{ m: 0, fontSize: { xs: '2rem', md: '2.7rem' }, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, color: T.ink }}>
        {title}
      </Box>
      <Box component="p" sx={{ m: 0, mt: 1, maxWidth: 680, fontSize: '1rem', lineHeight: 1.6, color: T.body }}>
        {intro}
      </Box>
    </>
  )
}

function Header({ data, title, intro, overview, seriesParam, bySeries }: HPValveModelsProps) {
  const brands = Array.from(new Set(data.map(v => v.brand))).filter(b => SITES[b])
  return (
    <Box sx={{ background: `linear-gradient(120deg, ${UI.tintStrong} 0%, ${UI.white} 55%, #EEF5FF 100%)`, borderBottom: `1px solid ${T.border}` }}>
      <Box sx={{ maxWidth: 1536, mx: 'auto', px: { xs: 2, md: 4 }, py: { xs: 4, md: 5.5 }, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'flex-end' }, gap: 3 }}>
        <Box>
          <Box component={Link} href={overview.href} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mb: 1.5, fontSize: '0.88rem', fontWeight: 700, color: UI.action, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
            <ArrowBackIcon sx={{ fontSize: 17 }} /> {overview.label}
          </Box>
          {bySeries ? (
            <Suspense fallback={<TitleIntroView title={title} intro={intro} />}>
              <TitleIntro title={title} intro={intro} seriesParam={seriesParam} bySeries={bySeries} />
            </Suspense>
          ) : <TitleIntroView title={title} intro={intro} />}
        </Box>
        <Box sx={{ display: 'flex', gap: 1.25, flexWrap: 'wrap' }}>
          {brands.map(n => (
            <Box key={n} component="a" href={SITES[n][1]} target="_blank" rel="noopener" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 1.75, py: 1, borderRadius: 999, bgcolor: UI.white, border: `1px solid ${UI.border}`, textDecoration: 'none', color: UI.ink, fontSize: '0.82rem', fontWeight: 700, '&:hover': { borderColor: UI.action } }}>
              <Box component="img" src={SITES[n][0]} alt={n} sx={{ height: n === 'Panam' ? 22 : 14, maxWidth: 80, objectFit: 'contain' }} />
              website <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

// Only the table reads ?brand= and ?series= (links from the overview pages)
function Models({ data, table, initialBrand, initialSeries, initialPsi, initialPattern, initialConn }: { data: HPNeedleValveDTO[]; table: HPValveTableConfig; initialBrand: string | null; initialSeries: string | null; initialPsi: string | null; initialPattern: string | null; initialConn: string | null }) {
  const [filters, setFilters] = useState<HPNeedleValveFilters>(() => ({
    ...EMPTY_HP_FILTERS,
    brands: initialBrand && data.some(v => v.brand === initialBrand) ? [initialBrand] : [],
    series: initialSeries && data.some(v => v.series === initialSeries) ? [initialSeries] : [],
    // ?pressure=20000 (psi) and ?pattern=Ball Seal, from the type pages
    pressureRatings: initialPsi ? Array.from(new Set(data.filter(v => String(v.pressurePsi) === initialPsi).map(v => v.pressureRating))) : [],
    configurations: initialPattern && data.some(v => v.configuration === initialPattern) ? [initialPattern] : [],
    connectionTypes: initialConn && data.some(v => v.connectionType === initialConn) ? [initialConn] : [],
  }))
  const models = useMemo(() => applyFilters(data, filters, ''), [data, filters])
  const availableCounts = useMemo<AvailableCountsHP>(() => ({
    brands:          countBy(applyFilters(data, filters, 'brands'),          c => c.brand),
    series:          countBy(applyFilters(data, filters, 'series'),          c => c.series),
    pressureRatings: countBy(applyFilters(data, filters, 'pressureRatings'), c => c.pressureRating),
    connectionSizes: countBy(applyFilters(data, filters, 'connectionSizes'), c => c.connectionSize),
    connectionTypes: countBy(applyFilters(data, filters, 'connectionTypes'), c => c.connectionType),
    configurations:  countBy(applyFilters(data, filters, 'configurations'),  c => c.configuration),
  }), [data, filters])
  const activeCount = Object.values(filters).reduce((acc, v) => acc + v.length, 0)
  return (
    <Box sx={{ maxWidth: 1536, mx: 'auto', px: { xs: 2, md: 4 }, pt: { xs: 3, md: 4 } }}>
      <HPNVTable models={models} data={data} config={table} filters={filters} setFilters={setFilters} availableCounts={availableCounts} activeCount={activeCount} />
    </Box>
  )
}

function WithParams({ data, table, seriesParam = 'series' }: { data: HPNeedleValveDTO[]; table: HPValveTableConfig; seriesParam?: string }) {
  const sp = useSearchParams()
  const brand = sp.get('brand'), series = sp.get(seriesParam), psi = sp.get('pressure'), pattern = sp.get('pattern'), conn = sp.get('connection')
  return <Models key={`${brand}-${series}-${psi}-${pattern}-${conn}`} data={data} table={table} initialBrand={brand} initialSeries={series} initialPsi={psi} initialPattern={pattern} initialConn={conn} />
}

export default function HPValveModelsPage(props: HPValveModelsProps) {
  const { data, table, seriesParam } = props
  return (
    <Box sx={{ ...textReset, bgcolor: UI.surface, minHeight: '100vh', pb: { xs: 6, md: 10 } }}>
      <Header {...props} />
      <Suspense fallback={<Box sx={{ minHeight: 480 }} />}>
        <WithParams data={data} table={table} seriesParam={seriesParam} />
      </Suspense>
      {table.detail !== false && <Box sx={{ maxWidth: 1536, mx: 'auto', px: { xs: 2, md: 4 } }}>
        <PartNumberIndex links={data.map(v => ({ href: table.links?.[v.id] ?? `${table.base}/${v.id}`, label: v.partNumber }))} />
      </Box>}
    </Box>
  )
}
