import FittingsHub from "./FittingsHub";
import RelatedLinks from "@/src/app/Common/Products_Page/RelatedLinks";

export default function FittingsTubingPage() {
  return (
    <>
      <FittingsHub />
      <RelatedLinks
        links={[
          { label: "Instrumentation Fittings", href: "/fittings-tubing/instrumentation-fittings" },
          { label: "Swivel Gauge Adaptors", href: "/fittings-tubing/instrumentation-fittings/swivel-gauge-adaptors" },
          { label: "Hydrogen & High Pressure", href: "/hydrogen-cryogenic" },
          { label: "All Product Categories", href: "/categories" },
        ]}
      />
    </>
  );
}
