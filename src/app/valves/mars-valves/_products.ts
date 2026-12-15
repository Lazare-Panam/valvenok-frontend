// MARS ball valve series as product records for the new list and product pages
// (15 Dec 2026). Figures from ./components/data.ts, pressure shown bar first.
import type { VProduct } from "../industrial-valves/_pv/types";
import { barFirst } from "../industrial-valves/_pv/types";
import { MARS_BALL_VALVES_DATA, getEndConnections } from "./components/data";

export const MARS_BASE = "/valves/mars-valves";
export const MARS_LOGO = "https://pblol2.blob.core.windows.net/valvenok-images/brands/mars.png";
export const MARS_SITE = "https://www.marsvalvenok.com/";

export const MARS_PRODUCTS: VProduct[] = MARS_BALL_VALVES_DATA.map((s) => {
  const pressure = barFirst(s.pressureRating);
  const specs: [string, string][] = [
    ["Series", s.seriesCode],
    ["Design", s.design],
    ["Port", s.portType],
    ["Size range", s.sizeRange],
    ["Pressure rating", pressure],
    ["Body", s.body],
    ["Seats", s.seats],
    ["End connections", s.ends],
    ["Fire safe", s.fireSafe === "API 607 Fire Safe" ? "API 607" : "Not fire-safe certified"],
  ];
  if (s.standards.length) specs.push(["Standards & mounting", s.standards.join(", ")]);
  if (s.options.length) specs.push(["Options", s.options.join(", ")]);
  return {
    id: s.slug,
    href: `${MARS_BASE}/${s.slug}`,
    name: s.name.replace(" — ", ": "),
    code: s.shortName,
    brand: "Mars Valves",
    brandLogo: MARS_LOGO,
    image: s.imageUrl,
    category: "Ball Valves",
    categoryId: "ball-valves",
    summary: barFirst(s.description),
    badge: s.fireSafe === "API 607 Fire Safe" ? "API 607" : s.portType,
    specs,
    facets: { Design: s.category, Port: s.portType, Ends: getEndConnections(s)[0] ?? "Other", "Fire safe": s.fireSafe === "API 607 Fire Safe" ? "API 607" : "Standard" },
  };
});
