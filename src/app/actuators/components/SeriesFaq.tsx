// FAQ block for series pages: now the site-wide FaqSection (same width as every section, icon per
// question, FAQPage schema). Kept as a wrapper so existing imports don't change.
import type { SvgIconComponent } from "@mui/icons-material";
import { FaqSection } from "@/src/components/ui";

export default function SeriesFaq({ title, items }: { title: string; items: { q: string; a: string; icon: SvgIconComponent }[] }) {
  return <FaqSection title={title} items={items} />;
}
