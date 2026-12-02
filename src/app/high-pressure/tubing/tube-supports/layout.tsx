import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/high-pressure/tubing/tube-supports" },
  title: "High Pressure Tube Supports | Hiflux STS 316",
  description:
    "Hiflux STS 316 high pressure tube supports in 1, 2 and 3-line versions for 1/4\" to 9/16\" OD tube. Secure hydrogen and test rig tube runs. UK stock.",
  openGraph: {
    title: "High Pressure Tube Supports | Hiflux STS 316 | Valvenok",
    description: "Hiflux STS 316 high pressure tube supports in 1, 2 and 3-line versions for 1/4\" to 9/16\" OD tube. Secure hydrogen and test rig tube runs. UK stock.",
    url: "/high-pressure/tubing/tube-supports",
    siteName: "Valvenok",
    type: "website",
  },
};

export default function TubeSupportsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
