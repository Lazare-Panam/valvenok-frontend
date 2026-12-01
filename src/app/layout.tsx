import OsoTrigger from "./Common/OsoTrigger";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Barlow_Condensed, Barlow } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ThemeRegistry from "../theme/ThemeRegistry";
import Navbar from "./Common/Navbar/Navbar";
import { GROUP_SITES } from "./Common/group";
import Providers from "./providers";
import { NotificationProvider } from "../components/NotificationProvider";
import Footer from "./Common/Footer/Footer";
import Breadcrumbs from "../components/Common/BreadCrumbs";
import FloatingQuote from "./Common/FloatingQuote";
import WhatsAppButton from "./Common/WhatsAppButton";
import ScrollProgress from "./Common/ScrollProgress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const barlow = Barlow({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Valvenok | Industrial Valves, Fittings & Instrumentation UK",
    template: "%s | Valvenok",
  },
  description:
    "UK supplier of industrial valves, actuators and SS316 instrumentation fittings, plus hydrogen components, from 27 brands including PANAM.",
  // Tab icon: src/app/icon.svg, favicon.ico and apple-icon.png (Next.js file convention).
  // The full logo is too wide to read at 16px, so the icon is just the logo's symbol mark.
  metadataBase: new URL("https://www.valvenok.com"),
  // No twitter title/description here on purpose: a child segment that sets
  // openGraph but not twitter would otherwise keep these homepage values.
  // Without them, Next.js fills twitter:title/description from each page's
  // own openGraph (falling back to the page title/description).
  twitter: {
    card: "summary_large_image",
    images: [
      "https://pblol2.blob.core.windows.net/valvenok-images/valvenok-new-logo.jpeg",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${barlowCondensed.variable} ${barlow.variable}`}
    >
      <head>
        {/* Hike SEO Onsite Optimiser (website ID 29083), Next.js App Router install:
            manual mode (data-oso-manual) here, triggered after hydration by
            <OsoTrigger /> in <body>. Keep only this one copy (not also in Azure). */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts -- Hike needs it in the initial HTML <head> */}
        <script
          data-cfasync="false"
          type="text/javascript"
          src="https://cdn.seoplatform.io/injector.js?websiteId=29083"
          data-oso-manual=""
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.valvenok.com/#organization",
                  name: "Valvenok",
                  legalName: "Valvenok Ltd",
                  url: "https://www.valvenok.com/",
                  logo: "https://pblol2.blob.core.windows.net/valvenok-images/valvenok-new-logo.jpeg",
                  description:
                    "UK supplier of industrial valves, actuators, instrumentation fittings and hydrogen components from 27 manufacturers.",
                  // Same address as the footer and the homepage map
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "St. Edburgs Hall, Priory Road",
                    addressLocality: "Bicester",
                    postalCode: "OX26 6BL",
                    addressCountry: "GB",
                  },
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+44 7368 137917",
                    contactType: "sales",
                    email: "sales@valvenok.com",
                    areaServed: "GB",
                    availableLanguage: "en",
                  },
                  sameAs: ["https://uk.linkedin.com/company/valvenok-ltd"],
                  // Group sites run by Valvenok Ltd itself
                  subOrganization: GROUP_SITES.filter(
                    (g) => g.operatedByValvenok,
                  ).map((g) => ({
                    "@type": "Organization",
                    name: g.name,
                    url: g.url,
                  })),
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.valvenok.com/#website",
                  url: "https://www.valvenok.com/",
                  name: "Valvenok",
                  publisher: { "@id": "https://www.valvenok.com/#organization" },
                  inLanguage: "en-GB",
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        <OsoTrigger />
        <ThemeRegistry>
          <ScrollProgress />
          <Providers>
            <NotificationProvider />
            <Navbar />
            <Breadcrumbs />
            {children}
            <FloatingQuote />
            <WhatsAppButton />
          </Providers>
        </ThemeRegistry>
        <Footer />

        {/* Microsoft Clarity — via next/script; a raw <script> in the React tree never executes on the client */}
        <Script
          id="clarity-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
        (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "y5w4ikmfgt");
      `,
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-NRCXYNLX5K"
          strategy="afterInteractive"
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-NRCXYNLX5K');
      `,
          }}
        />

        {/* Google "Preferred sources" button (Subscribe with Google publisher.js). Renders into the
            element carrying the `google-add-preferred-source-btn` attribute — see Common/Footer/Footer.tsx.
            afterInteractive: the footer div is in the SSR HTML, so the script finds it once loaded. */}
        <Script
          src="https://news.google.com/swg/js/v1/publisher.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
