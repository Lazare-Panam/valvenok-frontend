import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "Youngdo Hydrogen Cylinder Valves, 350 & 700 bar",
  description: "Youngdo hydrogen cylinder valves: HC, HE, HK, HS, HSL and EP to 700 bar (70 MPa), YHT at 450 bar, DRV-350 quick-connect and YEX-1100 explosion-proof.",
  path: "/hydrogen-cryogenic/hydrogen",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/HE-700.png",
});

export default function HydrogenValvesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
