'use client'
import { useState, useMemo } from 'react'
import {
  Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, Collapse, Chip, Typography, Stack, IconButton, Button,
  Accordion, AccordionSummary, AccordionDetails, FormGroup, FormControlLabel,
  Checkbox, Drawer, useMediaQuery,
} from '@mui/material'
import { alpha } from '@mui/material/styles'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import FilterListIcon from '@mui/icons-material/FilterList'
import RFQModal from '@/src/app/Common/RFQCard/RFQModal'
import { ProductForRFQ } from '@/src/app/Common/RFQCard/RequestForQuoteCard'
import { GroupSiteLinks, groupSitesIn } from '@/src/app/Common/GroupVisitLinks'

const HIFLUX_LOGO = 'https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png'
const ACCENT = '#61D649'
const PRIMARY_FONT = '"Inter", "Roboto", "Helvetica", Arial, sans-serif'

const PRESSURE_RANGES = [
  { label: 'All Pressures', min: 0, max: Infinity },
  { label: 'Medium (1,379 bar / 20,000 psi)', min: 0, max: 25000 },
  { label: 'High (to 4,137 bar / 60,000 psi)', min: 25000, max: 70000 },
  { label: 'Ultra High (6,895 bar / 100,000 psi)', min: 70000, max: Infinity },
]

const PRODUCT_TYPES = ['Tube', 'Nipple', 'Tooling Set', 'Tube Support']

interface HifluxTubing {
  id: string
  name: string
  type: string
  pressurePsi: number
  pressureLabel: string
  description: string
  image: string
}

const PRODUCTS: HifluxTubing[] = [
  { id: 'tube-ultra-100k', name: 'High Pressure Tube - Ultra Pressure', type: 'Tube', pressurePsi: 100000, pressureLabel: '6,895 bar (100,000 psi)', description: 'Ultra high pressure tube rated to 100,000 psi for extreme applications.', image: 'https://pblol2.blob.core.windows.net/hiflux/updated%20images/lok/hiflux_tube.png' },
  { id: 'tube-high-60k', name: 'High Pressure Tube - High Pressure', type: 'Tube', pressurePsi: 60000, pressureLabel: '4,137 bar (60,000 psi)', description: 'High pressure tube rated to 60,000 psi for industrial systems.', image: 'https://pblol2.blob.core.windows.net/hiflux/updated%20images/lok/hiflux_tube.png' },
  { id: 'tube-high-30k', name: 'High Pressure Tube - High Pressure', type: 'Tube', pressurePsi: 30000, pressureLabel: '2,068 bar (30,000 psi)', description: 'High pressure tube rated to 30,000 psi.', image: 'https://pblol2.blob.core.windows.net/hiflux/updated%20images/lok/hiflux_tube.png' },
  { id: 'tube-med-20k', name: 'High Pressure Tube - Medium Pressure', type: 'Tube', pressurePsi: 20000, pressureLabel: '1,379 bar (20,000 psi)', description: 'Medium pressure tube rated to 20,000 psi for standard high-pressure systems.', image: 'https://pblol2.blob.core.windows.net/hiflux/updated%20images/lok/hiflux_tube.png' },
  { id: 'nip-ultra-100k', name: 'High Pressure Nipple - Ultra High Pressure', type: 'Nipple', pressurePsi: 100000, pressureLabel: '6,895 bar (100,000 psi)', description: 'Ultra high pressure nipple rated to 100,000 psi.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/nibul.png' },
  { id: 'nip-high-60k', name: 'High Pressure Nipple - High Pressure', type: 'Nipple', pressurePsi: 60000, pressureLabel: '4,137 bar (60,000 psi)', description: 'High pressure nipple rated to 60,000 psi.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/nibul.png' },
  { id: 'nip-high-30k', name: 'High Pressure Nipple - High Pressure', type: 'Nipple', pressurePsi: 30000, pressureLabel: '2,068 bar (30,000 psi)', description: 'High pressure nipple rated to 30,000 psi.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/nibul.png' },
  { id: 'nip-med-20k', name: 'High Pressure Nipple - Medium Pressure', type: 'Nipple', pressurePsi: 20000, pressureLabel: '1,379 bar (20,000 psi)', description: 'Medium pressure nipple rated to 20,000 psi.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/nibul.png' },
  { id: 'tool-guide-bushing', name: 'Tooling Set - Threading Tool Guide Bushing', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'Threading tool guide bushing for high pressure tube preparation and assembly.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'tool-hss-dies', name: 'Tooling Set - HSS Ground Threading Tool Dies', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'HSS ground threading tool dies for precision high pressure tube threading.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'tool-spare-cutter', name: 'High Pressure Tooling Set - Spare Cutter', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'Spare cutter for high pressure tube cutting tooling sets.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'tool-spare-collet', name: 'High Pressure Tooling Set - Spare Collet', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'Spare collet for high pressure tube tooling sets.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'tool-reseating', name: 'High Pressure Tooling Set - Reseating Tool', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'Reseating tool for restoring high pressure tube and fitting seats.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'tool-threading', name: 'High Pressure Tooling Set - Threading Tool', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'Threading tool for high pressure tube end preparation.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'tool-coning', name: 'High Pressure Tooling Set - Coning Tool', type: 'Tooling Set', pressurePsi: 0, pressureLabel: 'N/A', description: 'Coning tool for forming the cone on high pressure tube ends before threading.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tooling.png' },
  { id: 'sup-3line', name: 'High Pressure Tube Support - 3 Line', type: 'Tube Support', pressurePsi: 0, pressureLabel: 'N/A', description: '3-line tube support clamp for securing multiple high pressure tube runs.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube-support.png' },
  { id: 'sup-2line', name: 'High Pressure Tube Support - 2 Line', type: 'Tube Support', pressurePsi: 0, pressureLabel: 'N/A', description: '2-line tube support clamp for securing dual high pressure tube runs.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube-support.png' },
  { id: 'sup-1line', name: 'High Pressure Tube Support - 1 Line', type: 'Tube Support', pressurePsi: 0, pressureLabel: 'N/A', description: 'Single line tube support clamp for securing individual high pressure tubes.', image: 'https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube-support.png' },
]

