'use client'

// Model list for Hiflux product lines (tube & tooling, fittings & accessories): HP model-list
// header, type and pressure filter chips, one table with every line in the server HTML (no
// pagination). Each line links to its own page. `initialType` comes from ?type= on the server.
import { useState } from 'react'
import Link from 'next/link'
import { Box } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import { T, textReset } from '@/src/app/Landing/modern/tokens'
import type { FamilyRow } from './familyPart'

const nocap = (s: string) => s.split(/\b(bar|psi)\b/).map((p, i) => (i % 2 ? <span key={i} className="nocap">{p}</span> : p))

export default function FamilyList({ rows, base, title, titleByType, intro, note, overview, initialType }: {
  rows: FamilyRow[]; base: string; title: string; titleByType?: Record<string, string>; intro: string; note?: string
  overview: { href: string; label: string }; initialType?: string
}) {
  const types = Array.from(new Set(rows.map(r => r.type)))
  const classes = Array.from(new Set(rows.filter(r => r.pressurePsi > 0).map(r => r.pressurePsi))).sort((a, b) => a - b)
  const [pick, setPick] = useState<string[]>(initialType && types.includes(initialType) ? [initialType] : [])
  const [psi, setPsi] = useState<number | null>(null)
  const shown = rows.filter(r => (!pick.length || pick.includes(r.type)) && (psi === null || r.pressurePsi === psi))
  const toggle = (t: string) => setPick(p => (p.includes(t) ? p.filter(x => x !== t) : [...p, t]))
  const h1 = pick.length === 1 && titleByType?.[pick[0]] ? titleByType[pick[0]] : title
  const chip = (on: boolean) => ({ cursor: 'pointer', px: 1.5, py: 0.6, borderRadius: 999, fontFamily: 'inherit', fontSize: '0.82rem', fontWeight: 700, border: `1px solid ${on ? T.greenDark : T.border}`, bgcolor: on ? T.greenSoft : '#fff', color: on ? T.greenDark : T.ink })
  const bar = (r: FamilyRow) => rows.find(x => x.pressurePsi === r.pressurePsi)?.pressureLabel.split(' (')[0] ?? ''

  return (
    <Box sx={{ ...textReset, bgcolor: '#F7FAF7', minHeight: '100vh', pb: { xs: 6, md: 10 } }}>
      <Box sx={{ background: 'linear-gradient(120deg, #EEF9EA 0%, #FFFFFF 55%, #EEF5FF 100%)', borderBottom: `1px solid ${T.border}` }}>
        <Box sx={{ maxWidth: 1400, mx: 'auto', px: { xs: 2, md: 4 }, py: { xs: 4, md: 5.5 }, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'flex-end' }, gap: 3 }}>
          <Box>
            <Box component={Link} href={overview.href} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mb: 1.5, fontSize: '0.88rem', fontWeight: 700, color: T.greenDark, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
              <ArrowBackIcon sx={{ fontSize: 17 }} /> {overview.label}
            </Box>
            <Box component="h1" sx={{ m: 0, fontSize: { xs: '2rem', md: '2.7rem' }, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, color: T.ink }}>{h1}</Box>
            <Box component="p" sx={{ m: 0, mt: 1, maxWidth: 760, fontSize: '1rem', lineHeight: 1.6, color: T.body }}>{nocap(intro)}</Box>
            {note && <Box component="p" sx={{ m: 0, mt: 1.25, maxWidth: 760, fontSize: '0.88rem', lineHeight: 1.6, color: T.muted }}>{note}</Box>}
            <Box component="a" href="https://www.hiflux.uk.com/" target="_blank" rel="noopener" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mt: 1.5, fontSize: '0.85rem', color: T.greenDark, fontWeight: 600, textDecoration: 'none' }}>
              Hiflux UK website <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} />
            </Box>
          </Box>
          <Box sx={{ px: 2, py: 1.1, borderRadius: 999, bgcolor: '#fff', border: `1px solid ${T.border}`, alignSelf: { xs: 'flex-start', md: 'auto' } }}>
            <Box component="img" src="https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png" alt="Hiflux" sx={{ height: 18, display: 'block' }} />
          </Box>
        </Box>
      </Box>

      <Box sx={{ maxWidth: 1400, mx: 'auto', px: { xs: 2, md: 4 }, pt: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 1.25 }}>
          <Box sx={{ fontSize: '0.8rem', fontWeight: 700, color: T.muted, mr: 0.5, minWidth: 70 }}>Type:</Box>
          {types.map(t => (
            <Box key={t} component="button" type="button" aria-pressed={pick.includes(t)} onClick={() => toggle(t)} sx={chip(pick.includes(t))}>{t} ({rows.filter(r => r.type === t).length})</Box>
          ))}
        </Box>
        {classes.length > 1 && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 2 }}>
            <Box sx={{ fontSize: '0.8rem', fontWeight: 700, color: T.muted, mr: 0.5, minWidth: 70 }}>Pressure:</Box>
            {classes.map(c => {
              const r = rows.find(x => x.pressurePsi === c)!
              return <Box key={c} component="button" type="button" aria-pressed={psi === c} onClick={() => setPsi(psi === c ? null : c)} sx={chip(psi === c)}>{nocap(bar(r))}</Box>
            })}
          </Box>
        )}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.25 }}>
          <Box sx={{ fontSize: '0.82rem', fontWeight: 700, color: T.muted }}>{shown.length} of {rows.length} lines</Box>
          {(pick.length > 0 || psi !== null) && <Box component="button" type="button" onClick={() => { setPick([]); setPsi(null) }} sx={{ cursor: 'pointer', border: 0, bgcolor: 'transparent', fontFamily: 'inherit', fontSize: '0.82rem', fontWeight: 700, color: T.greenDark }}>Clear filters</Box>}
        </Box>

        <Box sx={{ borderRadius: '18px', border: `1px solid ${T.border}`, bgcolor: '#fff', overflowX: 'auto' }}>
          <Box component="table" sx={{ width: '100%', minWidth: 860, borderCollapse: 'collapse', '& th, & td': { textAlign: 'left', px: 2, py: 1.4, borderTop: `1px solid ${T.border}`, fontSize: '0.9rem', color: T.ink, verticalAlign: 'middle' }, '& thead th': { borderTop: 0, bgcolor: '#FAFCFA', fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase !important', color: T.muted, fontWeight: 700 }, '& td.d': { color: T.body, fontSize: '0.86rem' }, '& tbody tr:hover': { bgcolor: '#FAFCFA' } }}>
            <thead><tr><th scope="col" aria-label="Photo" /><th scope="col">Product line</th><th scope="col">Type</th><th scope="col">Working pressure</th><th scope="col">Connection</th><th scope="col">Description</th><th scope="col" aria-label="Link" /></tr></thead>
            <tbody>
              {shown.map(r => (
                <tr key={r.id}>
                  <td style={{ width: 64 }}><Box component="img" src={r.image} alt="" loading="lazy" sx={{ width: 48, height: 48, objectFit: 'contain', display: 'block' }} /></td>
                  <td><Box component={Link} href={`${base}/${r.id}`} sx={{ fontWeight: 700, color: T.ink, textDecoration: 'none', '&:hover': { color: T.greenDark } }}>{r.name}</Box></td>
                  <td>{r.type}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{r.pressurePsi > 0 ? nocap(r.pressureLabel) : '—'}</td>
                  <td>{r.connectionType ?? '—'}</td>
                  <td className="d">{r.description}</td>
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
