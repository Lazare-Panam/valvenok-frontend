import { ListRoute } from "@/src/app/fittings-tubing/_kit/routes";
import QcSeries from "./QcSeries";

// Model list: every Panam quick coupling, each with its own page
export default function Page() {
  return (
    <ListRoute fam="qc" title="Hydraulic quick coupling models" intro={'{n} Panam quick couplings in six series (ISO-A, ISO 16028, ISO 7241A, ISO 7241B, ISO 5675, screw type), carbon steel, BSPP or NPT from 1/4" to 1".'}>
      <QcSeries />
    </ListRoute>
  );
}