function HifluxRow({ row }: { row: HifluxTubing }) {
  const [open, setOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  const rfqProduct: ProductForRFQ = {
    id: row.id,
    name: row.name,
    brand: 'Hiflux',
    category: 'High Pressure Tubing & Tooling',
    categoryId: 'high-pressure-tubing',
    subCategory: row.type,
    thumbnail: row.image,
    description: row.description,
    keySpecs: [
      { label: 'Type', value: row.type },
      { label: 'Max Pressure', value: row.pressureLabel },
    ],
    variantInfo: { count: 1, sizeRange: row.pressureLabel },
  }

  const headerSx = {
    bgcolor: alpha(ACCENT, 0.04),
    borderBottom: `2px solid ${ACCENT}`,
    fontWeight: 700,
    fontSize: '0.72rem',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    fontFamily: PRIMARY_FONT,
  }

  return (
    <>
      <TableRow
        hover
        onClick={() => setOpen(o => !o)}
        sx={{
          cursor: 'pointer',
          bgcolor: open ? alpha(ACCENT, 0.04) : 'inherit',
          '&:hover': { bgcolor: `${alpha(ACCENT, 0.03)} !important` },
        }}
      >
        <TableCell sx={{ width: 40, py: 1 }}>
          <IconButton size="small" onClick={e => { e.stopPropagation(); setOpen(o => !o) }}>
            {open ? <KeyboardArrowUpIcon fontSize="small" /> : <KeyboardArrowDownIcon fontSize="small" />}
          </IconButton>
        </TableCell>
        <TableCell sx={{ fontWeight: 700, fontSize: '0.82rem', py: 1, fontFamily: PRIMARY_FONT }}>{row.name}</TableCell>
        <TableCell sx={{ py: 1 }}>
          <Chip label={row.type} size="small" variant="outlined" sx={{ fontSize: '0.65rem', fontWeight: 700, borderColor: ACCENT, color: ACCENT }} />
        </TableCell>
        <TableCell sx={{ py: 1, fontSize: '0.82rem', fontFamily: PRIMARY_FONT }}>{row.pressureLabel}</TableCell>
        <TableCell sx={{ py: 1 }}>
          <Button
            size="small"
            variant="contained"
            onClick={e => { e.stopPropagation(); setModalOpen(true) }}
            sx={{
              fontSize: '0.7rem', fontWeight: 700, py: 0.5, px: 1.5,
              borderRadius: '4px', textTransform: 'capitalize', whiteSpace: 'nowrap',
              bgcolor: ACCENT, color: '#fff', boxShadow: 'none',
              '&:hover': { bgcolor: '#4ab534', boxShadow: 'none' },
            }}
          >
            Request Quote
          </Button>
        </TableCell>
      </TableRow>

      {open && (
        <TableRow>
          <TableCell colSpan={5} sx={{ p: 0, borderBottom: 'none' }}>
            <Collapse in unmountOnExit>
              <Box sx={{ p: 3, bgcolor: alpha(ACCENT, 0.02), borderLeft: `4px solid ${ACCENT}`, borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="flex-start">
                  <Box sx={{ width: 160, height: 160, flexShrink: 0, border: '1px solid rgba(0,0,0,0.08)', borderRadius: '8px', overflow: 'hidden', bgcolor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Box component="img" src={row.image} alt={row.name} sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', p: 1 }} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Box component="img" src={HIFLUX_LOGO} alt="Hiflux" sx={{ maxHeight: 28, maxWidth: 110, objectFit: 'contain', bgcolor: ACCENT, p: 1, borderRadius: 1, mb: 2 }} />
                    <Typography variant="caption" fontWeight={900} sx={{ letterSpacing: 1, display: 'block', mb: 2, color: "primary.dark", fontFamily: PRIMARY_FONT }}>SPECIFICATIONS</Typography>
                    <Stack direction="row" flexWrap="wrap" gap={3} mb={3}>
                      {[
                        { label: 'Name', value: row.name },
                        { label: 'Type', value: row.type },
                        { label: 'Max Pressure', value: row.pressureLabel },
                      ].map(({ label, value }) => (
                        <Box key={label}>
                          <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ display: 'block', textTransform: 'uppercase', mb: 0.25, fontFamily: PRIMARY_FONT }}>{label}</Typography>
                          <Typography variant="body2" fontWeight={600} sx={{ fontFamily: PRIMARY_FONT }}>{value}</Typography>
                        </Box>
                      ))}
                    </Stack>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontFamily: PRIMARY_FONT }}>{row.description}</Typography>
                    <Button
                      variant="contained"
                      onClick={() => setModalOpen(true)}
                      sx={{ textTransform: 'capitalize', fontWeight: 700, borderRadius: '6px', bgcolor: ACCENT, color: '#fff', '&:hover': { bgcolor: '#4ab534' }, fontFamily: PRIMARY_FONT }}
                    >
                      Request Quote
                    </Button>
                  </Box>
                </Stack>
              </Box>
            </Collapse>
          </TableCell>
        </TableRow>
      )}
      <RFQModal open={modalOpen} onClose={() => setModalOpen(false)} product={rfqProduct} />
    </>
  )
}

export default function HifluxTubingPage() {
  const isMobile = useMediaQuery('(max-width:1200px)')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(25)
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [activePressure, setActivePressure] = useState(0)

  const toggleType = (t: string) =>
    setSelectedTypes(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])

  const filtered = useMemo(() => {
    const pressureRange = PRESSURE_RANGES[activePressure]
    return PRODUCTS.filter(p => {
      const typeMatch = selectedTypes.length === 0 || selectedTypes.includes(p.type)
      const pressureMatch = p.pressurePsi >= pressureRange.min && p.pressurePsi <= pressureRange.max
      return typeMatch && pressureMatch
    })
  }, [selectedTypes, activePressure])

  const paginated = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

  const headerSx = {
    bgcolor: alpha(ACCENT, 0.04),
    borderBottom: `2px solid ${ACCENT}`,
    fontWeight: 700,
    fontSize: '0.72rem',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    fontFamily: PRIMARY_FONT,
  }

  const sidebar = (
    <Box sx={{ width: 200, flexShrink: 0, p: 2, borderRight: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', boxSizing: 'border-box' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="caption" fontWeight={900} letterSpacing={1} color="text.secondary">FILTER</Typography>
        {(selectedTypes.length > 0 || activePressure !== 0) && (
          <Typography variant="caption" fontWeight={700} sx={{ cursor: 'pointer', color: "primary.dark" }} onClick={() => { setSelectedTypes([]); setActivePressure(0) }}>
            Clear all
          </Typography>
        )}
      </Stack>

      <Accordion disableGutters elevation={0} defaultExpanded sx={{ bgcolor: 'transparent', '&:before': { display: 'none' } }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ fontSize: 16 }} />} sx={{ px: 0, minHeight: 36, '& .MuiAccordionSummary-content': { my: 0.5 } }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="caption" fontWeight={700} color="text.primary">PRODUCT TYPE</Typography>
            {selectedTypes.length > 0 && <Chip label={selectedTypes.length} size="small" sx={{ height: 16, fontSize: '0.65rem', bgcolor: ACCENT, color: '#fff' }} />}
          </Stack>
        </AccordionSummary>
        <AccordionDetails sx={{ px: 0, pt: 0 }}>
          <FormGroup>
            {PRODUCT_TYPES.map(t => (
              <FormControlLabel
                key={t}
                control={
                  <Checkbox
                    size="small"
                    checked={selectedTypes.includes(t)}
                    onChange={() => toggleType(t)}
                    sx={{ py: 0.25, '&.Mui-checked': { color: ACCENT } }}
                  />
                }
                label={
                  <Stack direction="row" alignItems="center" spacing={0.75}>
                    <Typography variant="body2" fontSize="0.8rem">{t}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem', fontWeight: 600 }}>
                      ({PRODUCTS.filter(p => p.type === t).length})
                    </Typography>
                  </Stack>
                }
                sx={{ mr: 0 }}
              />
            ))}
          </FormGroup>
        </AccordionDetails>
      </Accordion>

      <Accordion disableGutters elevation={0} defaultExpanded sx={{ bgcolor: 'transparent', '&:before': { display: 'none' } }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ fontSize: 16 }} />} sx={{ px: 0, minHeight: 36, '& .MuiAccordionSummary-content': { my: 0.5 } }}>
          <Typography variant="caption" fontWeight={700} color="text.primary">PRESSURE RANGE</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ px: 0, pt: 0 }}>
          <FormGroup>
            {PRESSURE_RANGES.map((r, i) => (
              <FormControlLabel
                key={r.label}
                control={
                  <Checkbox
                    size="small"
                    checked={activePressure === i}
                    onChange={() => setActivePressure(prev => prev === i ? 0 : i)}
                    sx={{ py: 0.25, '&.Mui-checked': { color: ACCENT } }}
                  />
                }
                label={<Typography variant="body2" fontSize="0.8rem">{r.label}</Typography>}
                sx={{ mr: 0 }}
              />
            ))}
          </FormGroup>
        </AccordionDetails>
      </Accordion>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f8f9fa' }}>
      <Box sx={{ p: 4, borderBottom: '1px solid rgba(0,0,0,0.08)', bgcolor: 'background.paper' }}>
        <Box component="img" src={HIFLUX_LOGO} alt="Hiflux" sx={{ maxHeight: 32, maxWidth: 120, objectFit: 'contain', bgcolor: ACCENT, p: 1, borderRadius: 1, mb: 2 }} />
        <Typography variant="h4" component="h1" fontWeight={800} mb={1} sx={{ color: 'text.primary', fontFamily: PRIMARY_FONT }}>
          High Pressure Tubing & Tooling
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={2} sx={{ maxWidth: 800, fontFamily: PRIMARY_FONT }}>
          Hiflux high pressure tubes, nipples, tube supports and coning and threading tools for cone and thread systems, up to 6,895 bar (100,000 psi).
        </Typography>
        <GroupSiteLinks variant="inline" sites={groupSitesIn("Hiflux")} />
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {['Up to 6,895 bar (100,000 psi)', '18 Product Lines', 'Certification varies by product'].map(s => (
            <Box key={s} sx={{ px: 1.5, py: 0.5, borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600, bgcolor: alpha(ACCENT, 0.08), color: ACCENT, border: `1px solid ${alpha(ACCENT, 0.3)}`, fontFamily: PRIMARY_FONT }}>
              {s}
            </Box>
          ))}
        </Box>
      </Box>

      {(selectedTypes.length > 0 || activePressure !== 0) && (
        <Box sx={{ px: { xs: 2, md: 3 }, pt: 2 }}>
          <Stack direction="row" alignItems="center" gap={1} flexWrap="wrap">
            <Typography variant="caption" color="text.secondary" fontWeight={700}>ACTIVE FILTERS:</Typography>
            {selectedTypes.map(t => (
              <Chip key={t} label={`Type: ${t}`} size="small" variant="outlined" sx={{ borderColor: ACCENT, color: ACCENT }} onDelete={() => toggleType(t)} />
            ))}
            {activePressure !== 0 && (
              <Chip label={`Pressure: ${PRESSURE_RANGES[activePressure].label}`} size="small" variant="outlined" sx={{ borderColor: ACCENT, color: ACCENT }} onDelete={() => setActivePressure(0)} />
            )}
          </Stack>
        </Box>
      )}

      <Box sx={{ p: { xs: 2, md: 3 }, flex: 1 }}>
        <Typography variant="caption" fontWeight={700} color="text.disabled" sx={{ display: 'block', mb: 1, fontFamily: PRIMARY_FONT }}>
          {`${filtered.length} PRODUCTS`}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'stretch', border: `1px solid ${alpha(ACCENT, 0.2)}`, borderRadius: '8px', overflow: 'hidden', bgcolor: 'background.paper' }}>
          {!isMobile && sidebar}
          <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)}>{sidebar}</Drawer>
          <Box sx={{ position: 'relative', flex: 1, minWidth: 0 }}>
            {isMobile && (
              <Box sx={{ p: 1, borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
                <IconButton onClick={() => setMobileOpen(true)}><FilterListIcon /></IconButton>
              </Box>
            )}
            <TableContainer>
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ ...headerSx, width: 40 }} />
                    <TableCell sx={headerSx}>Name</TableCell>
                    <TableCell sx={headerSx}>Type</TableCell>
                    <TableCell sx={headerSx}>Pressure</TableCell>
                    <TableCell sx={headerSx}>Quote</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginated.length === 0
                    ? <TableRow><TableCell colSpan={5} align="center" sx={{ py: 6 }}><Typography variant="body2" color="text.secondary">No products found.</Typography></TableCell></TableRow>
                    : paginated.map(row => <HifluxRow key={row.id} row={row} />)
                  }
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              component="div"
              count={filtered.length}
              page={page}
              rowsPerPage={rowsPerPage}
              onPageChange={(_, p) => setPage(p)}
              onRowsPerPageChange={e => { setRowsPerPage(parseInt(e.target.value)); setPage(0) }}
              rowsPerPageOptions={[18, 25]}
              sx={{ borderTop: '1px solid rgba(0,0,0,0.06)', fontSize: '0.8rem' }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}