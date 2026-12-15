"use client";

// HP cone & thread fittings: section page (shared SectionPage). Type cards carry counts and
// pressure ranges worked out on the server from the fittings data (page.tsx).
import Link from "next/link";
import { Box } from "@mui/material";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import CableOutlinedIcon from "@mui/icons-material/CableOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { T } from "@/src/app/Landing/modern/tokens";
import { wrap, Kicker, H2, Lead } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import SectionPage, { type SectionConfig, type SectionType } from "./_shared/SectionPage";

const P = "/high-pressure/fittings/products";

// Hiflux accessories listed under the Hiflux UK fittings table (kept from the 14 Dec SEO fix)
const EXTRAS = [
  { title: "Anti-vibration accessories", body: "Hiflux gland and collar assemblies with an anti-vibration design, at 1,379 and 4,137 bar (20,000 and 60,000 psi), for lines exposed to pump pulsation or machine vibration.", href: "/hydrogen-cryogenic/fittings/products?type=Fitting%20Accessory" },
  { title: "Manifold blocks", body: "Multi-port blocks that split one supply to several outlets, 1,034 to 4,137 bar (15,000 to 60,000 psi), with cone and thread (UNF), NPT female or PT female (= BSPT / Rc) ports.", href: "/hydrogen-cryogenic/fittings/products?type=Manifold%20Block" },
  { title: "Tube caps", body: "Caps that seal off unused coned and threaded lines, at 1,034, 1,379 and 4,137 bar (15,000, 20,000 and 60,000 psi).", href: "/hydrogen-cryogenic/fittings/products?type=Tube%20Cap" },
  { title: "Blue Lube thread lubricant", body: "Oil-based thread lubricant for stainless steel high pressure threads, used to prevent galling and seizing when glands are tightened.", href: "/hydrogen-cryogenic/fittings/products?type=Thread%20Lubricant" },
];

