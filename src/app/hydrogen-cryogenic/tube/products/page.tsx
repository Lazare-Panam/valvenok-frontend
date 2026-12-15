// Hiflux tube & tooling lines: every line in one server-rendered table, each linking to its
// own page ([id]). ?type= pre-selects a type. Metadata lives in layout.tsx.
import FamilyList from "@/src/app/high-pressure/fittings/_shared/FamilyList";
import { TUBE_CFG, TUBE_ROWS } from "../parts";

type Props = { searchParams: Promise<{ type?: string | string[] }> };

export default async function Page({ searchParams }: Props) {
  const t = (await searchParams).type;
  return (
    <FamilyList
      rows={TUBE_ROWS}
      base={TUBE_CFG.base}
      title="Hiflux tube & tooling lines"
      intro="Hiflux high pressure tubes, nipples, tube supports and coning and threading tools for cone and thread systems, up to 6,895 bar (100,000 psi). Certification varies by product; certificates on request."
      overview={{ href: "/hydrogen-cryogenic/tube", label: "Tubing & tooling overview" }}
      initialType={typeof t === "string" ? t : undefined}
    />
  );
}
