import type { Metadata } from "next";
import { ListRoute, listMetadata } from "@/src/app/fittings-tubing/_kit/routes";

// The breadcrumb on each product page links here: the full model list, with
// its canonical on the family's main list page so the two don't compete.
export const revalidate = 3600;

export const metadata: Metadata = listMetadata("ptube");

export default function Page() {
  return <ListRoute fam="ptube" />;
}
