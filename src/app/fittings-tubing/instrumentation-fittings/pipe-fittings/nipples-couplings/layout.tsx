import type { Metadata } from "next";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";

export const metadata: Metadata = {
  alternates: { canonical: "/fittings-tubing/instrumentation-fittings/pipe-fittings/nipples-couplings" },
  title: { absolute: "Pipe Nipples & Couplings — SS316 Instrumentation | Valvenok" },
  description:
    "316 stainless steel hex nipples, long nipples, reducing nipples, couplings and hex couplings for instrumentation piping. Filter by size and thread.",
  openGraph: {
    title: "Pipe Nipples & Couplings — SS316 Instrumentation | Valvenok",
    description:
      "316 stainless steel hex nipples, long nipples, reducing nipples, couplings and hex couplings for instrumentation piping. Filter by size and thread.",
    type: "website",
    images: ["https://pblol2.blob.core.windows.net/valvenok-images/products/pipe-fittings/hex-nipples-bspp-x-bspp-png.png"],
  },
};

export default function NipplesCouplingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}<RangeCopy path="/fittings-tubing/instrumentation-fittings/pipe-fittings/nipples-couplings" /></>;
}
