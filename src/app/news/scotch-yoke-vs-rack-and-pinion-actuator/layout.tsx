import { Metadata } from "next";

const TITLE = "Scotch Yoke vs Rack and Pinion Actuators: Which to Choose";
const DESCRIPTION =
  "How scotch yoke and rack and pinion pneumatic actuators work, how their torque curves differ, and which suits your valve. With a comparison table and FAQ.";
const COVER = "https://pblol2.blob.core.windows.net/valvenok-images/blogs/scotch-yoke-vs-rack-and-pinion-actuator.jpg";

export const metadata: Metadata = {
  alternates: { canonical: "/news/scotch-yoke-vs-rack-and-pinion-actuator" },
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "scotch yoke vs rack and pinion",
    "scotch yoke actuator",
    "rack and pinion actuator",
    "pneumatic rotary actuator",
    "rotary actuator types",
    "quarter-turn actuator",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.valvenok.com/news/scotch-yoke-vs-rack-and-pinion-actuator",
    siteName: "Valvenok",
    locale: "en_GB",
    type: "article",
    authors: ["Valvenok Team"],
    publishedTime: "2026-11-30T00:00:00.000Z",
    images: [{ url: COVER, width: 1200, height: 630, alt: "Scotch yoke vs rack and pinion pneumatic actuators" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [COVER] },
};

export default function ScotchYokeVsRackPinionLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
