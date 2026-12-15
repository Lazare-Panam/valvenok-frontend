"use client";

// SPAC pneumatic tubing: the sections under the series hero (level-3 type page; models at ./products). Types, sizes,
// colours and lengths from the SPAC data behind the list.

import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import LoopOutlinedIcon from "@mui/icons-material/LoopOutlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { SeriesSections } from "@/src/app/fittings-tubing/_kit/TypePage";

const T = "/fittings-tubing/pneumatic-tubing";

export default function PTubeSeries() {
  return (
    <SeriesSections
      about={{
        kicker: "About the range",
        title: "Air tube by the roll, and recoil hoses",
        paragraphs: [
          "SPAC pneumatic tubing comes in four kinds. Polyurethane tube is sold on rolls from 50 m to 1,000 m, in 4 mm to 16 mm OD. Recoil hoses are coiled polyurethane lines of 3, 5, 10 or 15 m, some with swivel connectors (BSP 1/4 or 3/8) on both ends. Anti-spark tube has an anti-spark outer coating over the polyurethane, on 50 m rolls, and anti-spark recoil hoses come in 5, 10 and 15 m.",
          "Each part number gives the outside and inside diameter, colour and length, so the tube can be matched to SPAC push-in fittings of the same OD. A tube cutter is listed with the range.",
          "Every part has a listed shop price and can go straight into the cart, or onto a quote for larger quantities. Each part number has its own page.",
        ],
        aside: { title: "At a glance", rows: [["Brand", "SPAC"], ["Material", "Polyurethane"], ["OD", "4 – 16 mm"], ["Rolls", "50 – 1,000 m"], ["Recoil hoses", "3 – 15 m"], ["Buying", "Cart or quote"]] },
      }}
      which={{
        title: "Which tube for which job",
        rows: [
          { job: "Fixed air lines on a machine", pick: "Polyurethane tube", href: `${T}/products`, why: "On rolls; cut to length and use push-in fittings." },
          { job: "Air tool or blow gun on a bench", pick: "Recoil hose", href: `${T}/products`, why: "Stretches to reach and coils back; some have connectors fitted." },
          { job: "Where sparks are a risk, such as near welding", pick: "Anti-spark tube or recoil hose", href: `${T}/products`, why: "Anti-spark outer coating." },
          { job: "Fittings to match", pick: "Push-in fittings", href: "/fittings-tubing/pneumatic-fittings", why: "Choose fittings by the tube OD." },
        ],
      }}
      faq={[
        { q: "How do I choose the tube size?", a: "Pneumatic tube is sized by its outside diameter (OD), which must match the push-in fitting. The inside diameter (ID) sets the flow. Each part lists both, for example 8 × 5 mm.", icon: StraightenOutlinedIcon },
        { q: "What lengths do recoil hoses come in?", a: "3, 5, 10 and 15 m for recoil hoses, and 5, 10 and 15 m for anti-spark recoil hoses. Some have swivel connectors (BSP 1/4 or 3/8) on both ends.", icon: LoopOutlinedIcon },
        { q: "What is anti-spark tube for?", a: "It has an anti-spark outer coating over the polyurethane tube, for air lines where sparks are a risk, such as near welding. Each part's description gives the coated OD.", icon: LocalFireDepartmentOutlinedIcon },
        { q: "Can I buy online?", a: "Yes. Every tube shows a shop price and can be added to the cart. For larger quantities, ask for a quote.", icon: ShoppingCartOutlinedIcon },
      ]}
      guides={[
        { label: "Pneumatic fittings", href: "/fittings-tubing/pneumatic-fittings" },
        { label: "Instrumentation tubing", href: "/fittings-tubing/tubing" },
        { label: "SPAC Pneumatic website", href: "https://www.spacpneumatic.co.uk/" },
      ]}
      cta={{ title: "Need tubing in quantity?", text: "Send the part numbers, or the OD, colour and length, and our UK team will come back with price and lead time." }}
    />
  );
}
