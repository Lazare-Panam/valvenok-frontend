import type { Metadata } from "next";
import { ListRoute, listMetadata } from "@/src/app/fittings-tubing/_kit/routes";

// Level 4: the full model list (self-canonical; the series type page is one level up).
export const revalidate = 3600;

export const metadata: Metadata = listMetadata("ptube");

export default function Page() {
  return <ListRoute fam="ptube" />;
}
