import { ListRoute } from "@/src/app/fittings-tubing/_kit/routes";

// Filtered view of the one weld fittings model list: only the "connectors" sub-type. Server-rendered from the API (refreshed hourly); each part number opens its own product page.
export const revalidate = 3600;

export default function Page() {
  return <ListRoute fam="weld" group="connectors" />;
}
