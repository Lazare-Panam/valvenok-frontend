'use client';

// Quality & Standards page, redesigned 15 Dec 2026 in the light About / JOSCAR style
// (same tokens and section helpers). Same facts as before; claims kept to what the
// site already states (JOSCAR, BVAA, EN 10204 3.1 with 3.2 on request, certification
// varies by product).

import React from 'react';
import Link from 'next/link';
import { Box } from '@mui/material';
import type { SvgIconComponent } from '@mui/icons-material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import EngineeringOutlinedIcon from '@mui/icons-material/EngineeringOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import SpeedOutlinedIcon from '@mui/icons-material/SpeedOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import RequestQuoteOutlinedIcon from '@mui/icons-material/RequestQuoteOutlined';
import HelpOutlineRoundedIcon from '@mui/icons-material/HelpOutlineRounded';
import { T, textReset } from '@/src/app/Landing/modern/tokens';
import { PASTELS } from '@/src/app/Common/LightMotion';
import { wrap, Kicker, H2, Lead, pillBtn } from '@/src/app/hydrogen-cryogenic/components/HydrogenHub';

const JOSCAR_LOGO = 'https://pblol2.blob.core.windows.net/valvenok-images/joscar-registered.png';
const BVAA_LOGO = 'https://pblol2.blob.core.windows.net/valvenok-images/certfiicates/bvaa-logo.png';

const PILLARS: { icon: SvgIconComponent; title: string; body: string; href?: string }[] = [
  { icon: VerifiedOutlinedIcon, title: 'JOSCAR Registered', body: 'Valvenok is registered on JOSCAR, the supplier register used by the UK aerospace, defence and security sectors. The assessment covers finance, quality, safety, cyber security and governance, and is renewed every year.', href: '/joscar-registered' },
  { icon: GroupsOutlinedIcon, title: 'BVAA Member', body: 'Valvenok is a member of the British Valve & Actuator Association, the UK trade association for the valve and actuator industry, with access to its technical reports, guides and brand-independent training.', href: '/bvaa-member' },
  { icon: EngineeringOutlinedIcon, title: 'Careful Product Selection', body: 'Products in our catalogue come from established manufacturers. We check technical specifications, material certificates, pressure ratings and traceability before a product is listed.' },
  { icon: Inventory2OutlinedIcon, title: 'Traceable Supply', body: 'Material traceability documents are available for applicable product lines. Certificates of conformity, material test reports and pressure test records can be requested; availability varies by product.' },
  { icon: HandshakeOutlinedIcon, title: 'Manufacturer Partners', body: 'We work with established manufacturers and review their quality and certification documents as part of supplier selection. Certification varies by manufacturer and model.' },
];

const DOCS: { icon: SvgIconComponent; t: string; b: string }[] = [
  { icon: DescriptionOutlinedIcon, t: 'Certificate of conformity', b: 'Confirms the goods supplied match the order and specification.' },
  { icon: ScienceOutlinedIcon, t: 'EN 10204 3.1 material certificate', b: 'Material test report from the manufacturer; 3.2 on request where the product line allows it.' },
  { icon: SpeedOutlinedIcon, t: 'Pressure test record', b: 'Shell and seat test results, for product lines that are tested to a standard such as BS EN 12266.' },
  { icon: FactCheckOutlinedIcon, t: 'Approval certificates', b: 'PED, ATEX, fire-safe, hydrogen or marine approvals, where the model carries them.' },
];

const STEPS: { icon: SvgIconComponent; t: string; b: string }[] = [
  { icon: RequestQuoteOutlinedIcon, t: 'Ask at quote stage', b: 'List the documents you need with your enquiry, so we can confirm what the product line can supply.' },
  { icon: FactCheckOutlinedIcon, t: 'We confirm before you order', b: 'We confirm which certificates the product line can supply before you place the order.' },
  { icon: HelpOutlineRoundedIcon, t: 'Questions answered', b: 'Our team can explain what each certificate covers and which standard applies to your product.' },
];

