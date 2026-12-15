'use client';

// Redesigned 15 Dec 2026 on the shared policy template (Common/PolicyPage):
// same text as before, with a table of contents.

import { Box } from '@mui/material';
import PolicyPage from '@/src/app/Common/PolicyPage/PolicyPage';
import { T } from '@/src/app/Landing/modern/tokens';

const COMPANY = 'Valvenok Limited';
const EMAIL = 'sales@valvenok.com';
const EFFECTIVE_DATE = '1 January 2025';

const COOKIE_TYPES = [
  {
    type: 'Strictly Necessary',
    canOptOut: false,
    description: 'These cookies are essential for the website to function and cannot be switched off. They are usually set in response to actions you take such as logging in, adding items to your basket, or filling in forms.',
    examples: 'Session cookies, authentication tokens, shopping cart state',
  },
  {
    type: 'Performance & Analytics',
    canOptOut: true,
    description: 'These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our website. All information collected is aggregated and anonymous.',
    examples: 'Google Analytics (_ga, _gid), page view tracking',
  },
  {
    type: 'Functional',
    canOptOut: true,
    description: 'These cookies enable the website to provide enhanced functionality and personalisation, such as remembering your preferences or previously viewed products.',
    examples: 'Preference cookies, recently viewed items',
  },
  {
    type: 'Targeting & Marketing',
    canOptOut: true,
    description: 'These cookies may be set through our site by advertising partners. They may be used to build a profile of your interests and show you relevant adverts on other sites.',
    examples: 'Google Ads, retargeting pixels',
  },
];

const SECTIONS = [
  {
    title: '1. What Are Cookies',
    content: `Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work more efficiently, remember your preferences, and provide information to website owners.

Cookies do not contain personally identifiable information on their own, but personal data we store about you may be linked to information obtained from cookies.`,
  },
  {
    title: '2. How We Use Cookies',
    content: `We use cookies to:

Ensure the website functions correctly and securely
Remember items in your basket and your account login
Analyse how visitors use our website so we can improve it
Understand the effectiveness of our marketing activity
Personalise content and remember your preferences`,
  },
  {
    title: '3. Third-Party Cookies',
    content: `Some cookies on our website are set by third-party services we use, such as Google Analytics. These third parties may use cookies to track your activity across multiple websites. We do not control these cookies and recommend you review the privacy policies of these third parties directly.`,
  },
  {
    title: '4. Managing Cookies',
    content: `You can control and manage cookies in several ways:

Browser settings — most browsers allow you to block or delete cookies through their settings menu. Note that blocking all cookies may affect the functionality of our website.
Cookie consent — when you first visit our website, you will be presented with a cookie banner allowing you to accept or decline non-essential cookies.
Opt-out tools — for analytics cookies, you can opt out via the Google Analytics opt-out browser add-on at tools.google.com/dlpage/gaoptout.`,
  },
  {
    title: '5. Cookie Retention',
    content: `Different cookies are retained for different periods:

Session cookies — deleted automatically when you close your browser
Persistent cookies — remain on your device for a set period, typically between 30 days and 2 years, depending on their purpose

You can delete all cookies at any time through your browser settings.`,
  },
  {
    title: '6. Changes to This Policy',
    content: `We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or our use of cookies. The current version will always be available on our website.`,
  },
  {
    title: '7. Contact Us',
    content: `If you have any questions about our use of cookies, please contact us at ${EMAIL}.`,
  },
];

function CookieTable() {
  return (
    <Box sx={{ overflowX: 'auto', borderRadius: '18px', border: `1px solid ${T.border}` }}>
      <Box component="table" sx={{ width: '100%', minWidth: 560, borderCollapse: 'collapse', fontSize: '0.95rem' }}>
        <Box component="thead">
          <Box component="tr" sx={{ bgcolor: T.greenSoft }}>
            {['Type', 'Purpose', 'Optional'].map((h) => (
              <Box component="th" key={h} scope="col" sx={{ textAlign: 'left', px: 2, py: 1.4, fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase !important', color: T.greenDark }}>{h}</Box>
            ))}
          </Box>
        </Box>
        <Box component="tbody">
          {COOKIE_TYPES.map((c, i) => (
            <Box component="tr" key={c.type} sx={{ bgcolor: i % 2 ? T.surface : '#fff', verticalAlign: 'top' }}>
              <Box component="th" scope="row" sx={{ textAlign: 'left', px: 2, py: 1.75, fontWeight: 800, color: T.ink, borderTop: `1px solid ${T.border}`, whiteSpace: { sm: 'nowrap' } }}>{c.type}</Box>
              <Box component="td" sx={{ px: 2, py: 1.75, color: T.body, lineHeight: 1.65, borderTop: `1px solid ${T.border}` }}>
                {c.description}
                <Box component="span" sx={{ display: 'block', mt: 0.75, fontSize: '0.85rem', color: T.muted }}>{`e.g. ${c.examples}`}</Box>
              </Box>
              <Box component="td" sx={{ px: 2, py: 1.75, borderTop: `1px solid ${T.border}` }}>
                <Box component="span" sx={{ display: 'inline-block', px: 1.25, py: 0.35, borderRadius: 999, fontSize: '0.8rem', fontWeight: 700, bgcolor: c.canOptOut ? T.greenSoft : T.surface, color: c.canOptOut ? T.greenDark : T.muted, border: `1px solid ${c.canOptOut ? '#D6EDCE' : T.border}` }}>
                  {c.canOptOut ? 'Yes' : 'Required'}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default function CookiePolicy() {
  return (
    <PolicyPage
      kicker="Legal"
      title="Cookie Policy"
      effective={EFFECTIVE_DATE}
      current="/cookies"
      notice={{
        title: 'About This Policy',
        text: `This Cookie Policy explains how Valvenok Limited uses cookies and similar tracking technologies on our website. By continuing to use our site, you consent to the use of strictly necessary cookies. You can manage your preferences for all other cookies at any time.`,
      }}
      sections={[{ title: 'Cookie Types We Use', children: <CookieTable /> }, ...SECTIONS]}
      footnote={`© ${new Date().getFullYear()} ${COMPANY} · All Rights Reserved · Registered in England & Wales`}
    />
  );
}
