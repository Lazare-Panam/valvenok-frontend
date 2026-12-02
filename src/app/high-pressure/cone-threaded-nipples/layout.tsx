import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "HP Cone & Threaded Nipples — SS316",
  description:
    "Panam SS316 cone and threaded nipples, MP 20,000 psi and HP 60,000 psi. Tube OD 1/4\" to 1\", lengths 2.75\" to 12\", for hydrogen and test lines. UK stock.",
  path: "/high-pressure/cone-threaded-nipples",
});

export default function HighPressureConeThreadedNipplesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
