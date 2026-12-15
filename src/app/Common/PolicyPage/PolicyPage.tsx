"use client";

// One clean text-page template for the policy pages (delivery, terms, privacy,
// cookies, returns). Light hero, a sticky table of contents (a collapsible list on
// phones), numbered sections, and related policies at the foot. Section text is
// kept exactly as written; plain-text content is laid out like this:
//   - blank line            → new paragraph
//   - block after a line ending in ":" → bullet list (one item per line)
//   - other multi-line block → lines kept as written
//   - address: true         → contact block in a card

import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import EventOutlinedIcon from "@mui/icons-material/EventOutlined";
import ListAltRoundedIcon from "@mui/icons-material/ListAltRounded";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { Kicker } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { wrap, pillBtn } from "@/src/app/Common/pageKit";

export type PolicySection = {
  title: string;
  /** Plain text, laid out by the rules above */
  content?: string;
  /** Extra content (tables, cards) shown after the text */
  children?: React.ReactNode;
  address?: boolean;
  icon?: SvgIconComponent;
};

export type PolicyPageProps = {
  kicker: string;
  title: string;
  intro?: string;
  effective?: string;
  notice?: { title: string; text: string };
  /** Shown above the numbered sections, outside the table of contents */
  lead?: React.ReactNode;
  sections: PolicySection[];
  footnote?: string;
  current: string;
  cta?: { title: string; text: string; href: string; label: string };
};

const RELATED = [
  { label: "Delivery Information", href: "/delivery" },
  { label: "Returns Policy", href: "/returns-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookie Policy", href: "/cookies" },
];