function Extras({ specs }: { specs: [string, string][] }) {
  return (
    <Box component="section" aria-labelledby="h2-acc" sx={{ py: { xs: 6, md: 9 }, bgcolor: T.surface }}>
      <Box sx={wrap}>
        <Kicker>Hiflux extras</Kicker>
        <H2 id="h2-acc">Accessories, manifold blocks & thread lubricant</H2>
        <Lead>Listed with the Hiflux UK fittings: the parts that go with cone & thread fittings on a high pressure line.</Lead>
        <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: 2 }}>
          {EXTRAS.map((x) => (
            <Box key={x.title} component={Link} href={x.href} sx={{ display: "flex", flexDirection: "column", p: 2.5, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", transform: "translateY(-3px)", boxShadow: T.shadowHover } }}>
              <Box sx={{ fontSize: "1rem", fontWeight: 800, color: T.ink, mb: 0.75 }}>{x.title}</Box>
              <Box component="p" sx={{ m: 0, flex: 1, fontSize: "0.88rem", lineHeight: 1.6, color: T.body }}>{x.body}</Box>
              <Box sx={{ mt: 1.5, display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: "0.85rem", fontWeight: 700, color: T.greenDark }}>View models <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} /></Box>
            </Box>
          ))}
        </Box>
        <Box component="h3" sx={{ mt: 5, mb: 1.5, fontSize: "1.2rem", fontWeight: 800, color: T.ink }}>Range at a glance</Box>
        <Box sx={{ borderRadius: "18px", border: `1px solid ${T.border}`, overflow: "hidden", bgcolor: "#fff" }}>
          <Box component="table" sx={{ width: "100%", borderCollapse: "collapse", "& th, & td": { textAlign: "left", px: 2.25, py: 1.4, borderTop: `1px solid ${T.border}`, fontSize: "0.92rem" }, "& tr:first-of-type th, & tr:first-of-type td": { borderTop: 0 }, "& th": { width: { xs: "40%", sm: 240 }, fontWeight: 600, color: T.body }, "& td": { fontWeight: 700, color: T.ink } }}>
            <tbody>{specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function FittingsSection({ types, total, panam, hiflux }: { types: SectionType[]; total: number; panam: number; hiflux: number }) {
  const config: SectionConfig = {
    kicker: "Hydrogen & High Pressure · Fittings",
    h1: ["High pressure", "cone & thread fittings"],
    lead: `${total} Panam and Hiflux fittings in SS 316 / STS 316, rated 690 to 10,342 bar (10,000 to 150,000 psi): connectors, adapters, reducers, nipples, elbows, tees, crosses, unions, caps, plugs and accessories. Every part has its own page.`,
    sites: [{ name: "Panam Valves", url: "https://www.panamvalve.com/" }, { name: "Hiflux UK", url: "https://www.hiflux.uk.com/" }],
    types,
    stats: [
      { value: String(total), unit: "parts", label: "Each with its own page" },
      { value: "10,342", unit: "bar", label: "Highest rating, Hiflux (150,000 psi)" },
      { value: "4,137", unit: "bar", label: "Highest rating, Panam (60,000 psi)" },
      { value: "2", unit: "brands", label: `Panam (${panam}) and Hiflux (${hiflux})` },
    ],
    intro: {
      kicker: "Overview",
      h2: "Metal-to-metal fittings for high pressure tube",
      paras: [
        "Cone & thread fittings join high pressure tube that has been coned and threaded at the end. A gland screws into the fitting body and a collar on the tube thread holds the cone against its seat, so the seal is metal to metal with no soft gasket.",
        `Panam supplies ${panam} SS 316 fittings from 690 to 4,137 bar (10,000 to 60,000 psi), with medium pressure (MP) and high pressure (HP) cone connections and NPT ends on connectors and adapters. Hiflux supplies ${hiflux} STS 316 cold-formed fittings and accessories up to 10,342 bar (150,000 psi), including glands, collars, sleeves and collets.`,
        "Sizes run from 1/8\" to 1\". Use the same pressure class through the whole line, and send us the tube size and working pressure if you want us to check a list of parts.",
      ],
      img: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-fittings/hp-adaptor.jpg",
      imgAlt: "Panam high pressure cone & thread adapter",
    },
    which: {
      title: "Which fitting for which job",
      lead: "Start from what the fitting has to do, then filter the model list by size, connection and pressure.",
      rows: [
        { job: "Connect cone & thread tube to an NPT port", pick: "Male or female connector", href: `${P}?type=Male%20Connector` },
        { job: "Change pressure class, size or end type", pick: "Adapter, male adapter or female adapter", href: `${P}?type=Adapter` },
        { job: "Step down to a smaller tube size", pick: "Reducer or reducing union", href: `${P}?type=Reducer` },
        { job: "Join two tubes in line, or through a panel", pick: "Union or bulkhead union", href: `${P}?type=Union` },
        { job: "Turn or branch the line", pick: "Elbow, tee or cross (Panam and Hiflux)", href: `${P}?type=Tee` },
        { job: "Close a port or line end", pick: "Cap or plug", href: `${P}?type=Plug` },
        { job: "Make up a coned and threaded tube end", pick: "Gland and collar (anti-vibration versions available)", href: "/high-pressure/seals-glands" },
        { job: "Threaded pipe (NPT, BSPP) up to 1,034 bar", pick: "High pressure pipe fittings", href: "/high-pressure/pipe-fittings" },
      ],
    },
    typesTitle: { kicker: "Fitting types", h2: "Every cone & thread fitting", lead: "Pick a type to filter by brand, size, connection and pressure, then open any part for its full specification." },
    extra: <Extras specs={[
      ["Parts", `${total}: Panam ${panam}, Hiflux ${hiflux}`],
      ["Pressure range", "690 to 10,342 bar (10,000 to 150,000 psi)"],
      ["Material", "SS 316 (Panam), STS 316 (Hiflux)"],
      ["Connections", "MP and HP cone & thread, NPT"],
      ["Sizes", "1/8\" to 1\""],
    ]} />,
    faq: {
      title: "Cone & thread fitting questions",
      items: [
        { icon: CableOutlinedIcon, q: "How does a cone & thread connection seal?", a: "The tube end is coned and threaded. A gland screws into the fitting and pushes a collar, threaded onto the tube, so the cone seats in the fitting body. The seal is metal to metal, with no soft gasket." },
        { icon: SpeedOutlinedIcon, q: "What is the difference between MP and HP?", a: "In the Panam range, medium pressure (MP) cone & thread is rated to 1,379 bar (20,000 psi) and high pressure (HP) to 4,137 bar (60,000 psi). Hiflux fittings go up to 10,342 bar (150,000 psi). The rating of every part is on its page." },
        { icon: CompareArrowsOutlinedIcon, q: "Panam or Hiflux?", a: "Panam covers SS 316 fittings up to 4,137 bar (60,000 psi), with NPT ends on connectors and adapters. Hiflux covers STS 316 cold-formed fittings up to 10,342 bar (150,000 psi), plus glands, collars, sleeves and collets. Both are in one model list with a brand filter." },
        { icon: VerifiedOutlinedIcon, q: "Can I get certificates?", a: "Yes. Ask for material or test certificates when you request a quote." },
      ],
    },
    guides: [
      { label: "Leak-tight threads for hydrogen fittings", href: "/news/instrumentation-fittings-hydrogen-leak-tight-threads" },
      { label: "All fittings in one list", href: P },
    ],
    cta: { title: "Need a full line quoted?", text: "Send the tube size, working pressure and the list of parts and we’ll match Panam or Hiflux fittings and quote them." },
  };
  return <SectionPage config={config} />;
}
