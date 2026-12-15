import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";
import ModelList from "../industrial-valves/_pv/ModelList";
import { MARS_PRODUCTS, MARS_SITE } from "./_products";

// MARS ball valve series list (new design, 15 Dec 2026): every series in the HTML,
// filters, and each series links to its own product page.
export default function Page() {
  return (
    <>
      <ModelList
        title="MARS Ball Valves"
        intro={`${MARS_PRODUCTS.length} MARS ball valve series: 1-piece, 2-piece and 3-piece, 3/4/5-way diverter, wafer, sanitary and API 607 fire safe flanged designs. CF8M and CF3M stainless steel, WCB carbon steel on selected series, PTFE or RTFE seats, 1/4" to 12". Filter, open a series for its specs, then request a quote.`}
        back={{ href: "/valves/industrial-valves/ball-valves", label: "All ball valves" }}
        items={MARS_PRODUCTS}
        columns={["Design", "Port", "Size range", "Pressure rating", "Fire safe"]}
        facets={["Design", "Port", "Ends", "Fire safe"]}
        links={[
          { label: "MARS Valvenok website", href: MARS_SITE, external: true },
          { label: "MARS stock in the UK", href: "/news/mars-valve-stock-uk-november" },
          { label: "L-port vs T-port 3-way ball valves", href: "/news/l-port-vs-t-port-3-way-ball-valve" },
        ]}
      />
      <RangeCopy path="/valves/mars-valves" />
    </>
  );
}
