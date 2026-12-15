// app/marine-valves/layout.tsx

import { Suspense } from 'react';
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";

export const metadata = {
  title: { absolute: "Marine & Shipbuilding Valves | Valvenok" },
  description: "Marine and shipbuilding valves: Value Valves VF-265A JIS 10K ship-side butterfly valves and a cast steel OS&Y gate valve with stellited seats. Get a quote.",
  openGraph: {
    title: "Marine & Shipbuilding Valves | Valvenok",
    description: "Marine and shipbuilding valves: Value Valves VF-265A JIS 10K ship-side butterfly valves and a cast steel OS&Y gate valve with stellited seats. Get a quote.",
    url: 'https://www.valvenok.com/valves/marine-valves',
    siteName: 'Valvenok',
    type: 'website',
    images: ['https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/vf-265-ship-building.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/vf-265-ship-building.jpg'],
    title: "Marine & Shipbuilding Valves | Valvenok",
    description: "Marine and shipbuilding valves: Value Valves VF-265A JIS 10K ship-side butterfly valves and a cast steel OS&Y gate valve with stellited seats. Get a quote.",
  },
  alternates: {
    canonical: 'https://www.valvenok.com/valves/marine-valves',
  }
};

export default function MarineValvesLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      {children}
      <RangeCopy path="/valves/marine-valves" />
    </Suspense>
  );
}