export const slug = (s: string) => s.toLowerCase().replace(/^\d+\.\s*/, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const para = { m: 0, mb: 1.75, fontSize: "1rem", lineHeight: 1.8, color: T.body } as const;

function Content({ text, address }: { text: string; address?: boolean }) {
  const blocks = text.split("\n\n");
  if (address) {
    const [first, ...rest] = blocks;
    return (
      <>
        {rest.length > 0 && <Box component="p" sx={para}>{first}</Box>}
        <Box component="address" sx={{ fontStyle: "normal", p: 2.5, borderRadius: "16px", bgcolor: T.surface, border: `1px solid ${T.border}`, whiteSpace: "pre-line", lineHeight: 1.8, color: T.ink, fontWeight: 600 }}>
          {(rest.length ? rest : [first]).join("\n\n")}
        </Box>
      </>
    );
  }
  return (
    <>
      {blocks.map((b, i) => {
        const lines = b.split("\n");
        const afterColon = i > 0 && blocks[i - 1].trim().endsWith(":");
        if (afterColon) {
          return (
            <Box component="ul" key={i} sx={{ m: 0, mb: 2, pl: 0, listStyle: "none", display: "grid", gap: 0.9 }}>
              {lines.map((l) => (
                <Box component="li" key={l} sx={{ position: "relative", pl: 2.75, fontSize: "1rem", lineHeight: 1.7, color: T.body, "&::before": { content: '""', position: "absolute", left: 4, top: "0.62em", width: 8, height: 8, borderRadius: "50%", bgcolor: T.green } }}>
                  {l}
                </Box>
              ))}
            </Box>
          );
        }
        return (
          <Box component="p" key={i} sx={{ ...para, whiteSpace: lines.length > 1 ? "pre-line" : undefined }}>{b}</Box>
        );
      })}
    </>
  );
}

function Toc({ items, active, onPick }: { items: { id: string; title: string }[]; active: string; onPick?: () => void }) {
  return (
    <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 0.25 }}>
      {items.map((it, i) => {
        const on = it.id === active;
        return (
          <Box component="li" key={it.id}>
            <Box component="a" href={`#${it.id}`} onClick={onPick} aria-current={on ? "true" : undefined}
              sx={{ display: "flex", gap: 1.25, alignItems: "baseline", px: 1.5, py: 0.9, borderRadius: "10px", textDecoration: "none", fontSize: "0.9rem", lineHeight: 1.4, fontWeight: on ? 700 : 500, color: on ? T.greenDark : T.body, bgcolor: on ? T.greenSoft : "transparent", borderLeft: `3px solid ${on ? T.green : "transparent"}`, transition: "all .15s", "&:hover": { color: T.greenDark, bgcolor: T.greenSoft } }}>
              <Box component="span" sx={{ flexShrink: 0, minWidth: 18, fontSize: "0.78rem", fontWeight: 800, color: on ? T.greenDark : T.muted }}>{i + 1}</Box>
              {it.title.replace(/^\d+\.\s*/, "")}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}

export default function PolicyPage(p: PolicyPageProps) {
  const items = p.sections.map((s) => ({ id: slug(s.title), title: s.title }));
  const [active, setActive] = React.useState(items[0]?.id ?? "");

  // Scroll-spy: highlight the section nearest the top of the screen
  React.useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-140px 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Box sx={{ ...textReset, bgcolor: "#fff" }}>
      {/* ── HERO ── */}
      <Box component="section" sx={{ position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #F3FAF1 0%, #FFFFFF 100%)", pt: { xs: 5, md: 7 }, pb: { xs: 4, md: 6 }, borderBottom: `1px solid ${T.border}` }}>
        <Box aria-hidden sx={{ position: "absolute", right: "-8%", top: "-40%", width: 620, height: 620, borderRadius: "50%", background: "radial-gradient(circle, rgba(97,214,73,0.13), transparent 65%)" }} />
        <Box sx={{ ...wrap, position: "relative" }}>
          <Kicker>{p.kicker}</Kicker>
          <Box component="h1" sx={{ m: 0, fontSize: { xs: "2.3rem", md: "3.4rem" }, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.04, color: T.ink }}>{p.title}</Box>
          {p.intro && <Box component="p" sx={{ m: 0, mt: 2, maxWidth: 720, fontSize: { xs: "1rem", md: "1.1rem" }, lineHeight: 1.7, color: T.body }}>{p.intro}</Box>}
          <Box sx={{ mt: 2.5, display: "flex", flexWrap: "wrap", gap: 1 }}>
            {p.effective && (
              <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 1.5, py: 0.6, borderRadius: 999, bgcolor: "#fff", border: `1px solid ${T.border}`, fontSize: "0.84rem", fontWeight: 700, color: T.ink, "& svg": { fontSize: 17, color: T.greenDark } }}>
                <EventOutlinedIcon /> Effective Date: {p.effective}
              </Box>
            )}
            <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 1.5, py: 0.6, borderRadius: 999, bgcolor: "#fff", border: `1px solid ${T.border}`, fontSize: "0.84rem", fontWeight: 700, color: T.ink, "& svg": { fontSize: 17, color: T.greenDark } }}>
              <ListAltRoundedIcon /> {items.length} Sections
            </Box>
          </Box>
        </Box>
      </Box>

      {/* ── BODY ── */}
      {/* Header width (site theme, 15 Dec 2026); the text column keeps a readable line length */}
      <Box sx={{ ...wrap, py: { xs: 4, md: 7 }, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "280px minmax(0,1fr)", lg: "300px minmax(0,900px)" }, gap: { xs: 3, md: 6 }, alignItems: "start" }}>
        {/* Table of contents: sticky on desktop, collapsible on phones */}
        <Box component="nav" aria-label="On this page" sx={{ position: { md: "sticky" }, top: { md: 140 } }}>
          <Box sx={{ display: { xs: "none", md: "block" } }}>
            <Box sx={{ mb: 1.25, px: 1.5, fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase !important", color: T.muted }}>On This Page</Box>
            <Toc items={items} active={active} />
          </Box>
          <Box component="details" sx={{ display: { xs: "block", md: "none" }, borderRadius: "16px", border: `1px solid ${T.border}`, bgcolor: T.surface, "& summary": { listStyle: "none", cursor: "pointer", px: 2, py: 1.5, fontWeight: 700, color: T.ink, display: "flex", alignItems: "center", gap: 1, "& svg": { color: T.greenDark } }, "& summary::-webkit-details-marker": { display: "none" } }}>
            <Box component="summary"><ListAltRoundedIcon /> On This Page</Box>
            <Box sx={{ px: 1, pb: 1.5 }}><Toc items={items} active={active} /></Box>
          </Box>
        </Box>

        <Box component="article" sx={{ minWidth: 0 }}>
          {p.notice && (
            <Box sx={{ mb: 5, p: { xs: 2.25, md: 2.75 }, borderRadius: "18px", bgcolor: T.greenSoft, border: "1px solid #D6EDCE", borderLeft: `4px solid ${T.green}` }}>
              <Box sx={{ fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase !important", color: T.greenDark, mb: 0.5 }}>{p.notice.title}</Box>
              <Box component="p" sx={{ m: 0, color: T.body, lineHeight: 1.7 }}>{p.notice.text}</Box>
            </Box>
          )}
          {p.lead}
          {p.sections.map((s, i) => (
            <Box component="section" key={s.title} id={items[i].id} aria-labelledby={`h-${items[i].id}`} sx={{ scrollMarginTop: 150, pb: { xs: 4, md: 5 }, mb: { xs: 4, md: 5 }, borderBottom: i < p.sections.length - 1 ? `1px solid ${T.border}` : "none" }}>
              <Box component="h2" id={`h-${items[i].id}`} sx={{ m: 0, mb: 2, display: "flex", alignItems: "center", gap: 1.5, fontSize: { xs: "1.35rem", md: "1.6rem" }, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.25, color: T.ink }}>
                <Box component="span" sx={{ flexShrink: 0, width: 36, height: 36, borderRadius: "11px", bgcolor: T.greenSoft, color: T.greenDark, display: "grid", placeItems: "center", fontSize: "0.95rem", fontWeight: 800 }}>
                  {s.icon ? <s.icon sx={{ fontSize: 20 }} /> : i + 1}
                </Box>
                {s.title.replace(/^\d+\.\s*/, "")}
              </Box>
              {s.content && <Content text={s.content} address={s.address} />}
              {s.children}
            </Box>
          ))}

          {p.footnote && (
            <Box component="p" sx={{ m: 0, mt: 2, fontSize: "0.84rem", color: T.muted, textAlign: "center" }}>{p.footnote}</Box>
          )}
        </Box>
      </Box>

      {/* ── RELATED + CTA ── */}
      <Box component="section" aria-labelledby="h2-related" sx={{ py: { xs: 6, md: 8 }, bgcolor: T.surface, borderTop: `1px solid ${T.border}` }}>
        <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1fr 1fr" }, gap: { xs: 3, md: 5 }, alignItems: "center" }}>
          <Box>
            <Box component="h2" id="h2-related" sx={{ m: 0, mb: 2, fontSize: "1.3rem", fontWeight: 800, color: T.ink }}>Other Policies</Box>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {RELATED.filter((r) => r.href !== p.current).map((r) => (
                <Box key={r.href} component={Link} href={r.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.75, py: 0.9, borderRadius: 999, bgcolor: "#fff", border: `1px solid ${T.border}`, color: T.ink, fontWeight: 700, fontSize: "0.9rem", textDecoration: "none", "&:hover": { borderColor: T.greenDark, color: T.greenDark } }}>
                  {r.label} <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
                </Box>
              ))}
            </Box>
          </Box>
          <Box sx={{ p: { xs: 2.5, md: 3 }, borderRadius: "22px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75, fontSize: "1.15rem", fontWeight: 800, color: T.ink, "& svg": { color: T.greenDark } }}>
              <MailOutlineRoundedIcon /> {p.cta?.title ?? "Questions About This Policy?"}
            </Box>
            <Box component="p" sx={{ m: 0, mb: 2, color: T.body, lineHeight: 1.7 }}>{p.cta?.text ?? "Email sales@valvenok.com or use our contact form and we will help."}</Box>
            <Box component={p.cta?.href.startsWith("mailto:") ? "a" : Link} href={p.cta?.href ?? "/contact"} sx={pillBtn(true)}>
              {p.cta?.label ?? "Contact us"} <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
