'use client'

// One product page per part for the hydrogen & high pressure group (HP fittings,
// pipe fittings, cone & threaded nipples, seals & glands, manifolds, tubing and the
// hydrogen-cryogenic part lists). Same look as the HP valve product page
// (high-pressure/valves/_shared/HPValveDetail.tsx), but every value comes in as a prop
// from a server page, so the big data files stay out of the browser bundle.

import { Fragment, useState } from 'react'
import Link from 'next/link'
import { Box } from '@mui/material'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded'
import CheckRoundedIcon from '@mui/icons-material/CheckRounded'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined'
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import RFQModal from '@/src/app/Common/RFQCard/RFQModal'
import { type ProductForRFQ } from '@/src/app/Common/RFQCard/RequestForQuoteCard'
import { T, textReset } from '@/src/app/Landing/modern/tokens'

const LOGO: Record<string, [src: string, h: number]> = {
  Panam: ['https://pblol2.blob.core.windows.net/valvenok-images/brands/panam-logo.png', 32],
  Hiflux: ['https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png', 21],
  Youngdo: ['https://pblol2.blob.core.windows.net/valvenok-images/brands/youngdo-logo.png', 26],
}
const SITE: Record<string, string> = { Panam: 'https://www.panamvalve.com/', Hiflux: 'https://www.hiflux.uk.com/' }
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'

export type PartCard = { href: string; code: string; sub: string; imageUrl: string }

export type PartDetailProps = {
  partNumber: string
  /** Descriptive name, starting with the part number: the H1 */
  name: string
  brand: string
  imageUrl: string
  /** Small label above the H1, e.g. "Hex nipple · Panam" */
  eyebrow: string
  /** Chip on the photo, e.g. "690 bar" */
  badge?: string
  intro: string
  /** Up to four short facts under the intro */
  keyFacts: [string, string][]
  specs: [string, string][]
  /** Line next to the Specifications heading */
  specNote?: string
  /** First reassurance tile, e.g. ["SS 316 body", "Rated to 690 bar"] */
  material?: [string, string]
  back: { href: string; label: string }
  guide: { k: string; t: string; d: string; cta: string; href: string }
  related: PartCard[]
  relatedTitle: string
  relatedAll?: { href: string; label: string }
  rfq: { category: string; categoryId: string; subCategory: string; size?: string }
  /** Page path, for the WhatsApp message */
  path: string
  /** Product line without a part number: plain H1, no copy button */
  codeless?: boolean
}

// Units keep their case under the site-wide capitalise rule
function Units({ s }: { s: string }) {
  const parts = s.split(/\b(bar|psi|mm|MPa)\b/)
  return <>{parts.map((p, i) => (i % 2 ? <span key={i} className="nocap">{p}</span> : <Fragment key={i}>{p}</Fragment>))}</>
}

const btn = (primary: boolean) => ({
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1, px: 3, py: 1.4, borderRadius: 999, fontWeight: 700, fontSize: '0.95rem',
  textDecoration: 'none', cursor: 'pointer', fontFamily: 'inherit', transition: 'all .2s',
  ...(primary
    ? { border: 0, bgcolor: T.green, color: T.greenDeep, '&:hover': { bgcolor: '#55C93E' } }
    : { bgcolor: '#fff', color: T.ink, border: `1px solid ${T.border}`, '&:hover': { borderColor: T.greenDark, color: T.greenDark } }),
}) as const

