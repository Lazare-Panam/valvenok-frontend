"use client";
// Links from a model table row to the product page. Real <a href> links, so crawlers follow them;
// a click does not also toggle the expanding row.
import Link from "next/link";
import { Box } from "@mui/material";
import { UI } from "@/src/theme/brand";

const stop = (e: React.MouseEvent) => e.stopPropagation();

export function PartLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Box component={Link} href={href} onClick={stop} sx={{ color: "inherit", textDecoration: "none", "&:hover": { color: UI.action, textDecoration: "underline" } }}>{children}</Box>;
}

export function ViewDetails({ href, label }: { href: string; label: string }) {
  return (
    <Box component={Link} href={href} onClick={stop} aria-label={`View details: ${label}`}
      sx={{ display: "inline-block", mr: 1, my: 0.25, px: 1.5, py: 0.6, borderRadius: 999, border: `1px solid ${UI.border}`, bgcolor: UI.white, color: UI.ink, fontSize: "0.75rem", fontWeight: 700, lineHeight: 1.5, whiteSpace: "nowrap", textDecoration: "none", "&:hover": { borderColor: UI.action, color: UI.action } }}>
      View Details
    </Box>
  );
}
