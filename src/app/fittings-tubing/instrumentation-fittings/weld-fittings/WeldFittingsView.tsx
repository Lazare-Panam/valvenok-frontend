"use client";

// Weld fittings type page (Instrumentation fittings › Weld fittings): Panam
// SS316 tube socket weld fittings with an NPT thread on the other end.

import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import FamilyTypePage from "@/src/app/fittings-tubing/_kit/FamilyTypePage";

const BASE = "/fittings-tubing/instrumentation-fittings/weld-fittings";
const W = "https://pblol2.blob.core.windows.net/panam-images/products/weld-fittings";
const fmt = (n: number) => n.toLocaleString("en-GB");

export default function WeldFittingsView({ total, groups }: { total: number; groups: Record<string, number> }) {
  const g = (k: string) => groups[k] ?? 0;
  return (
    <FamilyTypePage
      total={total}
      hero={{
        kicker: "Instrumentation fittings",
        h1: ["SS316", "weld fittings"],
        lead: <>Tube socket weld connectors, elbows and tees with an NPT thread on the other end, for joints that are welded on the tube side. {fmt(total)} Panam part numbers, each with its own page.</>,
        brands: ["Panam"],
        img: `${W}/elbow-weld.jpg`,
        imgAlt: "Panam SS316 tube socket weld elbow",
        facts: [["Material", "Stainless steel 316"], ["Weld end", "Tube socket weld"], ["Inch tube", "1/8\" – 2\""], ["Metric tube", "6 – 38 mm"], ["Thread end", "NPT"], ["Models", fmt(total)]],
        primary: { label: "View all models", href: `${BASE}/all` },
        secondary: { label: "Request a quote", href: "/contact" },
      }}
      about={{
        kicker: "Overview",
        title: "Welded on the tube, threaded on the port",
        paragraphs: [
          <>A tube socket weld fitting takes the tube into a socket and is fillet-welded round it, so the tube side has no ferrules or nut to loosen. The other end carries an NPT male or female thread to go into a valve, gauge, manifold or pipe fitting.</>,
          <>Panam makes these weld fittings in stainless steel 316 (part numbers end in -SS) for inch tube from 1/8&quot; to 2&quot; and metric tube from 6 mm to 38 mm, with NPT threads from 1/8&quot; to 2&quot;. The range covers male and female connectors, male and female elbows, and male run and branch tees.</>,
          <>The {fmt(total)} part numbers sit in three families below. Each opens as a filtered view of the one model list, and each part number has its own page with a quote button. For joints that must be taken apart, see tube fittings instead.</>,
        ],
        aside: { title: "At a glance", rows: [["Brand", "Panam"], ["Material", "SS316"], ["Weld end", "Tube socket weld (TSW)"], ["Inch tube", "1/8\" – 2\""], ["Metric tube", "6 – 38 mm"], ["Thread end", "NPT"]] },
      }}
      cards={{
        kicker: "Families",
        title: "Every weld fitting family",
        cards: [
          { title: "Connectors", text: "Male and female connectors: tube socket weld on one end, NPT on the other.", tag: "MC · FC", count: g("connectors"), img: `${W}/connector-weld.jpg`, href: `${BASE}/connectors`, brands: ["Panam"] },
          { title: "Elbows", text: "Male and female elbows for a 90° turn at the port.", tag: "ME · FE", count: g("elbows"), img: `${W}/elbow-weld.jpg`, href: `${BASE}/elbows`, brands: ["Panam"] },
          { title: "Tees", text: "Male run and male branch tees to take a branch off a welded line.", tag: "Run · branch", count: g("tees"), img: `${W}/male-run-tee-weld.jpg`, href: `${BASE}/tees`, brands: ["Panam"] },
        ],
      }}
      which={{
        title: "Which weld fitting for which job",
        rows: [
          { job: "Welded tube into a female NPT port", pick: "Male connector", href: `${BASE}/connectors`, why: "Tube socket weld one end, male NPT the other." },
          { job: "Welded tube onto a male NPT thread", pick: "Female connector", href: `${BASE}/connectors`, why: "Tube socket weld one end, female NPT the other." },
          { job: "Turn 90° at the port", pick: "Male or female elbow", href: `${BASE}/elbows`, why: "Saves a tight tube bend next to the fitting." },
          { job: "Take a branch off the line", pick: "Run or branch tee", href: `${BASE}/tees`, why: "NPT on the run or on the branch." },
          { job: "A joint you will take apart", pick: "Tube fittings", href: "/fittings-tubing/instrumentation-fittings/tube-fittings", why: "Twin-ferrule ends can be remade; a weld cannot." },
        ],
      }}
      faq={[
        { q: "When should I use a weld fitting instead of a tube fitting?", a: "Use a weld fitting where the tube side should stay permanently joined, for example where you want no nut or ferrules to check. Use a twin-ferrule tube fitting where the joint has to be taken apart for maintenance.", icon: LocalFireDepartmentOutlinedIcon },
        { q: "Which tube sizes are available?", a: "Inch tube from 1/8\" to 2\" and metric tube from 6 mm to 38 mm, with NPT threads from 1/8\" to 2\". The model list shows every combination.", icon: StraightenOutlinedIcon },
        { q: "Is the thread end NPT only?", a: "Yes, every weld fitting in this range has an NPT thread on the other end. For BSPT or BSPP ports, ask us and we will check what Panam can supply.", icon: CompareArrowsOutlinedIcon },
        { q: "What material are they?", a: "Stainless steel 316; the part numbers end in -SS. Material certificates are available on request.", icon: ScienceOutlinedIcon },
      ]}
      guides={[
        { label: "Tube fittings", href: "/fittings-tubing/instrumentation-fittings/tube-fittings" },
        { label: "Weld & gauge tube connectors", href: "/fittings-tubing/instrumentation-fittings/tube-fittings/weld-gauge" },
        { label: "Instrumentation tubing", href: "/fittings-tubing/tubing" },
        { label: "Panam Valves website", href: "https://www.panamvalve.com/" },
      ]}
      cta={{ title: "Need weld fittings quoted?", text: "Send the part numbers, or the tube size, thread and quantity, and our UK team will come back with price and lead time." }}
    />
  );
}
