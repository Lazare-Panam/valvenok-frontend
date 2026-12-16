// All models table (level 4): every HP pipe fitting in one list, each linked to its own page.
import type { Metadata } from "next";
import { metaWithImage } from "@/src/app/high-pressure/fittings/_shared/partNames";
import HPValveModelsPage from "@/src/app/high-pressure/valves/_shared/HPValveModelsPage";
import { PIPE_LINKS, PIPE_ROWS } from "../all";

export const metadata: Metadata = metaWithImage({
  title: "All High Pressure Pipe Fitting Models, SS 316",
  description: `All ${PIPE_ROWS.length} Panam high pressure pipe fittings in one table: nipples, couplings, adapters, elbows, tees, crosses, plugs and caps, 690 to 1,034 bar.`,
  path: "/high-pressure/pipe-fittings/products",
  image: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-pipe-fittings/hex-nipples.jpg",
});

export default function Page() {
  return (
    <HPValveModelsPage
      data={PIPE_ROWS}
      table={{ base: "/high-pressure/pipe-fittings", links: PIPE_LINKS, noun: "Pipe Fitting", category: "High Pressure Pipe Fittings", categoryId: "hp-pipe-fittings", labels: { series: "Type", configurations: "Ends" }, hide: ["configurations"] }}
      title="High pressure pipe fitting models"
      intro={`All ${PIPE_ROWS.length} Panam high pressure pipe fittings in SS 316, rated 690 to 1,034 bar (10,000 to 15,000 psi). Filter by type, size, thread and pressure, then open any part for its full specification.`}
      overview={{ href: "/high-pressure/pipe-fittings", label: "Pipe fittings overview" }}
      seriesParam="type"
    />
  );
}
