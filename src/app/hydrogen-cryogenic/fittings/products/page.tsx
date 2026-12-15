import type { Metadata } from "next";
import HifluxFittingsTable from "./HifluxFittingsTable";

// Filtered views (?type=…) get their own search description; the plain list keeps the layout's.
const TYPE_DESCRIPTIONS: Record<string, string> = {
  "Manifold Block":
    "Hiflux high pressure manifold blocks, 1,034 to 4,137 bar (15,000 to 60,000 psi). Split one supply to several outlets. Cone and thread, NPT or PT ports.",
};

type Props = { searchParams: Promise<{ type?: string | string[] }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const t = (await searchParams).type;
  const description = typeof t === "string" ? TYPE_DESCRIPTIONS[t] : undefined;
  if (!description) return {};
  // openGraph/twitter replace the layout's objects whole, so repeat title and image.
  const title = "Hiflux High Pressure Fittings & Manifold Blocks | Valvenok";
  const images = ["https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/manifold-block.png"];
  return {
    description,
    openGraph: { title, description, type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default function Page() {
  return <HifluxFittingsTable />;
}
