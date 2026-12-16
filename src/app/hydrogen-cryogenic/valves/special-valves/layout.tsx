import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "High Pressure Special Valves, Hiflux",
  description: "Hiflux special valves for high pressure lines: control, bleed, wellhead gauge, high temperature and double block & bleed valves, 207 to 2,068 bar.",
  path: "/hydrogen-cryogenic/valves/special-valves",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/Speical-valve.png",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
