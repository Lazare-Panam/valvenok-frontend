"use client";

// Pneumatic fittings type page (Tubings & Fittings › Pneumatic fittings):
// the SPAC A- and E-series push-in ranges and the matching tubing.

import TouchAppOutlinedIcon from "@mui/icons-material/TouchAppOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import TypePage from "@/src/app/fittings-tubing/_kit/TypePage";

const BASE = "/fittings-tubing/pneumatic-fittings";
const fmt = (n: number) => n.toLocaleString("en-GB");

export default function PneumaticFittingsView({ a, e, tube }: { a: number; e: number; tube: number }) {
  return (
    <TypePage
      hero={{
        kicker: "Tubings & fittings",
        h1: ["Pneumatic", "push-in fittings"],
        lead: <>SPAC push-in fittings and polyurethane tube for compressed air: the grey A-series, the wider E-series with flow control and hand valves, and tube on rolls or as recoil hoses. {fmt(a + e)} fittings, each with its own page and shop price.</>,
        brands: ["SPAC"],
        img: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/e-series.webp",
        imgAlt: "SPAC E-series push-in pneumatic fittings",
        facts: [["Connection", "Push-in"], ["Tube OD", "4 – 16 mm"], ["Threads", "BSP 1/8\" – 1/2\", M5"], ["A-series", `${fmt(a)} parts`], ["E-series", `${fmt(e)} parts`], ["Buying", "Cart or quote"]],
        primary: { label: "E-series models", href: `${BASE}/e-series` },
        secondary: { label: "A-series models", href: `${BASE}/a-series` },
      }}
      about={{
        kicker: "Overview",
        title: "Push in to connect, press to release",
        paragraphs: [
          <>Push-in fittings join plastic air tube to valves, cylinders and manifolds without tools. Push the cut tube in until it stops and a collet grips it while an internal seal makes the joint; hold the release collar in to pull it out again.</>,
          <>SPAC offers two ranges. The A-series is the grey range of connectors, elbows, tees and multi tees for 4 to 12 mm tube, with G1/8 to G1/2 and M5 threads. The E-series takes 4 to 16 mm tube and adds Y-pieces, crosses, single, double and triple banjo elbows, bulkhead connectors, reducers, plugs, flow control valves and hand valves.</>,
          <>Match the fitting to the tube&apos;s outside diameter. SPAC polyurethane tube, recoil hoses and anti-spark tube are listed on the pneumatic tubing page. Every part has a listed shop price, so it can go straight into the cart or onto a quote.</>,
        ],
        aside: { title: "At a glance", rows: [["Brand", "SPAC"], ["A-series tube", "4 – 12 mm"], ["E-series tube", "4 – 16 mm"], ["Threads", "BSP 1/8\" – 1/2\", M5"], ["Tubing", `${fmt(tube)} parts`], ["Buying", "Cart or quote"]] },
      }}
      cards={{
        kicker: "Ranges",
        title: "Choose a range",
        cards: [
          { title: "A-series push-in fittings", text: "Grey connectors, elbows, tees and multi tees for 4 to 12 mm tube.", tag: "4 – 12 mm", count: a, img: "https://pblol2.blob.core.windows.net/spac-images/products/fitting/a-series.png", href: `${BASE}/a-series`, brands: ["SPAC"] },
          { title: "E-series push-in fittings", text: "Connectors to banjos, Y-pieces, flow control and hand valves, for 4 to 16 mm tube.", tag: "4 – 16 mm", count: e, img: "https://pblol2.blob.core.windows.net/valvenok-images/compressed-images/e-series.webp", href: `${BASE}/e-series`, brands: ["SPAC"] },
          { title: "Pneumatic tubing", text: "Polyurethane tube on rolls, recoil hoses and anti-spark tube, 4 to 16 mm OD.", tag: "Rolls · recoils", count: tube, img: "https://pblol2.blob.core.windows.net/spac-images/products/tubing/tubing-spac.png", href: "/fittings-tubing/pneumatic-tubing", brands: ["SPAC"] },
        ],
      }}
      which={{
        title: "Which range for which job",
        rows: [
          { job: "Standard connectors, elbows and tees, 4–12 mm", pick: "A-series", href: `${BASE}/a-series`, why: "The grey core range." },
          { job: "14 or 16 mm tube", pick: "E-series", href: `${BASE}/e-series`, why: "E-series goes up to 16 mm." },
          { job: "Set cylinder speed or isolate a line", pick: "E-series flow control or hand valve", href: `${BASE}/e-series`, why: "In-line controls with push-in ends." },
          { job: "Tight spaces, several tubes to one port", pick: "E-series banjo elbows", href: `${BASE}/e-series`, why: "Single, double and triple banjos." },
          { job: "The tube itself", pick: "Pneumatic tubing", href: "/fittings-tubing/pneumatic-tubing", why: "Match the OD to the fitting." },
        ],
      }}
      faq={[
        { q: "How do push-in fittings work?", a: "Push the tube in until it stops; a collet grips it and an internal seal makes the joint. Hold the release collar in to pull the tube out.", icon: TouchAppOutlinedIcon },
        { q: "A-series or E-series?", a: "The A-series covers connectors, elbows, tees and multi tees for 4 to 12 mm tube. The E-series covers 4 to 16 mm and adds Y-pieces, crosses, banjos, reducers, plugs, flow control valves and hand valves.", icon: TuneOutlinedIcon },
        { q: "How do I match fitting and tube?", a: "By the tube's outside diameter: an 8 mm fitting takes 8 mm OD tube. The threaded end must match the port: BSP 1/8\" to 1/2\" or M5.", icon: StraightenOutlinedIcon },
        { q: "Can I order online?", a: "Yes. Every fitting and tube shows a shop price and can be added to the cart. For larger quantities, ask for a quote.", icon: ShoppingCartOutlinedIcon },
      ]}
      guides={[
        { label: "Pneumatic tubing", href: "/fittings-tubing/pneumatic-tubing" },
        { label: "Pneumatic actuators", href: "/actuators/pneumatic" },
        { label: "Tubings & fittings", href: "/fittings-tubing" },
        { label: "SPAC Pneumatic website", href: "https://www.spacpneumatic.co.uk/" },
      ]}
      cta={{ title: "Fittings and tube in one order", text: "Send a part list, or the tube sizes and threads you need, and our UK team will come back with price and lead time." }}
    />
  );
}
