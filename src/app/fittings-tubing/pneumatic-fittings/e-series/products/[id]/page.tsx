import type { Metadata } from "next";
import { ProductRoute, productMetadata, productParams } from "@/src/app/fittings-tubing/_kit/routes";

// One product page per part number (shared fittings product template)
type Props = { params: Promise<{ id: string }> };

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return productParams("ep");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return productMetadata("ep", id);
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  return <ProductRoute fam="ep" id={id} />;
}
