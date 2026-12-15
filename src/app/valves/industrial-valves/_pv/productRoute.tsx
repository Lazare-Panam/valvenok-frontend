// Server helpers for one product page per valve model: static params, metadata
// (title ≤ 60, description ≤ 160, product photo as og/twitter image) and the
// page itself with Product JSON-LD in the first HTML response.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";
import ValveDetail, { type ValveDetailProps } from "./ValveDetail";
import { fitDescription, fitTitle, type VProduct } from "./types";

type Opts = Omit<ValveDetailProps, "p" | "range"> & {
  /** Optional page title override per product (before the " | Valvenok" suffix) */
  titleOf?: (p: VProduct) => string;
  /** Help cards per product (instead of `guides`) */
  guidesOf?: (p: VProduct) => ValveDetailProps["guides"];
};

export function productRoute<K extends string>(items: VProduct[], key: K, opts: Opts) {
  type Props = { params: Promise<Record<K, string>> };
  const find = async (params: Props["params"]) => {
    const id = (await params)[key];
    return items.find((x) => x.id === id);
  };
  return {
    generateStaticParams: () => items.map((x) => ({ [key]: x.id }) as Record<K, string>),
    generateMetadata: async ({ params }: Props): Promise<Metadata> => {
      const p = await find(params);
      if (!p) return {};
      const full = opts.titleOf ? opts.titleOf(p) : `${p.brand} ${p.name}`;
      // Brand + name when it fits in 60 characters with the suffix, else the name alone
      const title = (full + " | Valvenok").length <= 60 ? `${full} | Valvenok` : fitTitle(p.name);
      const description = fitDescription(p.summary);
      return {
        alternates: { canonical: p.href },
        title: { absolute: title },
        description,
        openGraph: { title, description, type: "website", url: p.href, images: [p.image] },
        twitter: { card: "summary_large_image", title, description, images: [p.image] },
      };
    },
    Page: async ({ params }: Props) => {
      const p = await find(params);
      if (!p) notFound();
      return (
        <>
          <ProductJsonLd path={p.href} name={p.name} partNumber={p.code ?? p.id} brand={p.brand} image={p.image} description={p.summary} category={p.category} specs={p.specs} />
          <ValveDetail p={p} range={items} back={opts.back} guides={opts.guidesOf ? opts.guidesOf(p) : opts.guides} note={opts.note} />
        </>
      );
    },
  };
}
