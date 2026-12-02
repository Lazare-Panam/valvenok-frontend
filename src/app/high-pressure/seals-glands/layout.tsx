import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "HP Glands, Collars & Anti-Vibration Glands",
  description:
    "Panam SS316 high pressure glands, collars and anti-vibration glands, MP 20,000 psi and HP 60,000 psi, 1/4\" to 1\", for hydrogen and test lines. UK stock.",
  path: "/high-pressure/seals-glands",
});

export default function HighPressureSealsGlandsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
