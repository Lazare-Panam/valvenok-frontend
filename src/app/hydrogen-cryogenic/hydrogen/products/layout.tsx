import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "Youngdo Hydrogen Cylinder Valve Models, 30–700 bar",
  description: "Compare 13 Youngdo hydrogen cylinder valves from 30 to 700 bar (3 to 70 MPa). Listed approvals (KGS, EC79, R134, IECEx and others) vary by model.",
  path: "/hydrogen-cryogenic/hydrogen/products",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/HE-700.png",
});

// Range copy is rendered by page.tsx, so it stays off the model pages ([id]).
export default function HydrogenProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
