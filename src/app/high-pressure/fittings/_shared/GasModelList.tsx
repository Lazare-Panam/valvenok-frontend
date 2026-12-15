'use client'

// Model list for a small Youngdo valve range (hydrogen cylinder valves): HP model-list header,
// group filter chips and one table with every model in the server HTML (no pagination).
// Each model links to its own page.
import { useState } from 'react'
import Link from 'next/link'
import { Box } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { T, textReset } from '@/src/app/Landing/modern/tokens'
import type { GasRow } from './gasPart'

export type GasListRow = GasRow & { pressureBar: string }

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'

export default function GasModelList({ rows, base, title, intro, overview, groupLabel, logo }: {
  rows: GasListRow[]; base: string; title: string; intro: string; overview: { href: string; label: string }; groupLabel: string; logo?: string
}) {
  const groups = Array.from(new Set(rows.map(r => r.group)))
  const [pick, setPick] = useState<string[]>([])
  const shown = pick.length ? rows.filter(r => pick.includes(r.group)) : rows
  const toggle = (g: string) => setPick(p => (p.includes(g) ? p.filter(x => x !== g) : [...p, g]))

  return (
    <Box sx={{ ...textReset, bgcolor: '#F7FAF7', minHeight: '100vh', pb: { xs: 6, md: 10 } }}>
      <Box sx={{ background: 'linear-gradient(120deg, #EEF9EA 0%, #FFFFFF 55%, #EEF5FF 100%)', borderBottom: `1px solid ${T.border}` }}>
        <Box sx={{ maxWidth: 1400, mx: 'auto', px: { xs: 2, md: 4 }, py: { xs: 4, md: 5.5 }, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'flex-end' }, gap: 3 }}>
          <Box>
            <Box component={Link} href={overview.href} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mb: 1.5, fontSize: '0.88rem', fontWeight: 700, color: T.greenDark, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
              <ArrowBackIcon sx={{ fontSize: 17 }} /> {overview.label}
            </Box>
            <Box component="h1" sx={{ m: 0, fontSize: { xs: '2rem', md: '2.7rem' }, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, color: T.ink }}>{title}</Box>
            <Box component="p" sx={{ m: 0, mt: 1, maxWidth: 720, fontSize: '1rem', lineHeight: 1.6, color: T.body }}>{intro}</Box>
          </Box>
          {logo && <Box sx={{ px: 2, py: 1.1, borderRadius: 999, bgcolor: '#fff', border: `1px solid ${T.border}`, alignSelf: { xs: 'flex-start', md: 'auto' } }}><Box component="img" src={logo} alt="Youngdo" sx={{ height: 24, display: 'block' }} /></Box>}
        </Box>
      </Box>

      <Box sx={{ maxWidth: 1400, mx: 'auto', px: { xs: 2, md: 4 }, pt: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 2 }}>
          <Box sx={{ fontSize: '0.8rem', fontWeight: 700, color: T.muted, mr: 0.5 }}>{groupLabel}:</Box>
          {groups.map(g => {
            const on = pick.includes(g)
            return (
              <Box key={g} component="button" type="button" onClick={() => toggle(g)} aria-pressed={on} sx={{ cursor: 'pointer', px: 1.5, py: 0.6, borderRadius: 999, fontFamily: 'inherit', fontSize: '0.82rem', fontWeight: 700, border: `1px solid ${on ? T.greenDark : T.border}`, bgcolor: on ? T.greenSoft : '#fff', color: on ? T.greenDark : T.ink }}>
                {g} ({rows.filter(r => r.group === g).length})
              </Box>
            )
          })}
          {pick.length > 0 && <Box component="button" type="button" onClick={() => setPick([])} sx={{ cursor: 'pointer', border: 0, bgcolor: 'transparent', fontFamily: 'inherit', fontSize: '0.82rem', fontWeight: 700, color: T.greenDark }}>Clear</Box>}
          <Box sx={{ ml: 'auto', fontSize: '0.82rem', fontWeight: 700, color: T.muted }}>{shown.length} of {rows.length} models</Box>
        </Box>

        <Box sx={{ borderRadius: '18px', border: `1px solid ${T.border}`, bgcolor: '#fff', overflowX: 'auto' }}>
          <Box component="table" sx={{ width: '100%', minWidth: 900, borderCollapse: 'collapse', '& th, & td': { textAlign: 'left', px: 2, py: 1.4, borderTop: `1px solid ${T.border}`, fontSize: '0.9rem', color: T.ink, verticalAlign: 'middle' }, '& thead th': { borderTop: 0, bgcolor: '#FAFCFA', fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase !important', color: T.muted, fontWeight: 700 }, '& tbody tr:hover': { bgcolor: '#FAFCFA' } }}>
            <thead>
              <tr><th scope="col" aria-label="Photo" /><th scope="col">Model</th><th scope="col">{groupLabel}</th><th scope="col">Working pressure</th><th scope="col">Inlet</th><th scope="col">Outlet</th><th scope="col">Approvals listed</th><th scope="col" aria-label="Link" /></tr>
            </thead>
            <tbody>
              {shown.map(r => (
                <tr key={r.id}>
                  <td style={{ width: 64 }}><Box component="img" src={r.image} alt="" loading="lazy" sx={{ width: 48, height: 48, objectFit: 'contain', display: 'block' }} /></td>
                  <td><Box component={Link} href={`${base}/${r.id}`} sx={{ fontFamily: MONO, fontWeight: 700, color: T.ink, textDecoration: 'none', '&:hover': { color: T.greenDark } }}>{r.model}</Box></td>
                  <td>{r.group}</td>
                  <td>{r.pressureBar.split(/\b(bar|MPa)\b/).map((p, i) => (i % 2 ? <span key={i} className="nocap">{p}</span> : p))}</td>
                  <td>{r.inletThreads}</td>
                  <td>{r.outletThreads}</td>
                  <td>{r.certification}</td>
                  <td><Box component={Link} href={`${base}/${r.id}`} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, color: T.greenDark, fontWeight: 700, textDecoration: 'none', whiteSpace: 'nowrap' }}>View <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} /></Box></td>
                </tr>
              ))}
            </tbody>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
