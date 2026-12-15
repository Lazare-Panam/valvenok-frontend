import type { Metadata } from "next";
// app/industrial-valves/layout.tsx

import { Suspense } from 'react';
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industrial Ball, Globe, Check & Butterfly Valves",
  description:
    "Industrial ball, globe, check and butterfly valves from MARS, Fisher, Bonney Forge and Velan, with UK engineering support and quotes from Valvenok.",
  path: "/valves/industrial-valves",
});

export default function IndustrialValvesLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      {children}
    </Suspense>
  );
}