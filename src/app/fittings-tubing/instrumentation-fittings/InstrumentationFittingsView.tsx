"use client";

// Instrumentation fittings (menu: Tubings & Fittings › Instrumentation Fittings): category page in the
// shared CategoryPage layout. Each family has its own type page, table and part pages.
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { BRAND_LOGO } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import CategoryPage, { type Category } from "@/src/app/_category/CategoryPage";
import { TubeFittingDrawing } from "@/src/app/_category/drawings";

const IF = "/fittings-tubing/instrumentation-fittings";
const PB = "https://pblol2.blob.core.windows.net/panam-images/products";
const fmt = (n: number) => n.toLocaleString("en-GB");
const PANAM = { name: "Panam", logo: BRAND_LOGO.Panam, scale: 1.6 }, HIFLUX = { name: "Hiflux", logo: BRAND_LOGO.Hiflux };

export type InstrumentationCounts = { tube: number; pipe: number; jic: number; weld: number; sga: number };

export default function InstrumentationFittingsView({ c }: { c: InstrumentationCounts }) {
  const total = c.tube + c.pipe + c.jic + c.weld + c.sga;
  const cats: Category[] = [
    { key: "tube", title: "Tube Fittings", does: "Twin ferrules grip and seal the tube; the nut can be remade", text: "Twin-ferrule connectors, elbows, tees, adapters, unions, reducers and the ferrules, nuts, plugs and caps that go with them.", products: ["Connectors", "Elbows & tees", "Unions", "Reducers", "Ferrules & nuts"], sub: [`${fmt(c.tube)} models`, "twin ferrule"], tag: "1/16\" – 2\" · 2 – 50 mm", img: `${PB}/tube-fittings/union-cross.png`, href: `${IF}/tube-fittings` },
    { key: "pipe", title: "Pipe Fittings", does: "Male and female threads in NPT, BSPT, BSPP, SAE/MS and metric", text: "Threaded nipples, couplings, adapters, bushings, plugs, caps, elbows, tees, crosses and unions.", products: ["Nipples & couplings", "Adapters & bushings", "Elbows", "Tees & crosses", "Unions"], sub: [`${fmt(c.pipe)} models`, "threaded"], tag: "NPT · BSPT · BSPP", img: `${PB}/pipe-fittings/female-tee-bspp.png`, href: `${IF}/pipe-fittings` },
    { key: "jic", title: "JIC Flare Fittings", does: "37° flare seals metal to metal, many times over", text: "37° flare connectors, unions, swivel and bulkhead fittings, elbows, tees, sleeves, caps and plugs.", products: ["Connectors", "Unions & swivel", "Elbows", "Tees", "Caps & plugs"], sub: [`${fmt(c.jic)} models`, "37° flare"], tag: "37° flare", img: `${PB}/jic/flare/male-connector-jic.jpg`, href: `${IF}/jic-fittings` },
    { key: "weld", title: "Weld Fittings", does: "Tube socket weld, NPT on the other end", text: "Tube socket weld connectors, elbows and tees with NPT threads on the other end.", products: ["Connectors", "Elbows", "Tees"], sub: [`${fmt(c.weld)} models`, "socket weld"], tag: "Socket weld × NPT", img: `${PB}/weld-fittings/elbow-weld.jpg`, href: `${IF}/weld-fittings` },
    { key: "sga", title: "Swivel Gauge Adaptors", does: "Swivels through 360° after tightening", text: "Turn a pressure gauge to face the right way after it is tightened, without twisting the line.", products: ["Type M", "Type S"], sub: [`${fmt(c.sga)} models`, "for gauges"], tag: "Type M · Type S", img: `${PB}/swivel-gauge/PSGA-8N-SS%20-%20JPG.jpg`, href: `${IF}/swivel-gauge-adaptors` },
    { key: "hp", title: "High Pressure Fittings", does: "Cone-and-thread fittings, with their own range and model list", text: "Cone-and-thread fittings, adapters and tubing for high pressure service, on their own page.", products: ["Cone & thread fittings", "Adapters"], sub: ["Panam, Hiflux", "cone & thread"], tag: "Cone & thread", img: `${PB}/high-pressure-fittings/hp-elbow.png`, href: "/high-pressure/fittings", brands: [PANAM, HIFLUX] },
  ];
  return (
    <CategoryPage config={{
      h1: ["Instrumentation", "fittings"],
      lead: `Stainless steel 316 tube, pipe, JIC flare and weld fittings, plus swivel gauge adaptors, for the small-bore lines that carry signals, samples and chemicals between process lines, valves, gauges and analysers. ${fmt(total)} Panam part numbers, each with its own page.`,
      brands: [PANAM], cats,
      stats: [
        { value: fmt(total), unit: "models", label: "Five Panam families, each part with its own page" },
        { value: "316", unit: "stainless", label: "Every family on this page (part numbers end in -SS)" },
        { value: "1/16″–2″", label: "Inch tube; metric tube from 2 to 50 mm" },
        { value: "5", unit: "thread forms", label: "NPT, BSPT, BSPP, SAE/MS and metric" },
      ],
      finder: {
        kicker: "Fitting finder", title: "Not sure which family?", lead: "The choice comes down to how the joint is made. Pick your job and we’ll show the family.", ask: "What are you joining?", need: "You’ll need",
        jobs: [
          { label: "Instrument tube that must come apart", parts: "A twin-ferrule tube fitting. Inch and metric ferrules do not interchange.", picks: ["tube"] },
          { label: "Threaded pipe, valves and gauges", parts: "A pipe fitting in the same thread form as the port.", picks: ["pipe"] },
          { label: "Tube into a threaded port", parts: "A male connector: ferrules on the tube side, a pipe thread on the other.", picks: ["tube"] },
          { label: "Hydraulic or flared tube", parts: "A JIC fitting with a 37° flare.", picks: ["jic"] },
          { label: "A permanent joint", parts: "A weld fitting: socket weld on the tube side, NPT on the other end.", picks: ["weld"] },
          { label: "A gauge that must face the operator", parts: "A swivel gauge adaptor between the gauge and the line.", picks: ["sga"] },
          { label: "High pressure line", parts: "Cone-and-thread fittings, matched to the tube’s pressure class.", picks: ["hp"] },
        ],
      },
      types: { title: "Every instrumentation fitting we supply", lead: "Five Panam families in stainless steel 316, plus the high pressure range. Each one opens its own page, with every model in its table." },
      how: {
        title: "How a tube fitting seals",
        steps: [["The tube", "slides through the nut and both ferrules into the body. It needs no thread."], ["The nut", "is tightened and pushes the ferrules forward."], ["Two ferrules", "grip the tube and seal it against the body. The nut can be undone and remade."]],
        drawing: <TubeFittingDrawing />,
      },
      quality: {
        kicker: "Sizes & threads", title: "The same material across every family",
        lead: "Every Panam family on this page is stainless steel 316, so tube, pipe, flare and weld joints can be matched on one line.",
        list: {
          title: "Good to know",
          items: [
            { icon: DescriptionOutlinedIcon, title: "A page for every part", text: "with the full specification and a quote button" },
            { icon: VerifiedOutlinedIcon, title: "Material certificates", text: "available on request" },
            { icon: CompareArrowsOutlinedIcon, title: "Inch and metric don’t mix", text: "match the ferrules to the tube’s outer diameter" },
            { icon: SpeedOutlinedIcon, title: "Pressure rating", text: "depends on size and tube, confirmed on your quote" },
          ],
        },
        panel: {
          title: "Size ranges",
          figures: [
            { value: "2–50", unit: "mm", label: "Tube fittings; inch tube from 1/16\" to 2\"" },
            { value: "1/8″–2″", label: "JIC and weld fittings; weld also 6 to 38 mm tube" },
            { value: "1/16″–2″", label: "Threads on pipe fittings" },
          ],
          chipsTitle: "Thread forms", chips: ["NPT", "BSPT", "BSPP", "SAE/MS", "Metric"],
        },
      },
      uses: { title: "Guides and related pages", links: [["Instrumentation fittings for hydrogen", "/news/instrumentation-fittings-hydrogen-leak-tight-threads"], ["Instrumentation tubing", "/fittings-tubing/tubing"], ["High pressure fittings", "/high-pressure/fittings"], ["Instrumentation valves", "/valves/instrumentation-valves"], ["Panam Valves website", "https://www.panamvalve.com/"]] },
      faq: { title: "Instrumentation fitting questions", items: [
        { q: "Tube fitting or pipe fitting: what is the difference?", a: "A tube fitting grips the outside of tube with ferrules and a nut, so the tube needs no thread. A pipe fitting screws onto or into a threaded pipe or port. Many lines use both: tube runs between instruments, and a male connector takes the tube into a pipe-threaded port.", icon: CompareArrowsOutlinedIcon },
        { q: "Do you have both inch and metric sizes?", a: "Yes. Tube fittings come in inch tube from 1/16\" to 2\" and metric tube from 2 mm to 50 mm; weld fittings in 1/8\" to 2\" and 6 to 38 mm. Inch and metric ferrules do not interchange.", icon: StraightenOutlinedIcon },
        { q: "What material are the fittings made from?", a: "Every family on this page is stainless steel 316 (part numbers end in -SS). Material certificates are available on request.", icon: ScienceOutlinedIcon },
        { q: "What about higher pressures?", a: "For cone-and-thread fittings and tubing, see the high pressure fittings page. For the families here, the rating depends on size and on the tube, so we confirm it on the quote.", icon: SpeedOutlinedIcon },
        { q: "Can I buy the tubing as well?", a: "Yes. Instrumentation tubing is on its own page, so you can quote tube and fittings in one enquiry and keep sizes and materials matched.", icon: LinkOutlinedIcon },
      ] },
      cta: { title: "Quote tube and fittings together", text: "Send a part list or a line description (tube size, thread, media) and our UK team will match the fittings and come back with price and lead time." },
    }} />
  );
}
