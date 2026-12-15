'use client'
import Link from 'next/link'
import { Box, Typography, Button, Chip, Divider } from '@mui/material'
import { PageContainer, SpecTable } from '@/src/components/ui'
import { UI } from '@/src/theme/brand'
import Grid from '@mui/material/Grid'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { HP_NV_DESCRIPTION, HP_NEEDLE_VALVE_DATA } from './hooks/hpNeedleValveData'
import { GroupSiteLinks, groupSitesIn } from '@/src/app/Common/GroupVisitLinks'

const HERO_IMG = 'https://pblol2.blob.core.windows.net/panam-images/products/high-pressure/hp-dbb.jpg'
const TOTAL = HP_NEEDLE_VALVE_DATA.length

const TECH_SPECS = [
  { label: 'Total Models', value: `${TOTAL} — Panam` },
  { label: 'Pressure Range', value: '15,000 & 20,000 psi' },
  { label: 'Material', value: 'SS 316' },
  { label: 'Configurations', value: 'Ball-Needle-Ball · Needle-Needle' },
  { label: 'Connections', value: 'NPT · MP Cone & Thread' },
  { label: 'Function', value: 'Double isolation + bleed' },
]

export default function DbbValvesLanding() {
  return (
    <>
      <Box sx={{ bgcolor: 'background.default', pt: { xs: 6, md: 10 }, pb: { xs: 6, md: 8 } }}>
        <PageContainer>
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ borderRadius: 3, overflow: 'hidden', bgcolor: UI.surface, border: `1px solid ${UI.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', aspectRatio: '4/3' }}>
                <Box component="img" src={HERO_IMG} alt="High Pressure Double Block & Bleed Valves" sx={{ width: '100%', height: '100%', objectFit: 'contain', p: 3 }} />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="overline" sx={{ color: "primary.dark", fontWeight: 700, letterSpacing: 2, display: 'block' }}>High Pressure · Panam</Typography>
              <Typography variant="h1" sx={{ fontWeight: 800, mt: 1, mb: 2, lineHeight: 1.15, fontSize: { xs: '2rem', md: '2.6rem' } }}>{HP_NV_DESCRIPTION.title}</Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.8 }}>{HP_NV_DESCRIPTION.description}</Typography>
              <GroupSiteLinks variant="inline" sites={groupSitesIn('High Pressure · Panam', HP_NV_DESCRIPTION.description)} />
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
                {HP_NV_DESCRIPTION.specs.map(s => <Chip key={s} label={s} size="small" sx={{ bgcolor: UI.tint, color: UI.action, border: `1px solid ${UI.tintBorder}`, fontWeight: 600, fontSize: '0.7rem' }} />)}
              </Box>
              <Button component={Link} href="/high-pressure/valves/dbb-valves/products" variant="contained" size="large" endIcon={<ArrowForwardIcon />}
                sx={{ fontWeight: 700, py: 1.5, px: 4, fontSize: '1rem' }}>
                View all {TOTAL} products
              </Button>
            </Grid>
          </Grid>
        </PageContainer>
      </Box>

      <Divider />

      <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: 'background.default' }}>
        <PageContainer>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 6 }}>Technical Specifications</Typography>
          <SpecTable caption="Technical specifications" columns={2} rows={TECH_SPECS.map(s => [s.label, s.value] as [string, string])} />
          <Box sx={{ mt: 6, textAlign: 'center' }}>
            <Button component={Link} href="/high-pressure/valves/dbb-valves/products" variant="outlined" size="large" endIcon={<ArrowForwardIcon />}
              sx={{ fontWeight: 700, py: 1.4, px: 4 }}>
              Browse the full product table
            </Button>
          </Box>
        </PageContainer>
      </Box>
    </>
  )
}
