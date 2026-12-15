import { ListRoute } from "@/src/app/fittings-tubing/_kit/routes";
import ESeries from "./ESeries";

// Series page + model list: every SPAC E-series part, each with its own page
export default function Page() {
  return (
    <ListRoute fam="ep" title="E-series push-in fittings" intro="{n} SPAC E-series push-in fittings for 4 to 16 mm tube: connectors, elbows, tees, Y-pieces, banjos, plugs, flow control and hand valves, with BSP and M5 threads. Add to cart or ask for a quote.">
      <ESeries />
    </ListRoute>
  );
}
