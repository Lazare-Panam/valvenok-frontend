// One page per Youngdo gas / cylinder valve model: shared part page + Product JSON-LD (no price).
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";
import PartDetail from "./PartDetail";
import { gasJsonLd, gasMetadata, gasProps, type GasCfg, type GasRow } from "./gasPart";

export function gasPartRoute(cfg: GasCfg, rows: GasRow[]) {
  const find = (id: string) => rows.find((r) => r.id === decodeURIComponent(id));
  async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const r = find((await params).id);
    return r ? gasMetadata(r, cfg) : {};
  }
  async function Page({ params }: { params: Promise<{ id: string }> }) {
    const r = find((await params).id);
    if (!r) notFound();
    return (
      <>
        <ProductJsonLd {...gasJsonLd(r, cfg)} />
        <PartDetail {...gasProps(r, cfg, rows)} />
      </>
    );
  }
  return { generateMetadata, Page };
}
