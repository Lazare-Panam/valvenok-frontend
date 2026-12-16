"use client";

// JIC 37° flare fittings type page (Instrumentation fittings › JIC fittings).
// Sizes, ends and counts come from the Panam data behind the model lists.

import ChangeHistoryOutlinedIcon from "@mui/icons-material/ChangeHistoryOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import ThreeSixtyOutlinedIcon from "@mui/icons-material/ThreeSixtyOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import FamilyTypePage from "@/src/app/fittings-tubing/_kit/FamilyTypePage";

const BASE = "/fittings-tubing/instrumentation-fittings/jic-fittings";
const J = "https://pblol2.blob.core.windows.net/panam-images/products/jic/flare";
const fmt = (n: number) => n.toLocaleString("en-GB");

export default function JicFittingsView({ total, groups }: { total: number; groups: Record<string, number> }) {
  const g = (k: string) => groups[k] ?? 0;
  return (
    <FamilyTypePage
      total={total}
      hero={{
        kicker: "Instrumentation fittings",
        h1: ["JIC 37°", "flare fittings"],
        lead: <>Stainless steel 37° flare fittings for hydraulic and instrument lines: connectors, unions, adapters, sleeves, elbows, tees, crosses, nuts, caps and plugs. {fmt(total)} Panam part numbers, each with its own page.</>,
        brands: ["Panam"],
        img: `${J}/male-connector-jic.jpg`,
        imgAlt: "Panam SS316 JIC male connector",
        facts: [["Material", "Stainless steel 316"], ["Flare", "37°"], ["Tube sizes", "1/8\" – 2\""], ["Other end", "NPT, BSPT, BSPP, SAE/MS"], ["Swivel ends", "Yes, JIC swivel"], ["Models", fmt(total)]],
        primary: { label: "View all models", href: `${BASE}/all` },
        secondary: { label: "Request a quote", href: "/contact" },
      }}
      about={{
        kicker: "Overview",
        title: "How a JIC joint seals",
        paragraphs: [
          <>A JIC fitting seals on a 37° cone. The tube end is flared to match, and the nut pulls the flare onto the fitting&apos;s nose to make a metal-to-metal seal with no sealant on the flare side. The joint can be made and broken many times, which is why the 37° flare is common on hydraulic power units, mobile equipment and instrument lines that need regular maintenance.</>,
          <>Panam makes the range in stainless steel 316 (part numbers end in -SS) for tube from 1/8&quot; to 2&quot;. Fixed 37° flare ends and JIC swivel ends are both offered, and where one end is threaded it comes in NPT, BSPT, BSPP or SAE/MS straight thread.</>,
          <>The {fmt(total)} part numbers are grouped into six families below. Each opens as a filtered view of the one model list, and each part number has its own page with the full specification and a quote button.</>,
        ],
        aside: { title: "At a glance", rows: [["Brand", "Panam"], ["Material", "SS316"], ["Seal", "37° flare, metal to metal"], ["Tube sizes", "1/8\" – 2\""], ["Threaded ends", "NPT, BSPT, BSPP, SAE/MS"], ["Certificates", "On request"]] },
      }}
      cards={{
        kicker: "Families",
        title: "Every JIC fitting family",
        lead: "Pick a family to see its models, or open the full list and filter by type and end.",
        cards: [
          { title: "Connectors", text: "Male and female connectors: 37° flare on one end, a pipe or straight thread on the other.", tag: "MC · FC", count: g("connectors"), img: `${J}/male-connector-jic.jpg`, href: `${BASE}/connectors`, brands: ["Panam"] },
          { title: "Unions, swivel & bulkhead", text: "Unions, large hex unions, swivel unions, bulkhead unions and bulkhead lock nuts.", tag: "U · UL · SU · BU · BLN", count: g("unions-swivel"), img: `${J}/Union.jpg`, href: `${BASE}/unions-swivel`, brands: ["Panam"] },
          { title: "Reducing adapters & sleeves", text: "Reducing adapters to change flare size, and the sleeves that support each flared tube end.", tag: "RA · S", count: g("adapters-reducers"), img: `${J}/reducing-adaptors.jpg`, href: `${BASE}/adapters-reducers`, brands: ["Panam"] },
          { title: "Elbows", text: "Male, adjustable male, 45° male, female and union elbows.", tag: "ME · AME · LME · FE · UE", count: g("elbows"), img: `${J}/male-elbow.jpg`, href: `${BASE}/elbows`, brands: ["Panam"] },
          { title: "Tees & crosses", text: "Branch, run, union and swivel tees and union crosses.", tag: "MBT · MRT · UT · UC", count: g("tees"), img: `${J}/male-branch-tees.jpg`, href: `${BASE}/tees`, brands: ["Panam"] },
          { title: "Nuts, caps & plugs", text: "Nuts, tube caps, tube cap assemblies and tube plugs for closing off lines.", tag: "N · TC · TCA · TP", count: g("plugs"), img: `${J}/tube-plug.jpg`, href: `${BASE}/plugs`, brands: ["Panam"] },
        ],
      }}
      which={{
        title: "Which JIC fitting for which job",
        rows: [
          { job: "Flared tube into a threaded port", pick: "Male connector", href: `${BASE}/connectors`, why: "37° flare one end, NPT, BSPT, BSPP or SAE/MS male thread the other." },
          { job: "Join two flared tubes", pick: "Union", href: `${BASE}/unions-swivel`, why: "Flare on both ends; bulkhead unions pass through a panel." },
          { job: "Line up a fitting before tightening", pick: "Swivel union or adjustable elbow", href: `${BASE}/elbows`, why: "The swivel nut or lock nut lets you set the angle first." },
          { job: "Change flare size", pick: "Reducing adapter", href: `${BASE}/adapters-reducers`, why: "One flare size to another without a pipe-thread joint." },
          { job: "Branch a line", pick: "Tee or cross", href: `${BASE}/tees`, why: "Run, branch, union and swivel tees, and union crosses." },
          { job: "Cap a line during testing or maintenance", pick: "Tube cap or plug", href: `${BASE}/plugs`, why: "Closes a flared end or a flare port." },
        ],
      }}
      faq={[
        { q: "Is JIC the same as a 45° SAE flare?", a: "No. JIC fittings use a 37° flare; 45° SAE flare fittings use a different angle and do not seal against JIC parts. Check the flare angle before mixing parts.", icon: ChangeHistoryOutlinedIcon },
        { q: "Why use a sleeve with each flare?", a: "The sleeve sits between the nut and the flared tube end. It spreads the nut's load evenly across the back of the flare and supports the tube just behind it, which helps on lines with vibration or pressure cycling.", icon: BuildOutlinedIcon },
        { q: "What is the difference between a fixed and a swivel end?", a: "A swivel end carries a turning nut, so the fitting can be lined up before it is tightened. A fixed 37° flare end screws onto a mating nut. The model list shows which end each part has.", icon: ThreeSixtyOutlinedIcon },
        { q: "Which thread for the other end?", a: "Match the port. NPT and BSPT are tapered and seal on the thread with sealant; BSPP and SAE/MS are straight threads that seal with an O-ring or bonded seal.", icon: CompareArrowsOutlinedIcon },
        { q: "What material are the JIC fittings?", a: "Stainless steel 316; the part numbers end in -SS. Material certificates are available on request.", icon: ScienceOutlinedIcon },
      ]}
      guides={[
        { label: "Instrumentation fittings for hydrogen", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
        { label: "Tube fittings", href: "/fittings-tubing/instrumentation-fittings/tube-fittings" },
        { label: "Pipe fittings", href: "/fittings-tubing/instrumentation-fittings/pipe-fittings" },
        { label: "Panam Valves website", href: "https://www.panamvalve.com/" },
      ]}
      cta={{ title: "Need JIC fittings quoted?", text: "Send the part numbers, or the tube size, end types and quantity, and our UK team will come back with price and lead time." }}
    />
  );
}
