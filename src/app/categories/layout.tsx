import type { Metadata } from "next";
import { pageMetadata } from "@/src/app/Common/seo";

export const metadata: Metadata = pageMetadata({
  title: "Product Categories — Valves, Actuators & Fittings | Valvenok",
  description:
    "Browse Valvenok's five core product categories: instrumentation fittings, pneumatics, filters, actuators and valves for flow-control systems.",
  path: "/categories",
});

export default function CategoriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
