import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "Water Meters: Multijet & Woltman, 15–400mm",
  description:
    "Multijet and Woltman water meters to ISO 4064 Class B, 15 to 400 mm, for cold, hot and superhot water up to 130 °C. Specs and a quote from Valvenok.",
  path: "/instrumentation/water-meter",
  image: "https://pblol2.blob.core.windows.net/valvenok-images/products/water-meter/w-cold.webp",
});

export default function InstrumentationWaterMeterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
