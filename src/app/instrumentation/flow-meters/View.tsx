"use client";

// Flow meters: category page in the shared CategoryPage layout. Facts from ../water-meter/meters.
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import ThermostatOutlinedIcon from "@mui/icons-material/ThermostatOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import CategoryPage, { type Category } from "@/src/app/_category/CategoryPage";
import { MeterDrawing } from "@/src/app/_category/drawings";
import { METERS, WATER } from "../water-meter/meters";

const img = (slug: string) => METERS.find((m) => m.slug === slug)?.image ?? "";
const of = (type: string) => METERS.filter((m) => m.facets.type === type).length;
const CATS: Category[] = [
  { key: "multijet", title: "Multijet Meters", does: "Reads well at low flows, for small supply lines", text: "Brass bodies and threaded ends for supply lines from 15 to 50 mm, in cold (below 50 °C) and hot (below 90 °C) versions.", products: ["Cold water", "Hot water", "Threaded ends"], sub: [`${of("Multijet")} models`, "15 – 50 mm"], tag: "15 – 50 mm", img: img("upc-mjtc-112"), href: `${WATER.list}?type=Multijet` },
  { key: "woltman", title: "Woltman Meters", does: "Keeps the pressure loss low at high flows, for large lines", text: "Magnetic drive, dry dial and a register that turns through 360°, for lines from 40 to 400 mm, in cold, hot and superhot versions.", products: ["Cold water", "Hot water", "Superhot water"], sub: [`${of("Woltman")} models`, "40 – 400 mm"], tag: "40 – 400 mm", img: img("upc-wmc-110"), href: `${WATER.list}?type=Woltman` },
];

export default function View() {
  return (
    <CategoryPage config={{
      kicker: "Instrumentation", h1: ["Flow", "meters"],
      lead: "Meters that measure how much water passes through a line. Multijet meters suit small supply lines and Woltman meters large ones, for cold, hot and superhot water.",
      second: { label: "Water meters overview", href: WATER.overview },
      brands: [], cats: CATS,
      stats: [
        { value: String(METERS.length), unit: "models", label: "UPC Instruments water meters, each with its own page" },
        { value: "15–400", unit: "mm", label: "Line sizes across the two types" },
        { value: "130", unit: "°C", label: "Highest water temperature, Woltman superhot" },
        { value: "ISO 4064", label: "Class B, rated below 16 bar (232 psi)" },
      ],
      finder: {
        kicker: "Meter finder", title: "Not sure which meter?", lead: "Start from the line size and the water temperature.", ask: "What are you measuring?", need: "You’ll need",
        jobs: [
          { label: "Cold supply, 15 to 50 mm", parts: "The UPC-MJTC-112 multijet cold meter.", picks: ["multijet"] },
          { label: "Hot supply, 15 to 50 mm", parts: "The UPC-MJTH-112 multijet hot meter, below 90 °C.", picks: ["multijet"] },
          { label: "Large cold line, 40 to 400 mm", parts: "The UPC-WMC-110 Woltman cold meter, up to 50 °C.", picks: ["woltman"] },
          { label: "Heating system, 40 to 400 mm", parts: "The UPC-WMH-110 Woltman hot meter, up to 90 °C.", picks: ["woltman"] },
          { label: "Water up to 130 °C", parts: "The UPC-WMSH-110 Woltman superhot meter, 40 to 200 mm.", picks: ["woltman"] },
        ],
      },
      types: { title: "Every flow meter we supply", lead: "Two types of water meter. Each one opens its models in the product table." },
      how: {
        title: "How a multijet meter works",
        steps: [["The water", "is split into several jets around the chamber."], ["The jets", "turn an impeller evenly, even at low flow."], ["The register", "counts the turns. A Woltman meter uses a turbine in line with the flow instead."]],
        drawing: <MeterDrawing />,
      },
      quality: {
        kicker: "Choosing", title: "Size, temperature, then flow", lead: "The meter usually matches the pipe size, but choose it for the normal and maximum flow rather than the pipe alone.",
        list: {
          title: "Send these with your enquiry",
          items: [
            { icon: StraightenOutlinedIcon, title: "Line size", text: "15 to 400 mm" },
            { icon: ThermostatOutlinedIcon, title: "Highest water temperature", text: "it decides cold, hot or superhot" },
            { icon: SpeedOutlinedIcon, title: "Flow range and pressure", text: "the normal and maximum flow you need to read" },
            { icon: DescriptionOutlinedIcon, title: "Documents", text: "ask for the test or calibration documents you need" },
          ],
        },
        panel: {
          title: "Water temperature",
          figures: [{ value: "50", unit: "°C", label: "Cold water meters" }, { value: "90", unit: "°C", label: "Hot water meters" }, { value: "130", unit: "°C", label: "Woltman superhot, 40 to 200 mm" }],
          chipsTitle: "All five models", chips: METERS.map((m) => ({ label: m.code, href: `${WATER.productBase}/${m.slug}` })),
        },
      },
      uses: { title: "Related pages", links: [["Water meters", WATER.overview], ["Water industry", "/applications/water"], ["Quality and certificates", "/quality"], ["Instrumentation range", "/instrumentation"]] },
      faq: { title: "Flow meter questions", items: [
        { icon: CompareArrowsOutlinedIcon, q: "Which type has the lower pressure loss?", a: "The Woltman meter. Its turbine sits in line with the flow, which keeps the pressure loss low at high flow rates in lines from 40 to 400 mm." },
        { icon: ThermostatOutlinedIcon, q: "Can I use a cold water meter on a hot line?", a: "No. Choose by the highest water temperature: cold meters up to 50 °C, hot meters up to 90 °C and the Woltman superhot meter up to 130 °C." },
        { icon: StraightenOutlinedIcon, q: "Both types cover 40 to 50 mm. Which should I pick?", a: "Go by flow. A multijet reads better at low flows, and a Woltman suits high flows. Send us the flow range and we will confirm the meter." },
        { icon: VerifiedOutlinedIcon, q: "Which standard are the meters built to?", a: "All five are listed to ISO 4064 Class B and rated below 1.6 MPa, 16 bar (232 psi)." },
      ] },
      cta: { title: "Need a meter for your line?", text: "Send the line size, water temperature, pressure and the flow range, and we’ll recommend a meter and quote it with the lead time." },
    }} />
  );
}
