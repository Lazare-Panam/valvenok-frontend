import type { Metadata } from "next";

// Section C (Option C, 30 Nov 2026): hiflux.uk.com owns Hiflux product searches, so this
// model list stays live for ordering but points Google at the matching hiflux.uk.com page.
export const metadata: Metadata = {
  alternates: { canonical: "https://www.hiflux.uk.com/products/high-pressure-valves" },
  title: { absolute: "Hiflux High Pressure Valve Models — Compare Range | Valvenok" },
  description:
    "Compare Hiflux high pressure check, needle, ball, air-operated, safety and special valve models rated up to 150,000 psi, then request a quote.",
  openGraph: {
    title: "Hiflux High Pressure Valve Models — Compare Range | Valvenok",
    description:
      "Compare Hiflux high pressure check, needle, ball, air-operated, safety and special valve models rated up to 150,000 psi, then request a quote.",
    type: "website",
  },
};

export default function HifluxProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // "About Hiflux high pressure valve models" text hidden for now (1 Dec 2026);
  // the copy stays in Common/RangeCopy/copy-highpressure.ts for the special valves page later.
  return <>{children}</>;
}