const STANDARDS = [
  'ISO 9001 Quality Management (manufacturers)',
  'PED 2014/68/EU Pressure Equipment',
  'ATEX Directive',
  'BS EN 12266 Valve Testing',
  'NACE MR0175 / ISO 15156',
  'Material Certificates To EN 10204 3.1 / 3.2',
  'Hydrogen Service Components',
  'API 607 Fire Safe',
];

const MATERIALS = [
  { grade: 'SS316 / SS316L', use: 'Corrosion-resistant instrumentation and process valves' },
  { grade: 'SS304 / SS304L', use: 'General purpose stainless applications' },
  { grade: 'Carbon Steel (A105)', use: 'High-pressure pipeline and flanged components' },
  { grade: 'Duplex / Super Duplex', use: 'Offshore and subsea environments' },
  { grade: 'Hastelloy C276', use: 'Highly corrosive chemical service' },
  { grade: 'PTFE / PEEK', use: 'Seat and seal materials for aggressive media' },
  { grade: 'Inconel 625', use: 'High-temperature and cryogenic applications' },
];

const FAQS: { q: string; a: string; icon: SvgIconComponent }[] = [
  { icon: ScienceOutlinedIcon, q: 'Can I get a material certificate with my order?', a: 'Yes, for applicable product lines. EN 10204 3.1 material certificates are the usual standard and 3.2 is available on request where the product line allows it. Ask at quote stage so we can confirm.' },
  { icon: FactCheckOutlinedIcon, q: 'Are your products PED or ATEX certified?', a: 'Certification varies by product and model. Many lines are available to PED 2014/68/EU and ATEX, and each product page or data sheet states the approvals that model carries.' },
  { icon: VerifiedOutlinedIcon, q: 'What does JOSCAR registration mean for my order?', a: 'If you buy for an aerospace, defence or security programme, you can read our assessment on the JOSCAR register instead of sending your own supplier questionnaire. It covers the company, not individual products.' },
  { icon: SpeedOutlinedIcon, q: 'Do you supply pressure test records?', a: 'For product lines tested to a standard such as BS EN 12266, pressure test records can be requested. Availability varies by product, so ask with your enquiry.' },
  { icon: HelpOutlineRoundedIcon, q: 'Who do I ask about project documentation?', a: 'Contact our team with the project’s document list. We will confirm what each product line can supply before you place the order.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const card = { p: { xs: 2.25, md: 2.75 }, borderRadius: '20px', bgcolor: '#fff', border: `1px solid ${T.border}` } as const;
const iconBox = (bg: string, fg: string) => ({ flexShrink: 0, width: 44, height: 44, borderRadius: '14px', bgcolor: bg, color: fg, display: 'grid', placeItems: 'center' }) as const;

export default function QualityPage() {
  return (
    <Box sx={{ ...textReset, bgcolor: '#fff' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ── HERO ── */}
      <Box component="section" sx={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg, #F3FAF1 0%, #FFFFFF 100%)', pt: { xs: 5, md: 8 }, pb: { xs: 5, md: 7 } }}>
        <Box aria-hidden sx={{ position: 'absolute', right: '-10%', top: '-30%', width: 720, height: 720, borderRadius: '50%', background: 'radial-gradient(circle, rgba(97,214,73,0.14), transparent 65%)' }} />
        <Box sx={{ ...wrap, position: 'relative', display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: '1.1fr 0.9fr' }, gap: { xs: 4, md: 7 }, alignItems: 'center' }}>
          <Box>
            <Kicker>Our commitment</Kicker>
            <Box component="h1" sx={{ m: 0, fontSize: { xs: '2.5rem', md: '3.8rem' }, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.02, color: T.ink }}>
              Quality &amp;{' '}
              <Box component="span" sx={{ background: `linear-gradient(90deg, ${T.greenDark}, #4CC23A)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Standards</Box>
            </Box>
            <Box component="p" sx={{ m: 0, mt: 2.5, maxWidth: 580, fontSize: { xs: '1.02rem', md: '1.12rem' }, lineHeight: 1.7, color: T.body }}>
              How we choose what we sell, the documents we can supply with it, and the standards our products are built to. Certification and traceability vary by product, so we confirm what comes with the goods before you order.
            </Box>
            <Box sx={{ mt: 3.5, display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              <Box component={Link} href="/contact" sx={pillBtn(true)}>Ask about documents <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
              <Box component="a" href="#documents" sx={pillBtn(false)}>What we can supply</Box>
            </Box>
          </Box>

          {/* accreditation cards */}
          <Box sx={{ display: 'grid', gap: 1.5 }}>
            {[
              { logo: JOSCAR_LOGO, t: 'JOSCAR registered', b: 'Aerospace, defence and security supplier register', href: '/joscar-registered' },
              { logo: BVAA_LOGO, t: 'BVAA member', b: 'British Valve & Actuator Association', href: '/bvaa-member' },
            ].map((a) => (
              <Box key={a.t} component={Link} href={a.href} sx={{ ...card, display: 'flex', alignItems: 'center', gap: 2, textDecoration: 'none', boxShadow: T.shadow, transition: 'transform .2s, box-shadow .2s', '&:hover': { transform: 'translateY(-3px)', boxShadow: T.shadowHover } }}>
                <Box sx={{ flexShrink: 0, width: 72, height: 72, borderRadius: '18px', bgcolor: '#fff', border: `1px solid ${T.border}`, display: 'grid', placeItems: 'center' }}>
                  <Box component="img" src={a.logo} alt={a.t} sx={{ maxWidth: 56, maxHeight: 56, objectFit: 'contain' }} />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ fontSize: '1.1rem', fontWeight: 800, color: T.ink }}>{a.t}</Box>
                  <Box sx={{ fontSize: '0.88rem', color: T.body }}>{a.b}</Box>
                </Box>
                <ArrowForwardRoundedIcon sx={{ color: T.greenDark }} />
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* ── PILLARS ── */}
      <Box component="section" aria-labelledby="h2-how" sx={{ py: { xs: 7, md: 10 } }}>
        <Box sx={wrap}>
          <Box sx={{ mb: 4 }}>
            <Kicker>How we work</Kicker>
            <H2 id="h2-how">How We Look After Quality</H2>
            <Lead>From the companies we register with to the manufacturers we buy from.</Lead>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(3, 1fr)' }, gap: 2 }}>
            {PILLARS.map(({ icon: Icon, title, body, href }, i) => {
              const p = PASTELS[i % PASTELS.length];
              return (
                <Box key={title} sx={{ ...card, background: `linear-gradient(160deg, ${p.tint} 0%, #fff 70%)` }}>
                  <Box sx={iconBox('#fff', p.ink)}><Icon /></Box>
                  <Box component="h3" sx={{ m: 0, mt: 2, fontSize: '1.12rem', fontWeight: 800, color: T.ink }}>{title}</Box>
                  <Box component="p" sx={{ m: 0, mt: 0.75, fontSize: '0.94rem', lineHeight: 1.7, color: T.body }}>{body}</Box>
                  {href && (
                    <Box component={Link} href={href} sx={{ mt: 1.5, display: 'inline-flex', alignItems: 'center', gap: 0.5, fontSize: '0.88rem', fontWeight: 700, color: T.greenDark, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                      Read more <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>

      {/* ── DOCUMENTS ── */}
      <Box component="section" id="documents" aria-labelledby="h2-docs" sx={{ py: { xs: 7, md: 10 }, bgcolor: T.surface, scrollMarginTop: 140 }}>
        <Box sx={wrap}>
          <Box sx={{ mb: 4 }}>
            <Kicker>Documents</Kicker>
            <H2 id="h2-docs">Certificates We Can Supply</H2>
            <Lead>Available for applicable product lines. What comes with each product is confirmed on the quote.</Lead>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 1.5 }}>
            {DOCS.map(({ icon: Icon, t, b }) => (
              <Box key={t} sx={card}>
                <Box sx={iconBox(T.greenSoft, T.greenDark)}><Icon /></Box>
                <Box component="h3" sx={{ m: 0, mt: 1.75, fontSize: '1.02rem', fontWeight: 800, color: T.ink }}>{t}</Box>
                <Box component="p" sx={{ m: 0, mt: 0.5, fontSize: '0.9rem', lineHeight: 1.6, color: T.body }}>{b}</Box>
              </Box>
            ))}
          </Box>

          <Box sx={{ mt: { xs: 5, md: 7 }, position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: { xs: 3, md: 4 } }}>
            <Box aria-hidden sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', top: 27, left: '9%', right: '9%', height: 2, background: `repeating-linear-gradient(90deg, ${T.green} 0 10px, transparent 10px 18px)` }} />
            {STEPS.map(({ icon: Icon, t, b }, i) => (
              <Box key={t} sx={{ position: 'relative', display: 'flex', flexDirection: { xs: 'row', md: 'column' }, alignItems: { xs: 'flex-start', md: 'center' }, textAlign: { md: 'center' }, gap: 2 }}>
                <Box sx={{ position: 'relative', flexShrink: 0, width: 56, height: 56, borderRadius: '50%', bgcolor: '#fff', border: `2px solid ${T.green}`, color: T.greenDark, display: 'grid', placeItems: 'center', boxShadow: `0 0 0 6px ${T.surface}` }}>
                  <Icon />
                  <Box component="span" sx={{ position: 'absolute', top: -6, right: -6, width: 22, height: 22, borderRadius: '50%', bgcolor: T.greenDeep, color: '#fff', fontSize: '0.72rem', fontWeight: 800, display: 'grid', placeItems: 'center' }}>{i + 1}</Box>
                </Box>
                <Box>
                  <Box component="h3" sx={{ m: 0, fontSize: '1.05rem', fontWeight: 800, color: T.ink }}>{t}</Box>
                  <Box component="p" sx={{ m: 0, mt: 0.5, fontSize: '0.92rem', color: T.body, lineHeight: 1.6, maxWidth: 320, mx: { md: 'auto' } }}>{b}</Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* ── STANDARDS + MATERIALS ── */}
      <Box component="section" aria-labelledby="h2-std" sx={{ py: { xs: 7, md: 10 } }}>
        <Box sx={{ ...wrap, display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: '0.9fr 1.1fr' }, gap: { xs: 5, md: 6 }, alignItems: 'start' }}>
          <Box>
            <Kicker>Standards</Kicker>
            <H2 id="h2-std">Standards &amp; Compliance</H2>
            <Box component="p" sx={{ m: 0, mb: 2.5, fontSize: '1rem', lineHeight: 1.75, color: T.body }}>
              Our products are built to recognised standards for pressure equipment, materials and testing. Which standards apply depends on the product and model, and each product page or data sheet lists them.
            </Box>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1 }}>
              {STANDARDS.map((s) => (
                <Box component="li" key={s} sx={{ display: 'flex', alignItems: 'center', gap: 1.25, px: 1.75, py: 1.25, borderRadius: '14px', bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: '0.95rem', fontWeight: 600, color: T.ink }}>
                  <Box sx={{ flexShrink: 0, width: 24, height: 24, borderRadius: '50%', bgcolor: T.green, color: '#fff', display: 'grid', placeItems: 'center' }}><CheckRoundedIcon sx={{ fontSize: 16 }} /></Box>
                  {s}
                </Box>
              ))}
            </Box>
          </Box>

          <Box>
            <Kicker>Materials</Kicker>
            <Box component="h2" sx={{ m: 0, mb: 1.5, fontSize: { xs: '1.6rem', md: '2rem' }, fontWeight: 800, letterSpacing: '-0.03em', color: T.ink }}>Material Grades In Our Range</Box>
            <Box component="p" sx={{ m: 0, mb: 2.5, fontSize: '1rem', lineHeight: 1.75, color: T.body }}>
              The main body, trim and seal materials across our product lines, and where they are typically used.
            </Box>
            <Box component="table" sx={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0, borderRadius: '18px', overflow: 'hidden', border: `1px solid ${T.border}`, fontSize: '0.95rem' }}>
              <Box component="thead">
                <Box component="tr" sx={{ bgcolor: T.greenSoft }}>
                  {['Material grade', 'Typical application'].map((h) => (
                    <Box component="th" key={h} scope="col" sx={{ textAlign: 'left', px: 2, py: 1.4, fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase !important', color: T.greenDark }}>{h}</Box>
                  ))}
                </Box>
              </Box>
              <Box component="tbody">
                {MATERIALS.map((m, i) => (
                  <Box component="tr" key={m.grade} sx={{ bgcolor: i % 2 ? T.surface : '#fff' }}>
                    <Box component="th" scope="row" sx={{ textAlign: 'left', px: 2, py: 1.5, fontWeight: 800, color: T.ink, borderTop: `1px solid ${T.border}`, whiteSpace: { sm: 'nowrap' } }}>{m.grade}</Box>
                    <Box component="td" sx={{ px: 2, py: 1.5, color: T.body, borderTop: `1px solid ${T.border}` }}>{m.use}</Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* ── FAQ ── */}
      <Box component="section" aria-labelledby="h2-faq" sx={{ py: { xs: 7, md: 10 }, bgcolor: T.surface }}>
        <Box sx={{ ...wrap, maxWidth: 900 }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Kicker>FAQ</Kicker>
            <H2 id="h2-faq">Quality Questions</H2>
          </Box>
          <Box sx={{ display: 'grid', gap: 1.25 }}>
            {FAQS.map(({ q, a, icon: Icon }, i) => (
              <Box component="details" key={q} open={i === 0}
                sx={{
                  borderRadius: '16px', bgcolor: '#fff', border: `1px solid ${T.border}`,
                  '& summary': { listStyle: 'none', cursor: 'pointer', px: 2.5, py: 2, fontWeight: 700, color: T.ink, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 },
                  '& summary::-webkit-details-marker': { display: 'none' },
                  '& summary::after': { content: '"+"', flexShrink: 0, width: 28, height: 28, borderRadius: '50%', bgcolor: T.greenSoft, color: T.greenDark, fontWeight: 800, display: 'grid', placeItems: 'center', lineHeight: '28px', textAlign: 'center' },
                  '&[open] summary::after': { content: '"–"' },
                }}>
                <Box component="summary">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
                    <Box sx={{ ...iconBox(T.greenSoft, T.greenDark), width: 40, height: 40, borderRadius: '12px' }}><Icon sx={{ fontSize: 21 }} /></Box>
                    <Box component="h3" sx={{ m: 0, font: 'inherit' }}>{q}</Box>
                  </Box>
                </Box>
                <Box component="p" sx={{ m: 0, pl: { xs: 2.5, sm: '78px' }, pr: 2.5, pb: 2.25, color: T.body, lineHeight: 1.7 }}>{a}</Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* ── CTA ── */}
      <Box component="section" aria-labelledby="h2-cta" sx={{ py: { xs: 7, md: 10 } }}>
        <Box sx={wrap}>
          <Box sx={{ p: { xs: 3.5, md: 6 }, borderRadius: '28px', background: `linear-gradient(120deg, ${PASTELS[0].tint} 0%, #EAF4FF 55%, #FFF7DD 100%)`, border: `1px solid ${T.border}`, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { md: 'center' }, justifyContent: 'space-between', gap: 3 }}>
            <Box>
              <Box component="h2" id="h2-cta" sx={{ m: 0, mb: 1, fontSize: { xs: '1.6rem', md: '2.2rem' }, fontWeight: 800, letterSpacing: '-0.03em', color: T.ink }}>Need Documents For A Project?</Box>
              <Box component="p" sx={{ m: 0, maxWidth: 620, lineHeight: 1.7, color: T.body }}>Send the product list and the certificates your project needs, and we will confirm what each line can supply before you order.</Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', flexShrink: 0 }}>
              <Box component={Link} href="/contact" sx={pillBtn(true)}>Contact us <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
              <Box component={Link} href="/delivery" sx={pillBtn(false)}>Delivery information</Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
