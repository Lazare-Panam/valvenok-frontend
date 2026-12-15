"use client";

// SPAC E-series push-in fittings: the sections under the series hero (level-3 type page; models at ./products).
// Types, tube sizes and threads from ./hooks/eFittingsData.

import TouchAppOutlinedIcon from "@mui/icons-material/TouchAppOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { SeriesSections } from "@/src/app/fittings-tubing/_kit/TypePage";

const E = "/fittings-tubing/pneumatic-fittings/e-series";

export default function ESeries() {
  return (
    <SeriesSections
      about={{
        kicker: "About the series",
        title: "The full push-in range, valves included",
        paragraphs: [
          "The SPAC E-series is the wider push-in range for compressed air. Besides connectors, elbows and tees it includes Y-pieces, crosses, banjo elbows (single, double and triple), bulkhead connectors, reducers, end and blanking plugs, and two in-line controls: flow control valves and hand valves.",
          "Fittings take plastic tube from 4 mm to 16 mm OD, and threaded parts come in BSP 1/8\", 1/4\", 3/8\" and 1/2\" and M5. Push the tube in to connect; press the collar to release.",
          "Every E-series part has a listed shop price and can go straight into the cart, or onto a quote for larger quantities. Each part number has its own page with its specification.",
        ],
        aside: { title: "At a glance", rows: [["Brand", "SPAC"], ["Series", "E-series"], ["Connection", "Push-in"], ["Tube OD", "4 – 16 mm"], ["Threads", "BSP 1/8\" – 1/2\", M5"], ["Buying", "Cart or quote"]] },
      }}
      which={{
        title: "Which E-series fitting for which job",
        rows: [
          { job: "Tube into a threaded port", pick: "Male connector or elbow", href: `${E}/products`, why: "Push-in one end, BSP or M5 male thread the other." },
          { job: "Set cylinder speed", pick: "Flow control valve", href: `${E}/products`, why: "Adjusts flow in the line." },
          { job: "Isolate a branch by hand", pick: "Hand valve", href: `${E}/products`, why: "Opens and closes the line manually." },
          { job: "Tube to a port in a tight space", pick: "Banjo elbow", href: `${E}/products`, why: "The banjo turns on its bolt; 2X and 3X versions feed several tubes." },
          { job: "Split or join lines", pick: "Tee, Y-piece or cross", href: `${E}/products`, why: "Equal and unequal sizes." },
          { job: "Pass tube through a panel", pick: "Bulkhead connector", href: `${E}/products`, why: "Locks to the panel with a nut." },
        ],
      }}
      faq={[
        { q: "What is the difference between the A-series and the E-series?", a: "Both are SPAC push-in fittings. The A-series is the grey range of connectors, elbows and tees for 4 to 12 mm tube. The E-series is wider: 4 to 16 mm tube, plus Y-pieces, crosses, banjo elbows, reducers, plugs, flow control valves and hand valves.", icon: TuneOutlinedIcon },
        { q: "Which tube sizes do E-series fittings take?", a: "4, 6, 8, 10, 12, 14 and 16 mm OD plastic tube, depending on the fitting type.", icon: StraightenOutlinedIcon },
        { q: "How do I release the tube?", a: "Hold the release collar in and pull the tube out. Cut the tube square before pushing it back in.", icon: TouchAppOutlinedIcon },
        { q: "Can I buy online?", a: "Yes. E-series parts show a shop price and can be added to the cart from the list or each product page. For larger quantities, ask for a quote.", icon: ShoppingCartOutlinedIcon },
      ]}
      guides={[
        { label: "Pneumatic fittings", href: "/fittings-tubing/pneumatic-fittings" },
        { label: "A-series push-in fittings", href: "/fittings-tubing/pneumatic-fittings/a-series" },
        { label: "Pneumatic tubing", href: "/fittings-tubing/pneumatic-tubing" },
        { label: "SPAC Pneumatic website", href: "https://www.spacpneumatic.co.uk/" },
      ]}
      cta={{ title: "Need E-series fittings in quantity?", text: "Send the part numbers and quantities and our UK team will come back with price and lead time." }}
    />
  );
}
