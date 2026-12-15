import { familyCounts } from "@/src/app/fittings-tubing/_kit/routes";
import PneumaticFittingsView from "./PneumaticFittingsView";

// Metadata is in layout.tsx
export const revalidate = 3600;

export default async function Page() {
  const [a, e, tube] = await Promise.all([familyCounts("ap"), familyCounts("ep"), familyCounts("ptube")]);
  return <PneumaticFittingsView a={a.total} e={e.total} tube={tube.total} />;
}
