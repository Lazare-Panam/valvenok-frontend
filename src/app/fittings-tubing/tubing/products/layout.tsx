import { pageMetadata } from "@/src/app/Common/seo";

export const metadata = pageMetadata({
  title: "Seamless Tubing Models: SS 316, Duplex, Inconel & More",
  description:
    "All 1,026 Panam and Hiflux seamless tubes in one table. Filter by material, outer diameter, wall thickness and pressure, then request a quote from our UK team.",
  path: "/fittings-tubing/tubing/products",
});

export default function TubingModelsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
