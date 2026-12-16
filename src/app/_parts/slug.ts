/** Part number or model code -> URL slug: "TP820P(T)B" -> "tp820p-t-b". Used by the product routes, the tables and the sitemap. */
export const partSlug = (code: string) => code.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
