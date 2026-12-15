'use client';

// Redesigned 15 Dec 2026 on the shared policy template (Common/PolicyPage):
// same text as before, with a table of contents and an FAQ with icons.

import { Box } from '@mui/material';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import WarehouseOutlinedIcon from '@mui/icons-material/WarehouseOutlined';
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';
import ViewInArOutlinedIcon from '@mui/icons-material/ViewInArOutlined';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import PolicyPage from '@/src/app/Common/PolicyPage/PolicyPage';
import { T } from '@/src/app/Landing/modern/tokens';
import { PASTELS } from '@/src/app/Common/LightMotion';

const UK_DELIVERY = [
  { service: 'Standard UK Delivery',    time: '3–5 Working Days', cost: 'From £6.95' },
  { service: 'Express UK Delivery',     time: '1–2 Working Days', cost: 'From £12.95' },
  { service: 'Next Day (order by 2pm)', time: 'Next Working Day', cost: 'From £18.95' },
  { service: 'Free UK Delivery',        time: '3–5 Working Days', cost: 'Free on orders over £150' },
];

const INCLUDED = [
  'All stocked items dispatched within 2–3 working days',
  'Order confirmation and dispatch notification by email',
  'Tracking number provided on dispatch',
  'Signature required on delivery for orders over £200',
  'Saturday delivery available on request — contact us for pricing',
];

const FAQS = [
  {
    q: 'What happens if my item is out of stock?',
    a: 'If an item is temporarily out of stock, we will contact you within one working day with an estimated lead time. You may choose to wait, substitute for an alternative, or receive a full refund.',
  },
  {
    q: 'Can I collect my order?',
    a: 'Collection is available from our Bicester office by prior arrangement. Please contact us before placing your order to confirm availability and arrange a collection time.',
  },
  {
    q: 'Do you deliver internationally?',
    a: 'Yes — we ship to Europe, the Middle East, and worldwide. International orders are quoted individually based on weight, destination, and service level. Contact us with your requirements for a shipping quote.',
  },
  {
    q: 'What if my delivery arrives damaged?',
    a: 'Please inspect goods upon delivery and note any damage with the courier before signing. Contact us within 48 hours of receipt with photos and we will arrange a replacement or refund promptly.',
  },
  {
    q: 'Are there items that cannot be shipped via standard courier?',
    a: 'Certain oversized or heavy items may require pallet delivery. We will advise you at the time of order if this applies and provide a separate delivery quote.',
  },
];

const PILLARS = [
  {
    icon: WarehouseOutlinedIcon,
    title: 'UK Based',
    body: 'UK-based supplier. Availability and lead times are confirmed on every quotation.',
  },
  {
    icon: LocalShippingOutlinedIcon,
    title: '2–3 Day Dispatch',
    body: 'All stocked orders are picked, packed, and dispatched within 2–3 working days of order confirmation.',
  },
  {
    icon: PublicOutlinedIcon,
    title: 'Worldwide Shipping',
    body: 'We supply engineers and procurement teams across Europe, the Middle East, and globally. Contact us for international freight.',
  },
  {
    icon: SupportAgentOutlinedIcon,
    title: 'Dedicated Support',
    body: 'Our team is on hand to help with urgent requirements, large orders, or any delivery queries. Call or email us directly.',
  },
];

const FAQ_ICONS = [Inventory2OutlinedIcon, StorefrontOutlinedIcon, PublicOutlinedIcon, ReportProblemOutlinedIcon, ViewInArOutlinedIcon];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const card = { p: { xs: 2.25, md: 2.5 }, borderRadius: '18px', bgcolor: '#fff', border: `1px solid ${T.border}` } as const;

function Pillars() {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5 }}>
      {PILLARS.map(({ icon: Icon, title, body }, i) => (
        <Box key={title} sx={{ ...card, background: `linear-gradient(160deg, ${PASTELS[i % PASTELS.length].tint} 0%, #fff 75%)` }}>
          <Box sx={{ width: 42, height: 42, borderRadius: '13px', bgcolor: '#fff', color: PASTELS[i % PASTELS.length].ink, display: 'grid', placeItems: 'center' }}><Icon /></Box>
          <Box component="h3" sx={{ m: 0, mt: 1.5, fontSize: '1.05rem', fontWeight: 800, color: T.ink }}>{title}</Box>
          <Box component="p" sx={{ m: 0, mt: 0.5, fontSize: '0.94rem', lineHeight: 1.65, color: T.body }}>{body}</Box>
        </Box>
      ))}
    </Box>
  );
}

