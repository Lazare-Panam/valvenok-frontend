// The Instrumentation hub's families: shared by the hub (client) and the page's
// CollectionPage / ItemList JSON-LD (server). Figures as on each family page.
import type { HubCat } from "@/src/app/Common/CategoryHub/CategoryHub";
const MINT = "#EAF8E4"; // L.mint (LightMotion is a client module, this file is also read on the server)

const B = "https://pblol2.blob.core.windows.net";

export const INSTRUMENTATION_CATS: HubCat[] = [
  {
    key: "hp",
    title: "High pressure & hydrogen",
    text: "Cone and thread fittings, needle, ball and check valves, DBB valves, manifolds and seals for hydrogen, oil & gas and test systems. Ratings vary by product, up to 4,137 bar (60,000 psi) on selected needle valves.",
    tag: "Up to 4,137 bar (60,000 psi)",
    sub: "Cone & thread",
    img: `${B}/valvenok-images/compressed-images/hp-nv.webp`,
    href: "/hydrogen-cryogenic",
    tint: MINT,
  },
  {
    key: "fittings",
    title: "Instrumentation fittings",
    text: "SS316 tube fittings, pipe fittings, JIC flare fittings and weld fittings for leak-tight tube and pipe connections in process control and measurement systems.",
    tag: "Tube · pipe · flare · weld",
    sub: "SS316",
    img: `${B}/panam-images/products/tube-fittings/dielectric-fittings.jpg`,
    href: "/fittings-tubing",
    tint: "#EAF4FF",
  },
  {
    key: "valves",
    title: "Instrumentation valves",
    text: "SS316 ball, needle, check and relief valves for isolation, flow metering, backflow protection and overpressure relief on impulse, gauge and sampling lines. NPT, BSPT and BSPP ends.",
    tag: "NPT · BSPT · BSPP",
    sub: "4 types",
    img: `${B}/panam-images/products/ball-valves/PBV-2-S-04-FF-1.png`,
    href: "/valves/instrumentation-valves",
    tint: "#FFF7DD",
  },
  {
    key: "dbb",
    title: "DBB & manifolds",
    text: "Double block and bleed valves in flange-to-flange, flange-to-pipe and pipe-to-pipe forms, and 2-, 3- and 5-valve manifolds for instrument isolation, calibration and measurement.",
    tag: "2-, 3- & 5-valve manifolds",
    sub: "6 types",
    img: `${B}/valvenok-images/compressed-images/dbb-fxf.webp`,
    href: "/dbb-manifolds",
    tint: "#F3EEFF",
  },
  {
    key: "qc",
    title: "Quick couplings & tubing",
    text: "Quick release couplings for pneumatic and hydraulic connections, plus stainless steel instrumentation tubing for process lines.",
    tag: "Couplings · SS tubing",
    sub: "Couplings & hoses",
    img: `${B}/valvenok-images/compressed-images/tubing-2.webp`,
    href: "/quick-coupling-and-hoses",
    tint: "#E6F6FA",
  },
  {
    key: "gpr",
    title: "Gas pressure regulators",
    text: "Pietro Fiorentini direct-operated regulators for gas transmission and distribution: Dival 160 AP, Staflux 185, Staflux 187 and ATF 15. Fail open; hydrogen ready for NG-H2 blending on selected models.",
    tag: "Up to 250 bar (3,626 psi)",
    sub: "4 models",
    img: `${B}/valvenok-images/products/gas-regulator/staflux-187.jpg`,
    href: "/instrumentation/gas-pressure-regulator",
    tint: MINT,
  },
  {
    key: "water",
    title: "Water meters",
    text: "UPC Instruments multijet meters for 15 to 50 mm lines and Woltman meters for 40 to 400 mm lines, for cold, hot and superhot water up to 130 °C, to ISO 4064 Class B.",
    tag: "15 – 400 mm",
    sub: "5 models",
    img: `${B}/valvenok-images/products/water-meter/w-cold.webp`,
    href: "/instrumentation/water-meter",
    tint: "#EAF4FF",
  },
  {
    key: "filters",
    title: "Filters & sight glass",
    text: "BAG-FL flanged sight glasses in PN16 and PN40, DN15 to DN150, plus hydraulic filters, suction strainers and clogging indicators, with catalogue prices.",
    tag: "PN16 · PN40 · DN15 – DN150",
    sub: "2 ranges",
    img: `${B}/valvenok-images/products/sight-glass/sight-glass-no-bg.png`,
    href: "/filters-sight-glass",
    tint: "#FFF7DD",
  },
];
