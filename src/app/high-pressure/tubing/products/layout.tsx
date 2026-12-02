import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "High Pressure Tubing — Product Range",
  description: "Panam and Hiflux high pressure stainless steel tubing and tube supports, up to 150,000 psi. Choose by OD, wall and rating for hydrogen lines. UK stock.",
  path: "/high-pressure/tubing/products",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
