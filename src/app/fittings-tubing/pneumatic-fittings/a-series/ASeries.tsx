"use client";

// SPAC A-series push-in fittings: the sections under the series hero (level-3 type page; models at ./products).
// Types, tube sizes and threads from the SPAC data behind the list.

import TouchAppOutlinedIcon from "@mui/icons-material/TouchAppOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { SeriesSections } from "@/src/app/fittings-tubing/_kit/TypePage";

const A = "/fittings-tubing/pneumatic-fittings/a-series";
const E = "/fittings-tubing/pneumatic-fittings/e-series";

export default function ASeries() {
  return (
    <SeriesSections
      about={{
        kicker: "About the series",
        title: "Grey push-in fittings for compressed air",
        paragraphs: [
          "Push-in fittings connect plastic air tube without tools: push the tube in to connect it, press the release collar to take it out. The SPAC A-series is the grey push-in range, for polyurethane and nylon tube on compressed air lines, valves and cylinders.",
          "The series covers male and female connectors, male and female elbows, male run and branch tees, equal and unequal tees, equal multi tees and multi-tee connectors, and unequal tube connectors, for tube of 4, 6, 8, 10 and 12 mm. Threaded parts come in G1/8, G1/4, G3/8 and G1/2 BSP and M5 × 0.8.",
          "Every A-series part has a listed shop price and can go straight into the cart, or onto a quote for larger quantities. Each part number has its own page with its specification.",
        ],
        aside: { title: "At a glance", rows: [["Brand", "SPAC"], ["Series", "A-series (grey)"], ["Connection", "Push-in"], ["Tube OD", "4 – 12 mm"], ["Threads", "G1/8 – G1/2, M5"], ["Buying", "Cart or quote"]] },
      }}
      which={{
        title: "Which A-series fitting for which job",
        rows: [
          { job: "Tube into a threaded port", pick: "Male connector", href: `${A}/products`, why: "Push-in one end, BSP or M5 male thread the other." },
          { job: "Tube into a port where space is tight", pick: "Male elbow", href: `${A}/products`, why: "Turns the tube 90° at the port." },
          { job: "Split one line into two", pick: "Equal or unequal tee", href: `${A}/products`, why: "Unequal tees join two tube sizes." },
          { job: "Feed several outlets from one port", pick: "Equal multi tee", href: `${A}/products`, why: "Several push-in outlets on one body." },
          { job: "Flow control, banjos, Y-pieces, hand valves", pick: "E-series", href: E, why: "The wider push-in range." },
        ],
      }}
      faq={[
        { q: "How do push-in fittings work?", a: "Push the tube firmly into the fitting until it stops; a gripping collet holds it and an internal seal makes the joint. To release, hold the collar in and pull the tube out.", icon: TouchAppOutlinedIcon },
        { q: "Which tube sizes do A-series fittings take?", a: "4, 6, 8, 10 and 12 mm OD plastic tube. Match the fitting to the outside diameter of the tube.", icon: StraightenOutlinedIcon },
        { q: "Which threads are available?", a: "G1/8, G1/4, G3/8 and G1/2 (BSP parallel) and M5 × 0.8, depending on the fitting type and tube size.", icon: CompareArrowsOutlinedIcon },
        { q: "Can I buy online?", a: "Yes. A-series parts show a shop price and can be added to the cart from the list or from each product page. For larger quantities, ask for a quote.", icon: ShoppingCartOutlinedIcon },
      ]}
      guides={[
        { label: "Pneumatic fittings", href: "/fittings-tubing/pneumatic-fittings" },
        { label: "E-series push-in fittings", href: E },
        { label: "Pneumatic tubing", href: "/fittings-tubing/pneumatic-tubing" },
        { label: "SPAC Pneumatic website", href: "https://www.spacpneumatic.co.uk/" },
      ]}
      cta={{ title: "Need A-series fittings in quantity?", text: "Send the part numbers and quantities and our UK team will come back with price and lead time." }}
    />
  );
}
