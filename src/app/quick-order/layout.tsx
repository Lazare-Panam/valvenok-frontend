import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: "/quick-order" },
  title: { absolute: "Quick Order: PANAM Fittings & MARS Ball Valves | Valvenok" },
  description: 'PANAM SS316 fittings and MARS ball valves in UK stock. Search by part number, add parts to an enquiry and get a confirmed quote. No minimum order.',
  openGraph: {
    title: "Quick Order: PANAM Fittings & MARS Ball Valves | Valvenok",
    description: 'Search PANAM SS316 fittings and MARS ball valves by part number, add them to an enquiry and get a confirmed quote. No minimum order.',
    url: 'https://www.valvenok.com/quick-order',
    siteName: 'Valvenok',
    locale: 'en_GB',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function QuickOrderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}