export default function PartDetail(p: PartDetailProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const rest = p.name.startsWith(p.partNumber) ? p.name.slice(p.partNumber.length).trim() : p.name
  const wa = `https://wa.me/447368137917?text=${encodeURIComponent(`Hello Valvenok, I have a question about ${p.partNumber} (https://www.valvenok.com${p.path}).`)}`
  const rfq: ProductForRFQ = {
    id: p.partNumber, name: p.name, brand: p.brand, category: p.rfq.category, categoryId: p.rfq.categoryId, subCategory: p.rfq.subCategory,
    thumbnail: p.imageUrl, description: p.intro, keySpecs: p.specs.map(([label, value]) => ({ label, value })),
    variantInfo: { count: 1, sizeRange: p.rfq.size ?? '' },
  }
  const copy = () => { navigator.clipboard?.writeText(p.partNumber); setCopied(true); setTimeout(() => setCopied(false), 1500) }
  const logo = LOGO[p.brand]

  return (
    <Box sx={{ ...textReset, bgcolor: '#fff' }}>
      {/* Top: photo + key facts */}
      <Box component="section" sx={{ background: 'linear-gradient(180deg, #F6FAF5 0%, #FFFFFF 100%)', pt: { xs: 3, md: 5 }, pb: { xs: 4, md: 5 } }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2, md: 4 } }}>
          <Box component={Link} href={p.back.href} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mb: 2.5, fontSize: '0.88rem', fontWeight: 700, color: T.greenDark, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
            <ArrowBackRoundedIcon sx={{ fontSize: 17 }} /> {p.back.label}
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: '1fr 1fr' }, gap: { xs: 3, md: 6 }, alignItems: 'center' }}>
            <Box sx={{ position: { md: 'sticky' }, top: { md: 150 } }}>
              <Box sx={{ position: 'relative', aspectRatio: { xs: '1 / 1', md: '5 / 4' }, borderRadius: '28px', bgcolor: '#fff', border: `1px solid ${T.border}`, boxShadow: T.shadow, display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
                <Box component="img" src={p.imageUrl} alt={p.name} sx={{ width: '70%', height: '74%', objectFit: 'contain' }} />
                {logo && <Box component="img" src={logo[0]} alt={p.brand} sx={{ position: 'absolute', top: 18, left: 18, height: logo[1], maxWidth: 110, objectFit: 'contain' }} />}
                {p.badge && <Box sx={{ position: 'absolute', top: 16, right: 16, px: 1.5, py: 0.6, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: '0.8rem', fontWeight: 800 }}><Units s={p.badge} /></Box>}
              </Box>
            </Box>

            <Box>
              <Box component="span" sx={{ display: 'inline-block', mb: 1.5, px: 1.25, py: 0.4, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: '0.78rem', fontWeight: 700, color: T.ink }}>{p.eyebrow}</Box>
              {p.codeless ? (
                <Box component="h1" sx={{ m: 0, color: T.ink, fontSize: { xs: '1.8rem', md: '2.4rem' }, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1 }}><Units s={p.name} /></Box>
              ) : (<>
              <Box component="h1" sx={{ m: 0, color: T.ink }}>
                <Box component="span" sx={{ display: 'block', fontSize: { xs: '1.9rem', md: '2.6rem' }, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, fontFamily: `${MONO} !important`, wordBreak: 'break-word' }}>{p.partNumber}</Box>
                {rest && <Box component="span" sx={{ display: 'block', mt: 1, fontSize: { xs: '1.15rem', md: '1.35rem' }, fontWeight: 700, lineHeight: 1.35 }}><Units s={rest} /></Box>}
              </Box>
              <Box component="button" type="button" onClick={copy} aria-label="Copy part number" sx={{ mt: 1.25, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.5, px: 1.25, py: 0.6, borderRadius: 999, border: `1px solid ${T.border}`, bgcolor: '#fff', fontFamily: 'inherit', fontSize: '0.78rem', fontWeight: 700, color: copied ? T.greenDark : T.body }}>
                {copied ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : <ContentCopyRoundedIcon sx={{ fontSize: 14 }} />} {copied ? 'Copied' : 'Copy part number'}
              </Box>
              </>)}
              <Box component="p" sx={{ m: 0, mt: 1.5, fontSize: '0.95rem', lineHeight: 1.7, color: T.body }}><Units s={p.intro} /></Box>

              {p.keyFacts.length > 0 && (
                <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: `repeat(${Math.min(p.keyFacts.length, 4)}, 1fr)` }, gap: 1 }}>
                  {p.keyFacts.map(([k, val]) => (
                    <Box key={k} sx={{ p: 1.5, borderRadius: '14px', bgcolor: '#fff', border: `1px solid ${T.border}` }}>
                      <Box sx={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase !important', color: T.muted }}>{k}</Box>
                      <Box sx={{ mt: 0.25, fontSize: '0.92rem', fontWeight: 800, color: T.ink, lineHeight: 1.3 }}><Units s={val} /></Box>
                    </Box>
                  ))}
                </Box>
              )}

              <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.25 }}>
                <Box component="button" type="button" onClick={() => setModalOpen(true)} sx={btn(true)}>Request a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
                <Box component="a" href={wa} target="_blank" rel="noopener" sx={btn(false)}>Ask on WhatsApp</Box>
              </Box>
              <Box sx={{ mt: 1.5, fontSize: '0.85rem', color: T.body }}>
                Price and lead time confirmed on your quote.
                {SITE[p.brand] && <>{' '}<Box component="a" href={SITE[p.brand]} target="_blank" rel="noopener" sx={{ color: T.greenDark, fontWeight: 700 }}>Visit the {p.brand} website</Box></>}
              </Box>

              <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, borderRadius: '18px', border: `1px solid ${T.border}`, bgcolor: '#fff', overflow: 'hidden' }}>
                {[
                  ...(p.material ? [{ icon: <ShieldOutlinedIcon />, t: p.material[0], d: p.material[1] }] : []),
                  { icon: <VerifiedOutlinedIcon />, t: 'Certificates on request', d: 'Ask for material or test certificates when you order' },
                  { icon: <SupportAgentOutlinedIcon />, t: 'UK support', d: 'Help choosing the right part' },
                  { icon: <LocalShippingOutlinedIcon />, t: 'UK delivery', d: 'Free on orders over £150' },
                ].map((x, i) => (
                  <Box key={x.t} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, p: 2, borderTop: { xs: i ? `1px solid ${T.border}` : 0, sm: i > 1 ? `1px solid ${T.border}` : 0 }, borderLeft: { sm: i % 2 ? `1px solid ${T.border}` : 0 } }}>
                    <Box sx={{ flexShrink: 0, width: 38, height: 38, borderRadius: '12px', bgcolor: T.greenSoft, color: T.greenDark, display: 'grid', placeItems: 'center', '& svg': { fontSize: 20 } }}>{x.icon}</Box>
                    <Box>
                      <Box sx={{ fontSize: '0.9rem', fontWeight: 800, color: T.ink }}><Units s={x.t} /></Box>
                      <Box sx={{ fontSize: '0.8rem', color: T.body, lineHeight: 1.45 }}><Units s={x.d} /></Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Specifications: a real table, in the server HTML */}
      <Box component="section" aria-labelledby="h2-spec" sx={{ pt: 2, pb: { xs: 6, md: 8 } }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2, md: 4 } }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 1, mb: 2 }}>
            <Box component="h2" id="h2-spec" sx={{ m: 0, fontSize: { xs: '1.5rem', md: '1.9rem' }, fontWeight: 800, letterSpacing: '-0.025em', color: T.ink }}>Specifications</Box>
            {p.specNote && <Box component="p" sx={{ m: 0, fontSize: '0.9rem', color: T.body }}><Units s={p.specNote} /></Box>}
          </Box>
          <Box sx={{ borderRadius: '18px', border: `1px solid ${T.border}`, overflow: 'hidden', bgcolor: '#fff' }}>
            <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', '& th, & td': { textAlign: 'left', px: 2.25, py: 1.5, borderTop: `1px solid ${T.border}`, verticalAlign: 'top' }, '& tr:first-of-type th, & tr:first-of-type td': { borderTop: 0 }, '& tr:nth-of-type(odd)': { bgcolor: '#FAFCFA' }, '& th': { width: { xs: '42%', sm: 260 }, fontSize: '0.85rem', fontWeight: 600, color: T.body }, '& td': { fontSize: '0.92rem', fontWeight: 700, color: T.ink } }}>
              <caption style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{p.partNumber} specifications</caption>
              <tbody>
                {p.specs.map(([k, val]) => (
                  <tr key={k}><th scope="row"><Units s={k} /></th><td><Units s={val} /></td></tr>
                ))}
              </tbody>
            </Box>
          </Box>

          <Box sx={{ mt: 2.5, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
            {[
              { ...p.guide, ext: false, bg: 'linear-gradient(135deg, #EEF9EA 0%, #EAF4FF 100%)' },
              { k: 'Ordering', t: 'Certificates and delivery', d: 'Ask for material or test certificates with your quote. Free UK delivery on orders over £150.', cta: 'Delivery information', href: '/delivery', ext: false, bg: 'linear-gradient(135deg, #FFF7E6 0%, #FFFDF5 100%)' },
              { k: 'Need help?', t: 'Talk to our team', d: 'Send your pressure, media and connections and we’ll confirm the right part, or call +44 7368 137917.', cta: 'Ask on WhatsApp', href: wa, ext: true, bg: 'linear-gradient(135deg, #F3EEFF 0%, #EAF4FF 100%)' },
            ].map(c => (
              <Box key={c.k} sx={{ display: 'flex', flexDirection: 'column', p: 3, borderRadius: '22px', background: c.bg, border: `1px solid ${T.border}` }}>
                <Box sx={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase !important', color: T.greenDark, mb: 1 }}>{c.k}</Box>
                <Box sx={{ fontSize: '1.08rem', fontWeight: 800, color: T.ink, mb: 0.75 }}>{c.t}</Box>
                <Box component="p" sx={{ m: 0, mb: 2, flex: 1, fontSize: '0.9rem', lineHeight: 1.6, color: T.body }}><Units s={c.d} /></Box>
                <Box component={c.ext ? 'a' : Link} href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener' } : {})} sx={{ ...btn(false), alignSelf: 'flex-start', py: 1 }}>
                  {c.cta} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {p.related.length > 0 && (
        <Box component="section" aria-labelledby="h2-rel" sx={{ py: { xs: 6, md: 8 }, bgcolor: T.surface }}>
          <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2, md: 4 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 1, mb: 2.5 }}>
              <Box component="h2" id="h2-rel" sx={{ m: 0, fontSize: { xs: '1.5rem', md: '1.9rem' }, fontWeight: 800, letterSpacing: '-0.025em', color: T.ink }}>{p.relatedTitle}</Box>
              {p.relatedAll && (
                <Box component={Link} href={p.relatedAll.href} sx={{ fontSize: '0.9rem', fontWeight: 700, color: T.greenDark, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                  {p.relatedAll.label} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
                </Box>
              )}
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: { xs: 1.25, md: 2 } }}>
              {p.related.map(r => (
                <Box key={r.href} component={Link} href={r.href} sx={{ display: 'block', p: 1.5, borderRadius: '20px', bgcolor: '#fff', border: `1px solid ${T.border}`, textDecoration: 'none', transition: 'all .2s', '&:hover': { borderColor: '#BFE5B3', transform: 'translateY(-3px)', boxShadow: T.shadowHover } }}>
                  <Box sx={{ aspectRatio: '4 / 3', borderRadius: '14px', bgcolor: T.surface, display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
                    <Box component="img" src={r.imageUrl} alt={r.code} loading="lazy" sx={{ width: '70%', height: '75%', objectFit: 'contain', mixBlendMode: 'multiply' }} />
                  </Box>
                  <Box sx={{ mt: 1.25, fontFamily: MONO, fontWeight: 700, fontSize: '0.86rem', color: T.ink, wordBreak: 'break-word' }}>{r.code}</Box>
                  <Box sx={{ mt: 0.25, fontSize: '0.8rem', color: T.body }}><Units s={r.sub} /></Box>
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
