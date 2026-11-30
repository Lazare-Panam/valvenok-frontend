import { Metadata } from "next";

const TITLE = "Gas Pressure Regulators: Droop, Lock-Up and Freezing";
const DESCRIPTION =
  "Why gas regulators sag, creep and freeze: droop, lock-up and Joule-Thomson cooling explained, how to read AC and SG classes, and what safety devices to specify.";
const COVER = "https://pblol2.blob.core.windows.net/valvenok-images/blogs/gas-pressure-regulator-droop-lock-up-freezing.jpg";

export const metadata: Metadata = {
  alternates: { canonical: "/news/gas-pressure-regulator-droop-lock-up-freezing" },
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "gas pressure regulator",
    "regulator droop",
    "lock-up pressure",
    "accuracy class AC",
    "lock-up class SG",
    "EN 334",
    "slam-shut valve",
    "monitor regulator",
    "regulator freezing",
    "fail open regulator",
    "Pietro Fiorentini",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.valvenok.com/news/gas-pressure-regulator-droop-lock-up-freezing",
    siteName: "Valvenok",
    locale: "en_GB",
    type: "article",
    authors: ["Valvenok Team"],
    publishedTime: "2026-11-30T00:00:00.000Z",
    images: [{ url: COVER, width: 1200, height: 630, alt: "Why gas pressure regulators drift: droop, lock-up and freezing" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function GasRegulatorGuideLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
