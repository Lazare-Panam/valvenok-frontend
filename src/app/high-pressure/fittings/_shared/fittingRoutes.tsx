// Route builders for the fitting-shaped model lists in the hydrogen & high pressure
// group (HP pipe fittings, seals & glands). Each type folder gets:
//   page.tsx       -> the type page (FittingTypePage)
//   products/page.tsx -> the shared HP model list (HPValveModelsPage), every row linking to its part page
//   [id]/page.tsx  -> one part page per part number (PartDetail + Product JSON-LD)
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";
import HPValveModelsPage from "@/src/app/high-pressure/valves/_shared/HPValveModelsPage";
import type { HPNeedleValveDTO } from "@/src/app/high-pressure/valves/needle-valves/hooks/hpNeedleValveData";
import PartDetail, { type PartDetailProps } from "./PartDetail";
import { fittingJsonLd, fittingMetadata, fittingProps, type FittingRow } from "./fittingPart";
import { barPsi, endsShort, threadShort } from "./partNames";

export type FittingListCfg = {
  /** Type path, e.g. /high-pressure/pipe-fittings/elbows (part pages live at `${base}/<part number>`) */
  base: string;
  data: FittingRow[];
  noun: string;
  category: string;
  categoryId: string;
  title: string;
  intro: string;
  overview: { href: string; label: string };
  guide: PartDetailProps["guide"];
};

/** Fitting rows in the shape of the shared HP model table: Type column, size and connection columns */
export const toModelRows = (data: FittingRow[]): HPNeedleValveDTO[] =>
  data.map((r) => {
    const a = threadShort(r.p1Thread), b = r.p2Thread ? threadShort(r.p2Thread) : "";
    return {
      id: r.partNumber,
      partNumber: r.partNumber,
      brand: r.brand ?? "Panam",
      series: r.fittingType,
      pressureRating: barPsi(r.pressurePsi),
      pressurePsi: r.pressurePsi,
      material: r.material,
      connectionSize: r.p2Size && r.p2Size !== r.p1Size ? `${r.p1Size} × ${r.p2Size}` : r.p1Size,
      connectionType: b && b !== a ? `${a} × ${b}` : a,
      configuration: endsShort(r.p1Size, r.p1Thread, r.p2Size, r.p2Thread),
      imageUrl: r.imageUrl,
      description: `${r.brand ?? "Panam"} ${r.fittingType} ${r.partNumber}, ${endsShort(r.p1Size, r.p1Thread, r.p2Size, r.p2Thread)}, ${r.material}, ${barPsi(r.pressurePsi)}.`,
    };
  });

export function FittingList({ cfg }: { cfg: FittingListCfg }) {
  return (
    <HPValveModelsPage
      data={toModelRows(cfg.data)}
      table={{ base: cfg.base, noun: cfg.noun, category: cfg.category, categoryId: cfg.categoryId, labels: { series: "Type", configurations: "Ends" }, hide: ["configurations"] }}
      title={cfg.title}
      intro={cfg.intro}
      overview={cfg.overview}
      seriesParam="type"
    />
  );
}

const find = (cfg: FittingListCfg, id: string) => cfg.data.find((r) => r.partNumber === decodeURIComponent(id));

export function fittingPartRoute(cfg: FittingListCfg) {
  async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const r = find(cfg, (await params).id);
    return r ? fittingMetadata(r, `${cfg.base}/${r.partNumber}`) : {};
  }
  async function Page({ params }: { params: Promise<{ id: string }> }) {
    const r = find(cfg, (await params).id);
    if (!r) notFound();
    const path = `${cfg.base}/${r.partNumber}`;
    return (
      <>
        <ProductJsonLd {...fittingJsonLd(r, path, cfg.category)} />
        <PartDetail
          {...fittingProps(r, {
            path,
            back: { href: `${cfg.base}/products`, label: `All ${cfg.noun.toLowerCase()} models` },
            guide: cfg.guide,
            pool: cfg.data,
            hrefOf: (x) => `${cfg.base}/${x.partNumber}`,
            relatedAll: { href: `${cfg.base}/products`, label: `All ${cfg.data.length} models` },
            category: cfg.category,
            categoryId: cfg.categoryId,
          })}
        />
      </>
    );
  }
  return { generateMetadata, Page };
}
