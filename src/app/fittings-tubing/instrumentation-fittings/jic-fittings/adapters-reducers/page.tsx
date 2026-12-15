import { ListRoute } from "@/src/app/fittings-tubing/_kit/routes";

// Filtered view of the one JIC fittings model list: only the "adapters-reducers" sub-type. Server-rendered from the API (refreshed hourly); each part number opens its own product page.
export const revalidate = 3600;

export default function Page() {
  return <ListRoute fam="jic" group="adapters-reducers" />;
}
