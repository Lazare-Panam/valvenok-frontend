import { ListRoute } from "@/src/app/fittings-tubing/_kit/routes";

// Every weld fittings model in one list. Server-rendered from the API (refreshed hourly); each part number opens its own product page.
export const revalidate = 3600;

export default function Page() {
  return <ListRoute fam="weld" />;
}
