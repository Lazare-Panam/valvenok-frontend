// Brands for the butterfly valve series, model lists and product pages (copies of the
// shared actuator templates in actuators/pneumatic/_series; those default to Susin).
import { BRANDS as ACTUATOR_BRANDS, type BrandInfo } from "@/src/app/actuators/pneumatic/_series/brands";
export type { BrandInfo };

export const BRANDS: Record<string, BrandInfo> = {
  ...ACTUATOR_BRANDS,
  "Value Valves": { name: "Value Valves", logo: "https://pblol2.blob.core.windows.net/valvenok-images/products/valves/butterfly-valves/logo.svg", href: "/brands/value-valves", about: "About Value Valves" },
  "Mars Valves": { name: "Mars Valves", logo: "https://pblol2.blob.core.windows.net/valvenok-images/brands/mars.png", href: "/brands/mars-valves", about: "About Mars Valves" },
  "Pietro Fiorentini": { name: "Pietro Fiorentini", logo: "https://pblol2.blob.core.windows.net/valvenok-images/products/industrial-valves/logo.svg", href: "/brands/pietro-fiorentini", about: "About Pietro Fiorentini" },
};

export const brandOf = (name?: string) => BRANDS[name ?? "Value Valves"] ?? BRANDS["Value Valves"];
