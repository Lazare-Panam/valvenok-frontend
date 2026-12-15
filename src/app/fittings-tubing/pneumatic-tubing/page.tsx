import { ListRoute } from "@/src/app/fittings-tubing/_kit/routes";
import PTubeSeries from "./PTubeSeries";

// Series page + model list: every SPAC pneumatic tube, each with its own page
export const revalidate = 3600;

export default function Page() {
  return (
    <ListRoute fam="ptube" title="Pneumatic tubing" intro="{n} SPAC polyurethane tubes, recoil hoses and anti-spark tubes, 4 to 16 mm OD, on rolls from 50 to 1,000 m or as 3 to 15 m recoils. Add to cart or ask for a quote.">
      <PTubeSeries />
    </ListRoute>
  );
}
