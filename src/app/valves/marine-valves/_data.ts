// Marine valves (new design, 15 Dec 2026). The one live marine product from the old
// page, as printed there; the other Atam entries were commented out and stay out.
import type { VProduct } from "../industrial-valves/_pv/types";

export const MARINE_BASE = "/valves/marine-valves";
export const VF265A = {
  href: "/valves/industrial-valves/butterfly-valves/ship-building-butterfly-valve",
  img: "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/vf-265-ship-building.jpg",
  logo: "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/logo.svg",
};

export const MARINE_PRODUCTS: VProduct[] = [
  {
    id: "cast-steel-gate-valve-osy",
    href: `${MARINE_BASE}/products/cast-steel-gate-valve-osy`,
    name: "Cast Steel OS&Y Gate Valve (Rising Stem)",
    code: "OS&Y Gate",
    brand: "Atam Valves",
    image: "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/apollo-valves-88a10a01.webp",
    category: "Marine Valves",
    categoryId: "marine-valves",
    summary: "Cast steel OS&Y (outside screw and yoke) gate valve with a rising stem and ACME double threads, a leak-proof body-to-bonnet joint and stellited seat rings for wear and erosion resistance.",
    badge: "Grade 150 / 300 / 600",
    specs: [
      ["Design type", "OS&Y rising stem / fixed handwheel"],
      ["Material", "A 216 GR WCB / ASTM A351 CF8M"],
      ["Pressure grades", "Grade 150 / 300 / 600"],
      ["Seat rings", "Stellited"],
      ["IBR approval", "Confirmed on quotation"],
      ["Sizes", "On request"],
    ],
    benefits: [
      "Rising stem with precision ACME double threads",
      "Leak-proof body-to-bonnet joint",
      "Stellited seat rings resist wear and erosion",
    ],
  },
];
