// HP cone & thread fittings section page (menu: Hydrogen & High Pressure › Fittings).
// Counts and pressure ranges per type come from the fittings data. Metadata lives in layout.tsx.
import FittingsSection from "./FittingsSection";
import type { SectionType } from "./_shared/SectionPage";
import { HP_FITTINGS_DATA as D, HP_FITTINGS_DESCRIPTION } from "./hooks/hpAllFittingsData";
import { barOnly } from "./_shared/partNames";

const P = "/high-pressure/fittings/products";
const CARDS: { title: string; types: string[]; text: string }[] = [
  { title: "Connectors", types: ["Male Connector", "Female Connector"], text: "Male and female connectors between cone & thread and NPT ends." },
  { title: "Adapters", types: ["Adapter", "Male Adapter", "Female Adapter"], text: "Change pressure class, size or end type." },
  { title: "Reducers", types: ["Reducer"], text: "Step down from one tube size to a smaller one." },
  { title: "Nipples", types: ["Hex Nipple", "Nipple"], text: "Hex nipples (Panam) and nipples (Hiflux)." },
  { title: "Elbows", types: ["Elbow"], text: "90° turns, Panam and Hiflux." },
  { title: "Tees & crosses", types: ["Tee", "Cross"], text: "Branch a line three or four ways." },
  { title: "Unions", types: ["Union", "Reducing Union", "Bulkhead Union"], text: "In-line, reducing and bulkhead unions." },
  { title: "Caps & plugs", types: ["Cap", "Plug"], text: "Close off unused ports and line ends." },
  { title: "Glands, collars & accessories", types: ["Gland", "Collar", "Sleeve", "Collet", "Anti-Set Screw"], text: "Hiflux glands, collars, sleeves, collets and anti-set screws." },
];

export default function HighPressureFittingsLanding() {
  const types: SectionType[] = CARDS.map((c) => {
    const rows = D.filter((r) => c.types.includes(r.fittingType));
    const psi = rows.map((r) => r.pressurePsi);
    const lo = Math.min(...psi), hi = Math.max(...psi);
    const brands = Array.from(new Set(rows.map((r) => r.brand))).join(" · ");
    return {
      title: c.title,
      brands,
      text: `${c.text} ${rows.length} parts.`,
      pressure: lo === hi ? barOnly(hi) : `${barOnly(lo).replace(" bar", "")}–${barOnly(hi)}`,
      href: `${P}?type=${encodeURIComponent(c.types[0])}`,
      img: rows[0]?.imageUrl,
    };
  });
  const { total, panamCount, hifluxCount } = HP_FITTINGS_DESCRIPTION;
  return <FittingsSection types={types} total={total} panam={panamCount} hiflux={hifluxCount} />;
}
