// "All N part numbers": every model in a list as a plain link, collapsed by
// default. The table above shows one page at a time; this puts a link to
// every product page in the first HTML, so crawlers reach page 2 onwards.
// No hooks, so it works inside client and server components alike.
import Link from "next/link";
import { Box } from "@mui/material";
import { T } from "@/src/app/Landing/modern/tokens";

export type PartLink = { href: string; label: string };

export default function PartNumberIndex({ links, noun = "part numbers" }: { links: PartLink[]; noun?: string }) {
  if (links.length === 0) return null;
  return (
    <Box component="details" sx={{ mt: 3, mb: 2, borderRadius: "16px", bgcolor: "#fff", border: `1px solid ${T.border}`, "&[open] summary svg": { transform: "rotate(90deg)" } }}>
      <Box component="summary" sx={{ cursor: "pointer", listStyle: "none", "&::-webkit-details-marker": { display: "none" }, display: "flex", alignItems: "center", gap: 1, px: 2.25, py: 1.6, fontSize: "0.92rem", fontWeight: 800, color: T.ink }}>
        <Box component="svg" viewBox="0 0 24 24" sx={{ width: 18, height: 18, fill: T.greenDark, transition: "transform .2s" }}><path d="M9 6l6 6-6 6z" /></Box>
        All {links.length} {noun}
        <Box component="span" sx={{ display: { xs: "none", sm: "inline" }, fontWeight: 600, color: T.muted, fontSize: "0.82rem" }}>· Open one for its full specification and a quote</Box>
      </Box>
      <Box component="ul" sx={{ listStyle: "none", m: 0, px: 2.25, pb: 2, pt: 0.5, display: "flex", flexWrap: "wrap", gap: 0.75 }}>
        {links.map((l) => (
          <li key={l.href}>
            <Box component={Link} href={l.href} prefetch={false}
              sx={{ display: "inline-block", px: 1.1, py: 0.45, borderRadius: 999, border: `1px solid ${T.border}`, fontSize: "0.78rem", fontWeight: 600, color: T.ink, textDecoration: "none", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", "&:hover": { borderColor: T.greenDark, color: T.greenDark } }}>
              {l.label}
            </Box>
          </li>
        ))}
      </Box>
    </Box>
  );
}
