// Bellows sealed check valve models, each with its own page.
import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";
import ModelList from "@/src/app/valves/industrial-valves/_pv/ModelList";
import { SEALED_CHECK, SEALED_BASE } from "../../_data";

export const metadata: Metadata = pageMetadata({
  title: "Bellows Sealed Check Valve Models",
  description: "DIN bellows sealed lift check valves: a lift disc stops reverse flow and a welded metal bellows seals the stem. Open a model and request a quote.",
  path: "/valves/sealed-valves/check-valves/products",
  image: SEALED_CHECK[0].image,
});

export default function SealedCheckModelsPage() {
  return (
    <ModelList
      title="Bellows Sealed Check Valve Models"
      intro="DIN bellows sealed lift check valves. The bellows seal globe check valve is listed with the globe valves. Open a model for its details, then request a quote."
      back={{ href: `${SEALED_BASE}/check-valves`, label: "Sealed check valves overview" }}
      items={SEALED_CHECK}
      columns={["Standard", "Pattern", "Stem seal"]}
      facets={[]}
      links={[{ label: "Bellows seal globe check valve", href: `${SEALED_BASE}/globe-valves/products/din-check` }, { label: "Sealed globe valves", href: `${SEALED_BASE}/globe-valves/products` }]}
    />
  );
}
