"use client";

// Instrumentation fittings type page (Tubings & Fittings › Instrumentation
// fittings): the five Panam families on this branch of the menu, with links
// to high pressure fittings and tubing. Counts come from the model lists.

import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import TypePage from "@/src/app/fittings-tubing/_kit/TypePage";

const IF = "/fittings-tubing/instrumentation-fittings";
const PB = "https://pblol2.blob.core.windows.net/panam-images/products";
const fmt = (n: number) => n.toLocaleString("en-GB");

export type InstrumentationCounts = { tube: number; pipe: number; jic: number; weld: number; sga: number };

export default function InstrumentationFittingsView({ c }: { c: InstrumentationCounts }) {
  const total = c.tube + c.pipe + c.jic + c.weld + c.sga;
  return (
    <TypePage
      hero={{
        kicker: "Tubings & fittings",
        h1: ["Instrumentation", "fittings"],
        lead: <>Stainless steel 316 tube, pipe, JIC flare and weld fittings, plus swivel gauge adaptors, for instrument and process lines. {fmt(total)} Panam part numbers, each with its own page.</>,
        brands: ["Panam"],
        img: `${PB}/tube-fittings/Bulkhead-Connector.jpg`,
        imgAlt: "Panam SS316 bulkhead connector tube fitting",
        facts: [["Material", "Stainless steel 316"], ["Families", "5"], ["Models", fmt(total)], ["Inch sizes", "1/16\" – 2\""], ["Metric tube", "2 – 50 mm"], ["Threads", "NPT, BSPT, BSPP, SAE/MS, metric"]],
        primary: { label: "Tube fittings", href: `${IF}/tube-fittings` },
        secondary: { label: "Request a quote", href: "/contact" },
      }}
      about={{
        kicker: "Overview",
        title: "One family for every instrument connection",
        paragraphs: [
          <>Instrumentation fittings connect the small-bore tube and pipe that carry signals, samples and chemicals between process lines, valves, gauges and analysers. The choice of family comes down to how the joint is made: twin-ferrule compression on tube, a thread on pipe, a 37° flare, or a weld.</>,
          <>Panam makes all five families on this page in stainless steel 316. Tube fittings cover inch tube from 1/16&quot; to 2&quot; and metric tube from 2 mm to 50 mm; pipe fittings cover threads from 1/16&quot; to 2&quot;; JIC fittings cover 1/8&quot; to 2&quot; tube; weld fittings take 1/8&quot; to 2&quot; and 6 to 38 mm tube with NPT ends. Threaded ends come in NPT, BSPT, BSPP, SAE/MS and metric forms.</>,
          <>Each family has its own model list with filters, and every part number has its own page with the full specification and a quote button. For cone-and-thread fittings at higher pressure, see high pressure fittings.</>,
        ],
        aside: { title: "Models per family", rows: [["Tube fittings", fmt(c.tube)], ["Pipe fittings", fmt(c.pipe)], ["JIC flare fittings", fmt(c.jic)], ["Weld fittings", fmt(c.weld)], ["Swivel gauge adaptors", fmt(c.sga)]] },
      }}
      cards={{
        kicker: "Families",
        title: "Choose a fitting family",
        cards: [
          { title: "Tube fittings", text: "Twin-ferrule connectors, elbows, tees, adapters, unions, reducers and the ferrules, nuts, plugs and caps that go with them.", tag: "1/16\" – 2\" · 2 – 50 mm", count: c.tube, img: `${PB}/tube-fittings/union-cross.png`, href: `${IF}/tube-fittings`, brands: ["Panam"] },
          { title: "Pipe fittings", text: "Threaded nipples, couplings, adapters, bushings, plugs, caps, elbows, tees, crosses and unions.", tag: "NPT · BSPT · BSPP", count: c.pipe, img: `${PB}/pipe-fittings/female-tee-bspp.png`, href: `${IF}/pipe-fittings`, brands: ["Panam"] },
          { title: "JIC flare fittings", text: "37° flare connectors, unions, swivel and bulkhead fittings, elbows, tees, sleeves, caps and plugs.", tag: "37° flare", count: c.jic, img: `${PB}/jic/flare/male-connector-jic.jpg`, href: `${IF}/jic-fittings`, brands: ["Panam"] },
          { title: "Weld fittings", text: "Tube socket weld connectors, elbows and tees with NPT threads on the other end.", tag: "Socket weld × NPT", count: c.weld, img: `${PB}/weld-fittings/elbow-weld.jpg`, href: `${IF}/weld-fittings`, brands: ["Panam"] },
          { title: "Swivel gauge adaptors", text: "Turn a pressure gauge to face the right way after it is tightened, without twisting the line.", tag: "Type M · Type S", count: c.sga, img: `${PB}/swivel-gauge/PSGA-8N-SS%20-%20JPG.jpg`, href: `${IF}/swivel-gauge-adaptors`, brands: ["Panam"] },
          { title: "High pressure fittings", text: "Cone-and-thread fittings, adapters and tubing for high pressure service, on their own page.", tag: "Cone & thread", img: `${PB}/high-pressure-fittings/hp-elbow.png`, href: "/high-pressure/fittings", brands: ["Panam", "Hiflux"] },
        ],
      }}
      which={{
        title: "Which family for which joint",
        rows: [
          { job: "Instrument tube, joint must come apart", pick: "Tube fittings", href: `${IF}/tube-fittings`, why: "Twin ferrules grip and seal the tube; the nut can be remade." },
          { job: "Threaded pipe, valves and gauges", pick: "Pipe fittings", href: `${IF}/pipe-fittings`, why: "Male and female threads in NPT, BSPT, BSPP, SAE/MS and metric." },
          { job: "Hydraulic or flared tube", pick: "JIC flare fittings", href: `${IF}/jic-fittings`, why: "37° flare seals metal to metal, many times over." },
          { job: "Permanent joint on the tube side", pick: "Weld fittings", href: `${IF}/weld-fittings`, why: "Tube socket weld, NPT on the other end." },
          { job: "A gauge that must face the operator", pick: "Swivel gauge adaptors", href: `${IF}/swivel-gauge-adaptors`, why: "Swivels through 360° after tightening." },
          { job: "Cone-and-thread, high pressure", pick: "High pressure fittings", href: "/high-pressure/fittings", why: "Their own range and model list." },
        ],
      }}
      faq={[
        { q: "Tube fitting or pipe fitting: what is the difference?", a: "A tube fitting grips the outside of tube with ferrules and a nut, so the tube needs no thread. A pipe fitting screws onto or into a threaded pipe or port. Many lines use both: tube runs between instruments, and a male connector takes the tube into a pipe-threaded port.", icon: CompareArrowsOutlinedIcon },
        { q: "Do you have both inch and metric sizes?", a: "Yes. Tube fittings come in inch tube from 1/16\" to 2\" and metric tube from 2 mm to 50 mm; weld fittings in 1/8\" to 2\" and 6 to 38 mm. Inch and metric ferrules do not interchange.", icon: StraightenOutlinedIcon },
        { q: "What material are the fittings made from?", a: "Every family on this page is stainless steel 316 (part numbers end in -SS). Material certificates are available on request.", icon: ScienceOutlinedIcon },
        { q: "What about higher pressures?", a: "For cone-and-thread fittings and tubing, see the high pressure fittings page. For the families here, the rating depends on size and on the tube, so we confirm it on the quote.", icon: SpeedOutlinedIcon },
        { q: "Can I buy the tubing as well?", a: "Yes. Instrumentation tubing is on its own page, so you can quote tube and fittings in one enquiry and keep sizes and materials matched.", icon: LinkOutlinedIcon },
      ]}
      guides={[
        { label: "Instrumentation fittings for hydrogen", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
        { label: "Instrumentation tubing", href: "/fittings-tubing/tubing" },
        { label: "High pressure fittings", href: "/high-pressure/fittings" },
        { label: "Tubings & fittings", href: "/fittings-tubing" },
        { label: "Panam Valves website", href: "https://www.panamvalve.com/" },
      ]}
      cta={{ title: "Quote tube and fittings together", text: "Send a part list or a line description (tube size, thread, media) and our UK team will match the fittings and come back with price and lead time." }}
    />
  );
}
