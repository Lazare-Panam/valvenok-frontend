import { ListRoute } from "@/src/app/fittings-tubing/_kit/routes";
import ASeries from "./ASeries";

// Series page + model list: every SPAC A-series part, each with its own page
export const revalidate = 3600;

export default function Page() {
  return (
    <ListRoute fam="ap" title="A-series push-in fittings" intro="{n} SPAC A-series grey push-in fittings for 4 to 12 mm tube: connectors, elbows, tees and multi tees, with G1/8 to G1/2 and M5 threads. Add to cart or ask for a quote.">
      <ASeries />
    </ListRoute>
  );
}
