import { ListRoute } from "@/src/app/fittings-tubing/_kit/routes";
import SgaSeries from "./SgaSeries";

// Series page + model list: every PSGA part number, each with its own page
export default function Page() {
  return (
    <ListRoute
      fam="sga"
      title="Swivel gauge adaptors"
      intro={'{n} Panam PSGA swivel gauge adaptors in stainless steel 316, Type M (metal to metal) and Type S (soft seal), with 1/2" NPT, BSPP, BSPT or M20 × 1.5 inlets.'}
    >
      <SgaSeries />
    </ListRoute>
  );
}
