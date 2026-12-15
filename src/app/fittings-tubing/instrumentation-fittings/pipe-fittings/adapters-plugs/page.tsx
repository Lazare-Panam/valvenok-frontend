import { ListRoute } from "@/src/app/fittings-tubing/_kit/routes";

// Filtered view of the one pipe fittings model list: only the "adapters-plugs" sub-type. Server-rendered from the API (refreshed hourly); each part number opens its own product page.
export const revalidate = 3600;

export default function Page() {
  return <ListRoute fam="pipe" group="adapters-plugs" />;
}
