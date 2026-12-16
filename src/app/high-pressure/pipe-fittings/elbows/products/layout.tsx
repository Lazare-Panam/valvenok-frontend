import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";

export const metadata: Metadata = metaWithImage({
  title: "All High Pressure Pipe Elbow Models",
  description: "Every Panam SS 316 high pressure elbow in one table: male, female, street and swivel, 1/8\" to 1 1/2\". Filter by type, size, thread and pressure.",
  path: "/high-pressure/pipe-fittings/elbows/products",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/male-elbow-hp.png",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
