// One page per cone & threaded nipple: shared part page + Product JSON-LD (no price).
import { notFound } from "next/navigation";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";
import PartDetail from "@/src/app/high-pressure/fittings/_shared/PartDetail";
import { findNipple, nippleJsonLd, nippleMetadata, nippleProps } from "../parts";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const n = findNipple((await params).id);
  return n ? nippleMetadata(n) : {};
}

export default async function Page({ params }: Props) {
  const n = findNipple((await params).id);
  if (!n) notFound();
  return (
    <>
      <ProductJsonLd {...nippleJsonLd(n)} />
      <PartDetail {...nippleProps(n)} />
    </>
  );
}
