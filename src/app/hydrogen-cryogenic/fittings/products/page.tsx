import type { Metadata } from "next";
import FamilyList from "@/src/app/high-pressure/fittings/_shared/FamilyList";
import { FIT_CFG, FIT_ROWS } from "../parts";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";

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

// Every Hiflux line in one server-rendered table (no pagination), each linking to its own page ([id]).
export default async function Page({ searchParams }: Props) {
  const t = (await searchParams).type;
  const type = typeof t === "string" ? t : undefined;
  const manifold = type === "Manifold Block";
  return (
    <>
      <FamilyList
        rows={FIT_ROWS}
        base={FIT_CFG.base}
        title="High pressure fittings & accessories"
        titleByType={{ "Manifold Block": "High pressure manifold blocks" }}
        intro={manifold
          ? "Hiflux high pressure manifold blocks, 1,034 to 4,137 bar (15,000 to 60,000 psi). Split one supply to several outlets. Cone and thread (UNF), NPT or PT (= BSPT / Rc) ports."
          : "Hiflux high pressure fittings, accessories, manifold blocks, tube caps and thread lubricant, rated up to 10,342 bar (150,000 psi). Hiflux describes the range for industrial, hydrogen and wellhead service; confirm the rating per model. Certificates on request."}
        note="UK / EU note: under PE(S)R 2016 and the PED, small-bore piping parts (DN 25 and under) normally fall under sound engineering practice (PED Article 4(3)) and are not UKCA or CE marked. The classification depends on your fluid, pressure and system, so confirm it with your design engineer. Certificates for each part on request."
        overview={{ href: "/hydrogen-cryogenic/fittings", label: "Hydrogen fittings overview" }}
        initialType={type}
      />
      <RangeCopy path="/hydrogen-cryogenic/fittings/products" />
    </>
  );
}
