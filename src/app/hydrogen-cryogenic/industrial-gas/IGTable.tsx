'use client'
// The 75-model Youngdo industrial gas table. Every row is in the server HTML: the
// filters only hide rows after load, and there is no pagination.
import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Collapse, Chip, Typography, Stack, IconButton, Button, FormControlLabel, Switch,
} from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import RFQModal from '@/src/app/Common/RFQCard/RFQModal'
import { ProductForRFQ } from '@/src/app/Common/RFQCard/RequestForQuoteCard'
import { BRAND } from '@/src/theme/brand'
import { IG_VALVES, IGValve, igType, inletFamily, hasUkEuStandard, igMarket, igCertLabel } from './igData'
import { withBar } from './units'

const headerSx = {
  bgcolor: BRAND.surface,
  borderBottom: `2px solid ${BRAND.border}`,
  color: BRAND.ink,
  fontWeight: 700, fontSize: '0.72rem',
  textTransform: 'uppercase' as const,
  letterSpacing: '0.05em',
}
const cellSx = { py: 1, fontSize: '0.82rem', color: BRAND.body }

function IGVRow({ row }: { row: IGValve }) {
  const [open, setOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  const rfqProduct: ProductForRFQ = {
    id: row.id,
    name: `${row.model} Industrial Gas Valve`,
    brand: 'Youngdo',
    category: 'Industrial Gas Valves',
    categoryId: 'industrial-gas',
    subCategory: igType(row),
    thumbnail: row.image,
    description: `Youngdo ${row.model}, ${igType(row).toLowerCase()}. Working pressure ${withBar(row.workingPressure)}. Inlet: ${row.inletThreads}, Outlet: ${row.outletThreads}.`,
    keySpecs: [
      { label: 'Working Pressure', value: withBar(row.workingPressure) },
      { label: 'Inlet Threads', value: row.inletThreads },
      { label: 'Outlet Threads', value: row.outletThreads },
      { label: 'Fuse Metal Temp', value: row.fuseMetalTemp },
      { label: 'Burst Disc Pressure', value: withBar(row.burstDiscPressure) },
      { label: 'Certification', value: igCertLabel(row.certification) },
    ],
    variantInfo: { count: 1, sizeRange: withBar(row.workingPressure) },
  }

  return (
    <>
      <TableRow id={row.id} hover onClick={() => setOpen(o => !o)} sx={{ cursor: 'pointer', bgcolor: open ? BRAND.tint : 'inherit' }}>
        <TableCell sx={{ width: 40, py: 1 }}>
          <IconButton size="small" aria-label={`Show ${row.model} details`} onClick={e => { e.stopPropagation(); setOpen(o => !o) }}>
            {open ? <KeyboardArrowUpIcon fontSize="small" /> : <KeyboardArrowDownIcon fontSize="small" />}
          </IconButton>
        </TableCell>
        <TableCell sx={{ ...cellSx, fontWeight: 700, color: BRAND.ink }}><Link href={`/hydrogen-cryogenic/industrial-gas/products/${row.id}`} onClick={e => e.stopPropagation()} style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 }}>{row.model}</Link></TableCell>
        <TableCell sx={{ py: 1 }}>
          <Chip label={igType(row)} size="small" sx={{ fontSize: '0.65rem', fontWeight: 700, bgcolor: BRAND.tint, color: BRAND.ink }} />
        </TableCell>
        <TableCell sx={cellSx}>{withBar(row.workingPressure)}</TableCell>
        <TableCell sx={cellSx}>{row.inletThreads}</TableCell>
        <TableCell sx={cellSx}>{row.outletThreads}</TableCell>
        <TableCell sx={cellSx}>{row.standard}</TableCell>
        <TableCell sx={cellSx}>{row.certification === 'N/A' ? 'Design standard only' : row.certification}</TableCell>
        <TableCell sx={cellSx}>{igMarket(row)}</TableCell>
        <TableCell sx={{ py: 1 }}>
          <Button size="small" variant="contained" onClick={e => { e.stopPropagation(); setModalOpen(true) }}
            sx={{ fontSize: '0.7rem', fontWeight: 700, py: 0.5, px: 1.5, borderRadius: '4px', whiteSpace: 'nowrap', boxShadow: 'none' }}>
            Request Quote
          </Button>
        </TableCell>
      </TableRow>

      {open && (
        <TableRow>
          <TableCell colSpan={10} sx={{ p: 0, borderBottom: 'none' }}>
            <Collapse in unmountOnExit>
              <Box sx={{ p: 3, bgcolor: BRAND.surface, borderLeft: `4px solid ${BRAND.main}`, borderBottom: `1px solid ${BRAND.border}` }}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="flex-start">
                  <Box sx={{ width: 160, height: 160, flexShrink: 0, border: `1px solid ${BRAND.border}`, borderRadius: '8px', overflow: 'hidden', bgcolor: BRAND.white, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Box component="img" src={row.image} alt={`Youngdo ${row.model} gas cylinder valve`} sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', p: 1 }} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="caption" fontWeight={800} sx={{ letterSpacing: 1, display: 'block', mb: 2, color: BRAND.ink }}>Specifications</Typography>
                    <Stack direction="row" flexWrap="wrap" gap={3} mb={3}>
                      {[
                        { label: 'Model', value: row.model },
                        { label: 'Youngdo Catalogue Group', value: row.category },
                        { label: 'Working Pressure', value: withBar(row.workingPressure) },
                        { label: 'Inlet Thread', value: `${row.inletThreads} — ${inletFamily(row)}` },
                        { label: 'Outlet Thread', value: row.outletThreads },
                        { label: 'Fuse Metal Temp', value: row.fuseMetalTemp },
                        { label: 'Burst Disc Pressure', value: withBar(row.burstDiscPressure) },
                        { label: 'Design Standard', value: row.standard },
                        { label: 'Certification', value: igCertLabel(row.certification) },
                        { label: 'π Marking (TPED / GB)', value: 'Confirm on request' },
                      ].map(({ label, value }) => (
                        <Box key={label}>
                          <Typography variant="caption" fontWeight={700} sx={{ display: 'block', textTransform: 'uppercase', mb: 0.25, color: BRAND.muted }}>{label}</Typography>
                          <Typography variant="body2" fontWeight={600} sx={{ color: BRAND.ink }}>{value}</Typography>
                        </Box>
                      ))}
                    </Stack>
                    <Button variant="contained" onClick={() => setModalOpen(true)} sx={{ fontWeight: 700, borderRadius: '6px' }}>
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

const TYPES = Array.from(new Set(IG_VALVES.map(igType)))
const FAMILIES = Array.from(new Set(IG_VALVES.map(inletFamily)))

function ChipFilter({ label, options, value, onChange, count }: {
  label: string; options: string[]; value: string | null; onChange: (v: string | null) => void; count: (o: string) => number
}) {
  return (
    <Stack direction="row" gap={1} flexWrap="wrap" alignItems="center">
      <Typography variant="caption" fontWeight={700} sx={{ color: BRAND.muted, minWidth: 90 }}>{label}</Typography>
      {[null, ...options].map(o => (
        <Chip key={o ?? 'all'} size="small" clickable onClick={() => onChange(o)}
          label={o ? `${o} (${count(o)})` : 'All'}
          sx={{ fontWeight: 700, bgcolor: value === o ? BRAND.main : BRAND.tint, color: value === o ? BRAND.white : BRAND.ink }} />
      ))}
    </Stack>
  )
}

export default function IGTable() {
  const [type, setType] = useState<string | null>(null)
  const [family, setFamily] = useState<string | null>(null)
  const [ukEu, setUkEu] = useState(false)

  const rows = useMemo(() => IG_VALVES.filter(v =>
    (!type || igType(v) === type) && (!family || inletFamily(v) === family) && (!ukEu || hasUkEuStandard(v))
  ), [type, family, ukEu])

  return (
    <Box>
      <Stack gap={1.5} mb={2}>
        <ChipFilter label="Type" options={TYPES} value={type} onChange={setType} count={o => IG_VALVES.filter(v => igType(v) === o).length} />
        <ChipFilter label="Inlet Thread" options={FAMILIES} value={family} onChange={setFamily} count={o => IG_VALVES.filter(v => inletFamily(v) === o).length} />
        <FormControlLabel
          control={<Switch checked={ukEu} onChange={e => setUkEu(e.target.checked)} />}
          label={<Typography variant="body2" sx={{ color: BRAND.ink, fontWeight: 600 }}>UK / EU: ISO 10297 or BS 341 listed ({IG_VALVES.filter(hasUkEuStandard).length})</Typography>}
        />
      </Stack>
      <Typography variant="caption" fontWeight={700} sx={{ display: 'block', mb: 1, color: BRAND.muted }}>{`${rows.length} of ${IG_VALVES.length} models`}</Typography>
      <Box sx={{ border: `1px solid ${BRAND.border}`, borderRadius: '8px', overflow: 'hidden', bgcolor: BRAND.white }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ ...headerSx, width: 40 }} />
                <TableCell sx={headerSx}>Model</TableCell>
                <TableCell sx={headerSx}>Type</TableCell>
                <TableCell sx={headerSx}>Working Pressure</TableCell>
                <TableCell sx={headerSx}>Inlet Thread</TableCell>
                <TableCell sx={headerSx}>Outlet Thread</TableCell>
                <TableCell sx={headerSx}>Design Standard</TableCell>
                <TableCell sx={headerSx}>Certification</TableCell>
                <TableCell sx={headerSx}>Market</TableCell>
                <TableCell sx={headerSx}>Quote</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.length === 0
                ? <TableRow><TableCell colSpan={10} align="center" sx={{ py: 6, color: BRAND.body }}>No models match these filters.</TableCell></TableRow>
                : rows.map(row => <IGVRow key={row.id} row={row} />)}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
      <Typography variant="body2" sx={{ mt: 2, color: BRAND.body, maxWidth: 900 }}>
        &quot;Design standard only&quot; means the catalogue lists a design or connection standard but no third-party certificate;
        certification is available on request. π marking (TPED, or the GB equivalent) is not stated in the catalogue for any model:
        for cylinders filled or transported in the UK or EU, ask us to confirm before ordering.
      </Typography>
    </Box>
  )
}
