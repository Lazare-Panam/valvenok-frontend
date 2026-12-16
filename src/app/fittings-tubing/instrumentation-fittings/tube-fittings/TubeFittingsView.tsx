"use client";

// Tube fittings type page (Tubings & Fittings › Instrumentation fittings ›
// Tube fittings). Sizes, threads and counts come from the Panam data behind
// the model lists; no pressure rating is claimed (it depends on size,
// material and tube wall).

import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import FamilyTypePage from "@/src/app/fittings-tubing/_kit/FamilyTypePage";

const B = "https://pblol2.blob.core.windows.net/panam-images/products/tube-fittings";
const BASE = "/fittings-tubing/instrumentation-fittings/tube-fittings";
const fmt = (n: number) => n.toLocaleString("en-GB");

export default function TubeFittingsView({ total, groups }: { total: number; groups: Record<string, number> }) {
  const g = (k: string) => groups[k] ?? 0;
  return (
    <FamilyTypePage
      total={total}
      hero={{
        kicker: "Instrumentation fittings",
        h1: ["SS316", "tube fittings"],
        lead: <>Twin-ferrule compression fittings for instrument and process tube: connectors, elbows, tees, adapters, unions and reducers, with the plugs, caps, nuts and ferrules that complete each joint. {fmt(total)} Panam part numbers, each with its own page.</>,
        brands: ["Panam"],
        img: `${B}/union-cross.png`,
        imgAlt: "Panam SS316 union cross tube fitting",
        facts: [["Material", "Stainless steel 316"], ["Inch tube", "1/16\" – 2\""], ["Metric tube", "2 – 50 mm"], ["Threads", "NPT, BSPT, BSPP, SAE/MS, metric"], ["Seal", "Twin ferrule"], ["Models", fmt(total)]],
        primary: { label: "View all models", href: `${BASE}/all` },
        secondary: { label: "Request a quote", href: "/contact" },
      }}
      about={{
        kicker: "Overview",
        title: "What a tube fitting does",
        paragraphs: [
          <>A tube fitting joins instrument tube to a port, a pipe thread or another tube without welding. Panam tube fittings use two ferrules: when the nut is tightened, the front ferrule is driven into the fitting body to form the seal, and the back ferrule grips the tube behind it against pressure and vibration.</>,
          <>Every part listed here is stainless steel 316 (the part numbers end in -SS), in inch tube sizes from 1/16&quot; to 2&quot; and metric sizes from 2 mm to 50 mm. Threaded ends come in NPT, BSPT, BSPP, SAE/MS straight and metric forms, so one range serves both US and European equipment. Metric and inch ferrules do not interchange, so match the tube OD and its unit exactly.</>,
          <>The {fmt(total)} part numbers are split into eight groups below. Each group opens as a filtered view of the one model list, and every part number has its own page with the full specification, a quote button and WhatsApp support.</>,
        ],
        aside: { title: "At a glance", rows: [["Brand", "Panam"], ["Material", "SS316"], ["Ferrules", "Front + back (twin)"], ["Inch sizes", "1/16\" – 2\""], ["Metric sizes", "2 – 50 mm"], ["Certificates", "On request"]] },
      }}
      cards={{
        kicker: "Families",
        title: "Every tube fitting family",
        lead: "Pick a family to see its models, or open the full list and filter by type, tube OD and thread.",
        cards: [
          { title: "Connectors, elbows & tees", text: "Male, female, bulkhead and bore-through connectors, male and female elbows (90° and 45°) and run and branch tees.", tag: "NPT · BSPT · BSPP · SAE/MS", count: g("connectors"), img: `${B}/Bulkhead-Connector.jpg`, href: `${BASE}/connectors`, brands: ["Panam"] },
          { title: "Adapters", text: "Male and female adapters that take a tube fitting to a threaded port.", tag: "Male · female", count: g("adapters"), img: `${B}/male_adaptor.jpg`, href: `${BASE}/adapters`, brands: ["Panam"] },
          { title: "Unions", text: "Unions, reducing unions, bulkhead unions, union elbows, tees and crosses for tube-to-tube joints.", tag: "Tube to tube", count: g("unions"), img: `${B}/union-cross.png`, href: `${BASE}/unions`, brands: ["Panam"] },
          { title: "Reducers", text: "Reducers, reducer elbows and bulkhead reducers to step from one tube size to another.", tag: "Size change", count: g("reducer"), img: `${B}/reducer.jpg`, href: `${BASE}/reducer`, brands: ["Panam"] },
          { title: "Port connectors", text: "Port connectors and reducing port connectors that join a fitting body straight to another fitting.", tag: "Body to body", count: g("port-connectors"), img: `${B}/port-connector.jpg`, href: `${BASE}/port-connectors`, brands: ["Panam"] },
          { title: "Weld & gauge connectors", text: "Male pipe weld connectors and elbows, tube socket weld connectors and elbows, and gauge connectors.", tag: "Weld · gauge", count: g("weld-gauge"), img: `${B}/male-pipe-weld-connector.jpg`, href: `${BASE}/weld-gauge`, brands: ["Panam"] },
          { title: "Plugs, caps, nuts & ferrules", text: "Tube plugs and caps, nuts, front and back ferrules and pipe inserts, for new joints and spares.", tag: "Spares", count: g("accessories"), img: `${B}/tube_plug.jpg`, href: `${BASE}/accessories`, brands: ["Panam"] },
          { title: "Dielectric fittings & gaskets", text: "Dielectric unions and male connectors, plus PRS gaskets for parallel-thread ports.", tag: "Isolation", count: g("die-electric"), img: `${B}/dielectric-fittings.jpg`, href: `${BASE}/die-electric`, brands: ["Panam"] },
        ],
      }}
      which={{
        title: "Which tube fitting for which job",
        rows: [
          { job: "Tube into a threaded port (valve, gauge, manifold)", pick: "Male connector", href: `${BASE}/connectors`, why: "Tube end one side, male NPT, BSPT, BSPP, SAE/MS or metric thread the other." },
          { job: "Turn a corner at the port", pick: "Male or female elbow", href: `${BASE}/connectors`, why: "Avoids a tight tube bend next to the fitting." },
          { job: "Join two tubes", pick: "Union", href: `${BASE}/unions`, why: "Tube fitting on both ends; reducing unions change size at the same time." },
          { job: "Pass a tube through a panel", pick: "Bulkhead union or connector", href: `${BASE}/unions`, why: "Locks to the panel with a nut." },
          { job: "Change tube size", pick: "Reducer", href: `${BASE}/reducer`, why: "Steps from one tube OD to another, straight or as an elbow." },
          { job: "Weld the fitting to a pipe or tube", pick: "Weld connector", href: `${BASE}/weld-gauge`, why: "Pipe butt-weld or tube socket-weld end on one side." },
          { job: "Close off a line or keep spares", pick: "Plug, cap, nut or ferrules", href: `${BASE}/accessories`, why: "Order front and back ferrules as a pair for each joint." },
        ],
      }}
      faq={[
        { q: "Can I mix inch and metric tube fittings?", a: "No. Metric and inch ferrules do not interchange, even where the sizes look close (for example 6 mm and 1/4\"). Match the tube OD and its unit exactly; the model list lets you filter by unit.", icon: StraightenOutlinedIcon },
        { q: "Which thread should I choose: NPT, BSPT or BSPP?", a: "Match the port. NPT and BSPT are tapered threads that seal on the flanks with sealant or tape. BSPP, SAE/MS and metric are parallel threads that need a bonded washer, O-ring or face seal to make the pressure seal.", icon: CompareArrowsOutlinedIcon },
        { q: "What material are the fittings made from?", a: "Every tube fitting listed here is stainless steel 316; the part numbers end in -SS. For other materials, send us the part number and the material you need and we will check with the factory.", icon: ScienceOutlinedIcon },
        { q: "What pressure are they rated for?", a: "The rating depends on the fitting size and on the tube's material and wall thickness, so we confirm it for your tube on the quote rather than giving one figure for the range.", icon: BuildOutlinedIcon },
        { q: "Do the fittings come with certificates?", a: "Material certificates are available on request. Tell us what you need when you ask for a quote.", icon: VerifiedOutlinedIcon },
      ]}
      guides={[
        { label: "Instrumentation fittings for hydrogen", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
        { label: "Instrumentation tubing", href: "/fittings-tubing/tubing" },
        { label: "Pipe fittings", href: "/fittings-tubing/instrumentation-fittings/pipe-fittings" },
        { label: "High pressure fittings", href: "/high-pressure/fittings" },
        { label: "Panam Valves website", href: "https://www.panamvalve.com/" },
      ]}
      cta={{ title: "Need a tube fitting quoted?", text: "Send the part numbers, or the tube OD, thread and quantity, and our UK team will come back with price and lead time." }}
    />
  );
}
