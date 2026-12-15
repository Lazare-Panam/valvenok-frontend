// Mars Valves and Pietro Fiorentini butterfly valve product pages (/butterfly-valves/<id>),
// in the shared product-page design. Data: ./data.ts. RangeCopy is added by layout.tsx.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { detailPage, type Props } from "../_bfv/detailPage";
import { ITEMS, CATALOG } from "./data";

const BASE = "/valves/industrial-valves/butterfly-valves";
const pageFor = (id: string) => {
  const item = ITEMS.find((x) => x.slug === id);
  if (!item) return null;
  return detailPage(ITEMS, {
    name: "Butterfly Valve",
    kind: "",
    overview: BASE,
    products: BASE,
    catalog: CATALOG[id],
    facts: 6,
    picker: false,
    noun: "butterfly valve",
    plainTitle: true,
    help: item.rfq.brand === "Pietro Fiorentini" ? "Send the size, gas, pressure and flange standard and we’ll confirm the BF valve, or call +44 7368 137917." : undefined,
  });
};

export const dynamicParams = true;
export const generateStaticParams = () => ITEMS.map((i) => ({ id: i.slug! }));
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = pageFor(id);
  return p ? p.generateMetadata({ params } as Props) : {};
}
export default async function ButterflyValveDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = pageFor(id);
  if (!p) notFound();
  return p.Page({ params } as Props);
}