function DeliveryTable() {
  return (
    <Box sx={{ overflowX: 'auto', borderRadius: '18px', border: `1px solid ${T.border}` }}>
      <Box component="table" sx={{ width: '100%', minWidth: 520, borderCollapse: 'collapse', fontSize: '0.95rem' }}>
        <Box component="thead">
          <Box component="tr" sx={{ bgcolor: T.greenSoft }}>
            {['Service', 'Timescale', 'Cost'].map((h) => (
              <Box component="th" key={h} scope="col" sx={{ textAlign: 'left', px: 2, py: 1.4, fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase !important', color: T.greenDark }}>{h}</Box>
            ))}
          </Box>
        </Box>
        <Box component="tbody">
          {UK_DELIVERY.map((r, i) => (
            <Box component="tr" key={r.service} sx={{ bgcolor: i % 2 ? T.surface : '#fff' }}>
              <Box component="th" scope="row" sx={{ textAlign: 'left', px: 2, py: 1.6, fontWeight: 800, color: T.ink, borderTop: `1px solid ${T.border}` }}>{r.service}</Box>
              <Box component="td" sx={{ px: 2, py: 1.6, color: T.body, borderTop: `1px solid ${T.border}` }}>{r.time}</Box>
              <Box component="td" sx={{ px: 2, py: 1.6, color: T.ink, fontWeight: 700, borderTop: `1px solid ${T.border}` }}>{r.cost}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function Included() {
  return (
    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1 }}>
      {INCLUDED.map((t) => (
        <Box component="li" key={t} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, px: 1.75, py: 1.25, borderRadius: '14px', bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: '0.98rem', lineHeight: 1.6, color: T.body }}>
          <Box sx={{ flexShrink: 0, mt: '2px', width: 22, height: 22, borderRadius: '50%', bgcolor: T.green, color: '#fff', display: 'grid', placeItems: 'center' }}><CheckRoundedIcon sx={{ fontSize: 15 }} /></Box>
          {t}
        </Box>
      ))}
    </Box>
  );
}

function Faq() {
  return (
    <Box sx={{ display: 'grid', gap: 1.25 }}>
      {FAQS.map((f, i) => {
        const Icon = FAQ_ICONS[i % FAQ_ICONS.length];
        return (
          <Box component="details" key={f.q} open={i === 0}
            sx={{
              borderRadius: '16px', bgcolor: '#fff', border: `1px solid ${T.border}`,
              '& summary': { listStyle: 'none', cursor: 'pointer', px: 2.25, py: 1.75, fontWeight: 700, color: T.ink, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 },
              '& summary::-webkit-details-marker': { display: 'none' },
              '& summary::after': { content: '"+"', flexShrink: 0, width: 28, height: 28, borderRadius: '50%', bgcolor: T.greenSoft, color: T.greenDark, fontWeight: 800, display: 'grid', placeItems: 'center', lineHeight: '28px', textAlign: 'center' },
              '&[open] summary::after': { content: '"–"' },
            }}>
            <Box component="summary">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ flexShrink: 0, width: 38, height: 38, borderRadius: '12px', bgcolor: T.greenSoft, color: T.greenDark, display: 'grid', placeItems: 'center' }}><Icon sx={{ fontSize: 20 }} /></Box>
                <Box component="h3" sx={{ m: 0, font: 'inherit' }}>{f.q}</Box>
              </Box>
            </Box>
            <Box component="p" sx={{ m: 0, pl: { xs: 2.25, sm: '72px' }, pr: 2.25, pb: 2, color: T.body, lineHeight: 1.7 }}>{f.a}</Box>
          </Box>
        );
      })}
    </Box>
  );
}

export default function DeliveryInformationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PolicyPage
        kicker="Shipping"
        title="Delivery Information"
        intro="Delivery across the UK and worldwide. Stocked items are dispatched from our UK warehouse within 2–3 working days."
        current="/delivery"
        sections={[
          { title: 'Delivery At A Glance', icon: LocalShippingOutlinedIcon, children: <Pillars /> },
          { title: 'UK Delivery Options', icon: WarehouseOutlinedIcon, children: <DeliveryTable /> },
          { title: "What's Included", icon: CheckRoundedIcon, children: <Included /> },
          { title: 'Frequently Asked Questions', icon: SupportAgentOutlinedIcon, children: <Faq /> },
        ]}
        cta={{ title: 'Need a Freight Quote or Have a Delivery Query?', text: 'Our team responds within one working day.', href: 'mailto:sales@valvenok.com', label: 'Contact Us' }}
      />
    </>
  );
}
