'use client'
// The 20-model Youngdo LPG table. Rendered on /hydrogen-cryogenic/lpg and /lpg/products.
// All 20 rows are in the server HTML (no pagination), so crawlers see every model.
import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Collapse, Chip, Typography, Stack, IconButton, Button,
} from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import RFQModal from '@/src/app/Common/RFQCard/RFQModal'
import { ProductForRFQ } from '@/src/app/Common/RFQCard/RequestForQuoteCard'
import { BRAND, withAlpha } from '@/src/theme/brand'
import { LPG_VALVES, LPGValve, lpgMarket, certLabel } from './lpgData'
import { withBar } from '../industrial-gas/units'

const headerSx = {
  bgcolor: BRAND.surface,
  borderBottom: `2px solid ${BRAND.border}`,
  color: BRAND.ink,
  fontWeight: 700, fontSize: '0.72rem',
  textTransform: 'uppercase' as const,
  letterSpacing: '0.05em',
}
const cellSx = { py: 1, fontSize: '0.82rem', color: BRAND.body }

function LPGRow({ row }: { row: LPGValve }) {
  const [open, setOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  const rfqProduct: ProductForRFQ = {
    id: row.id,
    name: `${row.model} LPG Valve`,
    brand: 'Youngdo',
    category: 'LPG Valves',
    categoryId: 'lpg',
    subCategory: `${row.series} Series`,
    thumbnail: row.image,
    description: `Youngdo ${row.model} LPG valve. Working pressure ${withBar(row.workingPressure)}. Inlet: ${row.inletThreads}, Outlet: ${row.outletThreads}. Approvals listed: ${certLabel(row.certification)}.`,
    keySpecs: [
      { label: 'Working Pressure', value: withBar(row.workingPressure) },
      { label: 'Inlet Threads', value: row.inletThreads },
      { label: 'Outlet Threads', value: row.outletThreads },
      { label: 'Spring Working Pressure', value: withBar(row.springWorkingPressure) },
      { label: 'Standard', value: row.standard },
      { label: 'Approvals Listed', value: certLabel(row.certification) },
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
        <TableCell sx={{ ...cellSx, fontWeight: 700, color: BRAND.ink }}><Link href={`/hydrogen-cryogenic/lpg/products/${row.id}`} onClick={e => e.stopPropagation()} style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 }}>{row.model}</Link></TableCell>
        <TableCell sx={{ py: 1 }}>
          <Chip label={row.category} size="small" sx={{ fontSize: '0.65rem', fontWeight: 700, bgcolor: BRAND.tint, color: BRAND.ink }} />
        </TableCell>
        <TableCell sx={cellSx}>{withBar(row.workingPressure)}</TableCell>
        <TableCell sx={cellSx}>{row.inletThreads}</TableCell>
        <TableCell sx={cellSx}>{row.outletThreads}</TableCell>
        <TableCell sx={cellSx}>{certLabel(row.certification)}</TableCell>
        <TableCell sx={cellSx}>{lpgMarket(row)}</TableCell>
        <TableCell sx={{ py: 1 }}>
          <Button size="small" variant="contained" onClick={e => { e.stopPropagation(); setModalOpen(true) }}
            sx={{ fontSize: '0.7rem', fontWeight: 700, py: 0.5, px: 1.5, borderRadius: '4px', whiteSpace: 'nowrap', boxShadow: 'none' }}>
            Request Quote
          </Button>
        </TableCell>
      </TableRow>

      {open && (
        <TableRow>
          <TableCell colSpan={9} sx={{ p: 0, borderBottom: 'none' }}>
            <Collapse in unmountOnExit>
              <Box sx={{ p: 3, bgcolor: BRAND.surface, borderLeft: `4px solid ${BRAND.main}`, borderBottom: `1px solid ${BRAND.border}` }}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="flex-start">
                  <Box sx={{ width: 160, height: 160, flexShrink: 0, border: `1px solid ${BRAND.border}`, borderRadius: '8px', overflow: 'hidden', bgcolor: BRAND.white, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Box component="img" src={row.image} alt={`Youngdo ${row.model} LPG valve`} sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', p: 1 }} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="caption" fontWeight={800} sx={{ letterSpacing: 1, display: 'block', mb: 2, color: BRAND.ink }}>Specifications</Typography>
                    <Stack direction="row" flexWrap="wrap" gap={3} mb={3}>
                      {[
                        { label: 'Model', value: row.model },
                        { label: 'Series', value: row.series },
                        { label: 'Working Pressure', value: withBar(row.workingPressure) },
                        { label: 'Inlet Threads', value: row.inletThreads },
                        { label: 'Outlet Threads', value: row.outletThreads },
                        { label: 'Fuse Metal Temp', value: row.fuseMetalTemp },
                        { label: 'Burst Disc Pressure', value: withBar(row.burstDiscPressure) },
                        { label: 'Spring Working Pressure', value: withBar(row.springWorkingPressure) },
                        { label: 'Standard', value: row.standard },
                        { label: 'Approvals Listed', value: certLabel(row.certification) },
                        { label: 'Market', value: lpgMarket(row) },
                        { label: 'UK / EU Conformity', value: 'Confirm on request' },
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

const CATEGORIES = Array.from(new Set(LPG_VALVES.map(v => v.category)))

export default function LPGTable() {
  const [cat, setCat] = useState<string | null>(null)
  const rows = useMemo(() => (cat ? LPG_VALVES.filter(v => v.category === cat) : LPG_VALVES), [cat])

  return (
    <Box>
      <Stack direction="row" gap={1} flexWrap="wrap" alignItems="center" mb={2}>
        <Typography variant="caption" fontWeight={700} sx={{ color: BRAND.muted, mr: 1 }}>Show:</Typography>
        {[null, ...CATEGORIES].map(c => (
          <Chip key={c ?? 'all'} clickable onClick={() => setCat(c)}
            label={`${c ?? 'All'} (${c ? LPG_VALVES.filter(v => v.category === c).length : LPG_VALVES.length})`}
            sx={{ fontWeight: 700, bgcolor: cat === c ? BRAND.main : BRAND.tint, color: cat === c ? BRAND.white : BRAND.ink }} />
        ))}
      </Stack>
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
                <TableCell sx={headerSx}>Approvals Listed</TableCell>
                <TableCell sx={headerSx}>Market</TableCell>
                <TableCell sx={headerSx}>Quote</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map(row => <LPGRow key={row.id} row={row} />)}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
      <Typography variant="body2" sx={{ mt: 2, color: BRAND.body, maxWidth: 900, bgcolor: withAlpha(BRAND.warning, 0.06), border: `1px solid ${withAlpha(BRAND.warning, 0.25)}`, borderRadius: 1, p: 2 }}>
        UK and EU cylinders: none of these models lists EN ISO 14245 / EN ISO 15995 conformity or π marking (TPED or the GB
        equivalent). Approvals listed are Korean (KGS, KS) or North American (CGA connection, UL 2227). If the valve is for a
        cylinder filled or transported in the UK or EU, ask us before ordering and we will confirm conformity with Youngdo.
      </Typography>
    </Box>
  )
}
