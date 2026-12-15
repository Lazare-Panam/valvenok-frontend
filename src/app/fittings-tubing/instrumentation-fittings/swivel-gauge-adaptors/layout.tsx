import type { Metadata } from "next";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";

export const metadata: Metadata = {
  alternates: { canonical: "/fittings-tubing/instrumentation-fittings/swivel-gauge-adaptors" },
  title: { absolute: "Swivel Gauge Adaptors (PSGA) — SS316 Fittings | Valvenok" },
  description:
    "PSGA swivel gauge adaptors for mounting pressure gauges without twisting the line. Filter by type, inlet and outlet thread, then request a quote.",
  openGraph: {
    title: "Swivel Gauge Adaptors (PSGA) — SS316 Fittings | Valvenok",
    description:
      "PSGA swivel gauge adaptors for mounting pressure gauges without twisting the line. Filter by type, inlet and outlet thread, then request a quote.",
    type: "website",
    images: ["https://pblol2.blob.core.windows.net/panam-images/products/swivel-gauge/PSGA-8N-SS%20-%20JPG.jpg"],
  },
};

export default function SGALayout({ children }: { children: React.ReactNode }) {
  return <>{children}<RangeCopy path="/fittings-tubing/instrumentation-fittings/swivel-gauge-adaptors" /></>;
}
