import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: "Instrumentation Fittings, Valves & Manifolds | Valvenok" },
  description: "Tube and pipe fittings, instrumentation valves, DBB valves and manifolds, high pressure cone and thread parts, couplings and gas regulators.",
}

export default function InstrumentationIndexLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}