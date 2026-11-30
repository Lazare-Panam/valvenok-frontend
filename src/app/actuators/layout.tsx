import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/actuators" },
  title: { absolute: "Valve Actuators – Rotary, Pneumatic & Electric | Valvenok" },
  description:
    "Rotary and linear valve actuators: pneumatic scotch yoke, electric, hydraulic and manual gear operators, 10 to 120,000+ Nm. UK supply and sizing help.",
  openGraph: {
    title: "Valve Actuators – Rotary, Pneumatic & Electric | Valvenok",
    description:
      "Rotary and linear valve actuators: pneumatic scotch yoke, electric, hydraulic and manual gear operators, 10 to 120,000+ Nm. UK supply and sizing help.",
    type: "website",
  },
};

export default function ActuatorsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
