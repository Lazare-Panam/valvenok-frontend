'use client'

// Shared single-model page for the hydrogen / high pressure valves (needle,
// ball, check, AOV, DBB): one fixed page per part number (photo + key facts,
// full specs, related models). No in-page model switching, so each URL is one product.
// Each type passes its data and wording through `cfg`.

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Box } from '@mui/material'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded'
import CheckRoundedIcon from '@mui/icons-material/CheckRounded'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined'
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import { type HPNeedleValveDTO } from '../needle-valves/hooks/hpNeedleValveData'
import RFQModal from '@/src/app/Common/RFQCard/RFQModal'
import { type ProductForRFQ } from '@/src/app/Common/RFQCard/RequestForQuoteCard'
import { T, textReset } from '@/src/app/Landing/modern/tokens'

const LOGO: Record<string, string> = {
  Panam: 'https://pblol2.blob.core.windows.net/valvenok-images/brands/panam-logo.png',
  Hiflux: 'https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png',
}
const SITE: Record<string, string> = { Panam: 'https://www.panamvalve.com/', Hiflux: 'https://www.hiflux.uk.com/' }
const WA = (noun: string, base: string, pn: string) => `https://wa.me/447368137917?text=${encodeURIComponent(`Hello Valvenok, I have a question about ${noun} ${pn} (https://www.valvenok.com${base}/products/${pn}).`)}`

export type HPValveDetailConfig = {
  /** Type overview path, e.g. /high-pressure/valves/ball-valves (models live at `${base}/products`) */
  base: string
  data: HPNeedleValveDTO[]
  /** Lower-case singular, e.g. "ball valve" */
  noun: string
  category: string
  categoryId: string
  /** Label for `series`: "Series" adds the word "series" after the value; anything else (e.g. "Type") is shown as is */
  seriesLabel?: string
  /** Label for `configuration`, e.g. Pattern, Seal, Valve design */
  configLabel?: string
  /** First help card, linking to the type overview */
  guide: { k: string; t: string; d: string; cta: string }
}

const btn = (primary: boolean) => ({
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1, px: 3, py: 1.4, borderRadius: 999, fontWeight: 700, fontSize: '0.95rem',
  textDecoration: 'none', cursor: 'pointer', fontFamily: 'inherit', transition: 'all .2s',
  ...(primary
    ? { border: 0, bgcolor: T.green, color: T.greenDeep, '&:hover': { bgcolor: '#55C93E' } }
    : { bgcolor: '#fff', color: T.ink, border: `1px solid ${T.border}`, '&:hover': { borderColor: T.greenDark, color: T.greenDark } }),
}) as const

// "HP2 series" for real series codes, the bare value for types such as "Normal Closed"
const seriesName = (cfg: HPValveDetailConfig, v: HPNeedleValveDTO) => (cfg.seriesLabel ?? 'Series') === 'Series' ? `${v.series} series` : v.series
// Plain-English name, e.g. "Panam HP series needle valve, 1/8" NPT female, straight"
const plainName = (cfg: HPValveDetailConfig, v: HPNeedleValveDTO) => `${v.brand} ${seriesName(cfg, v)} ${cfg.noun}, ${v.pressureRating}, ${v.connectionSize} ${v.connectionType}, ${v.configuration.toLowerCase()}`

export default function HPValveDetail({ cfg }: { cfg: HPValveDetailConfig }) {
  const BASE = cfg.base
  const cfgLabel = cfg.configLabel ?? 'Pattern'
  const { id } = useParams()
  const [modalOpen, setModalOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const v = cfg.data.find(x => x.id === id)

  if (!v) {
    return (
      <Box sx={{ ...textReset, minHeight: '60vh', display: 'grid', placeItems: 'center', textAlign: 'center', px: 2 }}>
        <Box>
          <Box component="h1" sx={{ m: 0, mb: 2, fontSize: '2rem', fontWeight: 800, color: T.ink }}>Product not found</Box>
          <Box component={Link} href={`${BASE}/products`} sx={btn(false)}><ArrowBackRoundedIcon sx={{ fontSize: 18 }} /> Back to all models</Box>
        </Box>
      </Box>
    )
  }

  const specs: [string, string][] = [
    ['Part number', v.partNumber], ['Brand', v.brand], [cfg.seriesLabel ?? 'Series', v.series], ['Pressure rating', v.pressureRating], ['Body material', v.material],
    ['Connection size', v.connectionSize], ['Connection type', v.connectionType], [cfgLabel, v.configuration],
  ]
  const rfq: ProductForRFQ = {
    id: v.partNumber, name: `${v.brand} ${cfg.noun.replace(/\b\w/g, c => c.toUpperCase())} — ${v.partNumber}`, brand: v.brand, category: cfg.category, categoryId: cfg.categoryId,
    subCategory: v.series, thumbnail: v.imageUrl, description: v.description, keySpecs: specs.map(([label, value]) => ({ label, value })),
    variantInfo: { count: 1, sizeRange: v.connectionSize },
  }
  const sameSeries = cfg.data.filter(x => x.brand === v.brand && x.series === v.series && x.id !== v.id)
  const related = [...sameSeries.filter(x => x.configuration === v.configuration), ...sameSeries.filter(x => x.configuration !== v.configuration)].slice(0, 4)
  const copy = () => { navigator.clipboard?.writeText(v.partNumber); setCopied(true); setTimeout(() => setCopied(false), 1500) }

  return (
    <Box sx={{ ...textReset, bgcolor: '#fff' }}>

      {/* Top: photo + key facts */}
      <Box component="section" sx={{ background: `linear-gradient(180deg, #F6FAF5 0%, #FFFFFF 100%)`, pt: { xs: 3, md: 5 }, pb: { xs: 4, md: 5 } }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2, md: 4 } }}>
          <Box component={Link} href={`${BASE}/products?series=${encodeURIComponent(v.series)}`} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mb: 2.5, fontSize: '0.88rem', fontWeight: 700, color: T.greenDark, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
            <ArrowBackRoundedIcon sx={{ fontSize: 17 }} /> All {seriesName(cfg, v)} models
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: '1fr 1fr' }, gap: { xs: 3, md: 6 }, alignItems: 'center' }}>
            {/* photo */}
            <Box sx={{ position: { md: 'sticky' }, top: { md: 150 } }}>
              <Box sx={{ position: 'relative', aspectRatio: { xs: '1 / 1', md: '5 / 4' }, borderRadius: '28px', bgcolor: '#fff', border: `1px solid ${T.border}`, boxShadow: T.shadow, display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
                <Box component="img" src={v.imageUrl} alt={`${v.brand} ${v.partNumber} ${cfg.noun}`} sx={{ width: '70%', height: '74%', objectFit: 'contain' }} />
                <Box component="img" src={LOGO[v.brand]} alt={v.brand} sx={{ position: 'absolute', top: 18, left: 18, height: v.brand === 'Panam' ? 32 : 21, maxWidth: 110, objectFit: 'contain' }} />
                <Box sx={{ position: 'absolute', top: 16, right: 16, px: 1.5, py: 0.6, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: '0.8rem', fontWeight: 800 }}>{v.pressureRating}</Box>
              </Box>
            </Box>

            {/* facts + actions */}
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 1.5 }}>
                <Box component="span" sx={{ px: 1.25, py: 0.4, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: '0.78rem', fontWeight: 700, color: T.ink }}>{seriesName(cfg, v)}</Box>
                <Box component="span" sx={{ fontSize: '0.82rem', fontWeight: 600, color: T.muted }}>{cfg.noun.charAt(0).toUpperCase() + cfg.noun.slice(1)} · {v.brand}</Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, flexWrap: 'wrap' }}>
                <Box component="h1" sx={{ m: 0, fontSize: { xs: '2rem', md: '2.8rem' }, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, color: T.ink, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace !important' }}>
                  {v.partNumber}
                </Box>
                <Box component="button" type="button" onClick={copy} aria-label="Copy part number" sx={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.5, px: 1.25, py: 0.6, borderRadius: 999, border: `1px solid ${T.border}`, bgcolor: '#fff', fontFamily: 'inherit', fontSize: '0.78rem', fontWeight: 700, color: copied ? T.greenDark : T.body }}>
                  {copied ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : <ContentCopyRoundedIcon sx={{ fontSize: 14 }} />} {copied ? 'Copied' : 'Copy'}
                </Box>
              </Box>
              <Box component="p" sx={{ m: 0, mt: 1.25, fontSize: '1.05rem', lineHeight: 1.6, color: T.ink, fontWeight: 600 }}>{plainName(cfg, v)}.</Box>
              <Box component="p" sx={{ m: 0, mt: 1, fontSize: '0.95rem', lineHeight: 1.7, color: T.body }}>
                The {v.partNumber} is a {v.brand} {seriesName(cfg, v)} {cfg.noun} rated to {v.pressureRating}, with a {v.material} body and {v.connectionSize} {v.connectionType} connections. Request a quote for price and lead time, or ask our UK team to confirm it suits your pressure, media and connections.
              </Box>

              {/* key facts */}
              <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(4, 1fr)' }, gap: 1 }}>
                {[
                  ['Pressure', v.pressureRating], ['Size', v.connectionSize], ['Connection', v.connectionType], [cfgLabel, v.configuration],
                ].map(([k, val]) => (
                  <Box key={k} sx={{ p: 1.5, borderRadius: '14px', bgcolor: '#fff', border: `1px solid ${T.border}` }}>
                    <Box sx={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase !important', color: T.muted }}>{k}</Box>
                    <Box sx={{ mt: 0.25, fontSize: '0.92rem', fontWeight: 800, color: T.ink, lineHeight: 1.3 }}>{val}</Box>
                  </Box>
                ))}
              </Box>

              {/* actions */}
              <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.25 }}>
                <Box component="button" type="button" onClick={() => setModalOpen(true)} sx={btn(true)}>
                  Request a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                </Box>
                <Box component="a" href={WA(cfg.noun, BASE, v.partNumber)} target="_blank" rel="noopener" sx={btn(false)}>
                  Ask on WhatsApp
                </Box>
              </Box>
              <Box sx={{ mt: 1.5, fontSize: '0.85rem', color: T.body }}>
                Price and lead time confirmed on your quote.{' '}
                <Box component="a" href={SITE[v.brand]} target="_blank" rel="noopener" sx={{ color: T.greenDark, fontWeight: 700 }}>Visit the {v.brand} website</Box>
              </Box>

              {/* ordering reassurance */}
              <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, borderRadius: '18px', border: `1px solid ${T.border}`, bgcolor: '#fff', overflow: 'hidden' }}>
                {[
                  { icon: <ShieldOutlinedIcon />, t: `${v.material} body`, d: `Rated to ${v.pressureRating}` },
                  { icon: <VerifiedOutlinedIcon />, t: 'Certificates on request', d: 'Ask for material or test certificates when you order' },
                  { icon: <SupportAgentOutlinedIcon />, t: 'UK support', d: 'Help choosing the right model' },
                  { icon: <LocalShippingOutlinedIcon />, t: 'UK delivery', d: 'Free on orders over £150' },
                ].map((x, i) => (
                  <Box key={x.t} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, p: 2, borderTop: { xs: i ? `1px solid ${T.border}` : 0, sm: i > 1 ? `1px solid ${T.border}` : 0 }, borderLeft: { sm: i % 2 ? `1px solid ${T.border}` : 0 } }}>
                    <Box sx={{ flexShrink: 0, width: 38, height: 38, borderRadius: '12px', bgcolor: T.greenSoft, color: T.greenDark, display: 'grid', placeItems: 'center', '& svg': { fontSize: 20 } }}>{x.icon}</Box>
                    <Box>
                      <Box sx={{ fontSize: '0.9rem', fontWeight: 800, color: T.ink }}>{x.t}</Box>
                      <Box sx={{ fontSize: '0.8rem', color: T.body, lineHeight: 1.45 }}>{x.d}</Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Specifications: full width, two columns of rows, then three help cards */}
      <Box component="section" aria-labelledby="h2-spec" sx={{ pt: { xs: 2, md: 2 }, pb: { xs: 6, md: 8 } }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2, md: 4 } }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 1, mb: 2 }}>
            <Box component="h2" id="h2-spec" sx={{ m: 0, fontSize: { xs: '1.5rem', md: '1.9rem' }, fontWeight: 800, letterSpacing: '-0.025em', color: T.ink }}>Specifications</Box>
            <Box component="p" sx={{ m: 0, fontSize: '0.9rem', color: T.body }}>{v.description}</Box>
          </Box>
          <Box component="dl" sx={{
            m: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, borderRadius: '18px', border: `1px solid ${T.border}`, overflow: 'hidden', bgcolor: '#fff',
            '& > div': { display: 'grid', gridTemplateColumns: { xs: '140px 1fr', sm: '200px 1fr' }, borderTop: `1px solid ${T.border}` },
            '& > div:nth-of-type(1), & > div:nth-of-type(2)': { borderTop: { md: 0 } },
            '& > div:nth-of-type(1)': { borderTop: 0 },
            '& > div:nth-of-type(odd)': { borderRight: { md: `1px solid ${T.border}` }, bgcolor: { xs: '#FAFCFA', md: 'transparent' } },
            '& > div:nth-of-type(4n+1), & > div:nth-of-type(4n+2)': { bgcolor: { md: '#FAFCFA' } },
            '& dt': { px: 2.25, py: 1.5, fontSize: '0.85rem', fontWeight: 600, color: T.body },
            '& dd': { m: 0, px: 2.25, py: 1.5, fontSize: '0.92rem', fontWeight: 700, color: T.ink },
          }}>
            {specs.map(([k, val]) => (
              <div key={k}><dt>{k}</dt><dd>{val}</dd></div>
            ))}
          </Box>

          <Box sx={{ mt: 2.5, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
            {[
              { ...cfg.guide, href: BASE, ext: false, bg: 'linear-gradient(135deg, #EEF9EA 0%, #EAF4FF 100%)' },
              { k: 'Ordering', t: 'Certificates and delivery', d: 'Ask for material or approval certificates with your quote. Free UK delivery on orders over £150.', cta: 'Delivery information', href: '/delivery', ext: false, bg: 'linear-gradient(135deg, #FFF7E6 0%, #FFFDF5 100%)' },
              { k: 'Need help?', t: 'Talk to our team', d: 'Send your pressure, media and connection and we’ll confirm the right model, or call +44 7368 137917.', cta: 'Ask on WhatsApp', href: WA(cfg.noun, BASE, v.partNumber), ext: true, bg: 'linear-gradient(135deg, #F3EEFF 0%, #EAF4FF 100%)' },
            ].map(c => (
              <Box key={c.k} sx={{ display: 'flex', flexDirection: 'column', p: 3, borderRadius: '22px', background: c.bg, border: `1px solid ${T.border}` }}>
                <Box sx={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase !important', color: T.greenDark, mb: 1 }}>{c.k}</Box>
                <Box sx={{ fontSize: '1.08rem', fontWeight: 800, color: T.ink, mb: 0.75 }}>{c.t}</Box>
                <Box component="p" sx={{ m: 0, mb: 2, flex: 1, fontSize: '0.9rem', lineHeight: 1.6, color: T.body }}>{c.d}</Box>
                <Box component={c.ext ? 'a' : Link} href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener' } : {})} sx={{ ...btn(false), alignSelf: 'flex-start', py: 1 }}>
                  {c.cta} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Related */}
      {related.length > 0 && (
        <Box component="section" aria-labelledby="h2-rel" sx={{ py: { xs: 6, md: 8 }, bgcolor: T.surface }}>
          <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2, md: 4 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 1, mb: 2.5 }}>
              <Box component="h2" id="h2-rel" sx={{ m: 0, fontSize: { xs: '1.5rem', md: '1.9rem' }, fontWeight: 800, letterSpacing: '-0.025em', color: T.ink }}>More {seriesName(cfg, v)} models</Box>
              <Box component={Link} href={`${BASE}/products?series=${encodeURIComponent(v.series)}`} sx={{ fontSize: '0.9rem', fontWeight: 700, color: T.greenDark, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                All {sameSeries.length + 1} models <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
              </Box>
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: { xs: 1.25, md: 2 } }}>
              {related.map(r => (
                <Box key={r.id} component={Link} href={`${BASE}/products/${r.id}`} sx={{ display: 'block', p: 1.5, borderRadius: '20px', bgcolor: '#fff', border: `1px solid ${T.border}`, textDecoration: 'none', transition: 'all .2s', '&:hover': { borderColor: '#BFE5B3', transform: 'translateY(-3px)', boxShadow: T.shadowHover } }}>
                  <Box sx={{ aspectRatio: '4 / 3', borderRadius: '14px', bgcolor: T.surface, display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
                    <Box component="img" src={r.imageUrl} alt={`${r.id} ${cfg.noun}`} loading="lazy" sx={{ width: '70%', height: '75%', objectFit: 'contain', mixBlendMode: 'multiply' }} />
                  </Box>
                  <Box sx={{ mt: 1.25, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontWeight: 700, fontSize: '0.86rem', color: T.ink }}>{r.partNumber}</Box>
                  <Box sx={{ mt: 0.25, fontSize: '0.8rem', color: T.body }}>{r.connectionSize} · {r.configuration}</Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      )}

      <RFQModal open={modalOpen} onClose={() => setModalOpen(false)} product={rfq} />
    </Box>
  )
}
