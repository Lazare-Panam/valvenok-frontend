// One page per 2-valve manifold: shared part page + Product JSON-LD (no price).
import { notFound } from "next/navigation";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";
import PartDetail from "@/src/app/high-pressure/fittings/_shared/PartDetail";
import { findManifold, manifoldJsonLd, manifoldMetadata, manifoldProps } from "../parts";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const m = findManifold((await params).id);
  return m ? manifoldMetadata(m) : {};
}

export default async function Page({ params }: Props) {
  const m = findManifold((await params).id);
  if (!m) notFound();
  return (
    <>
      <ProductJsonLd {...manifoldJsonLd(m)} />
      <PartDetail {...manifoldProps(m)} />
    </>
  );
}
