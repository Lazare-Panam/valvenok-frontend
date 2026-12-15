"use client";

// One product page per valve model, in the same style as the needle valve and
// tri-clamp product pages: photo + key facts, quote / WhatsApp, full specs,
// help cards and related models. Used by the process, sealed, marine and MARS ranges.

import { useState } from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import RFQModal from "@/src/app/Common/RFQCard/RFQModal";
import { type ProductForRFQ } from "@/src/app/Common/RFQCard/RequestForQuoteCard";
import { KeepUnits } from "@/src/app/Common/KeepUnits";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import type { Guide, VProduct } from "./types";

const WA = (p: VProduct) =>
  `https://wa.me/447368137917?text=${encodeURIComponent(`Hello Valvenok, I have a question about the ${p.brand} ${p.name} (https://www.valvenok.com${p.href}).`)}`;

const btn = (primary: boolean) =>
  ({
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 1, px: 3, py: 1.4, borderRadius: 999, fontWeight: 700, fontSize: "0.95rem",
    textDecoration: "none", cursor: "pointer", fontFamily: "inherit", transition: "all .2s",
    ...(primary
      ? { border: 0, bgcolor: T.green, color: T.greenDeep, "&:hover": { bgcolor: "#55C93E" } }
      : { bgcolor: "#fff", color: T.ink, border: `1px solid ${T.border}`, "&:hover": { borderColor: T.greenDark, color: T.greenDark } }),
  }) as const;

const h2 = { m: 0, mb: 2, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: T.ink } as const;

export type ValveDetailProps = {
  p: VProduct;
  /** Other models of the same range (hidden ones are skipped) */
  range: VProduct[];
  back: { href: string; label: string };
  /** Up to three help cards under the specs; a WhatsApp card is added when fewer than three */
  guides?: Guide[];
  /** Line under the quote buttons */
  note?: string;
};

export default function ValveDetail({ p, range, back, guides = [], note }: ValveDetailProps) {
  const [open, setOpen] = useState(false);
  const facts = p.specs.slice(0, 6);
  const rfq: ProductForRFQ = {
    id: p.id, name: p.name, brand: p.brand, category: p.category, categoryId: p.categoryId, subCategory: p.code ?? p.category,
    thumbnail: p.image, description: p.summary, keySpecs: p.specs.slice(0, 8).map(([label, value]) => ({ label, value })),
    variantInfo: { count: 1, sizeRange: p.specs.find(([k]) => /size/i.test(k))?.[1] ?? "On request" },
  };
  const others = range.filter((x) => x.id !== p.id && !x.hidden);
  const idx = range.findIndex((x) => x.id === p.id);
  const related = [...others.slice(Math.max(0, idx - 2)), ...others].filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
  const cards: (Guide & { ext?: boolean })[] = [...guides.slice(0, 3)];
  if (cards.length < 3)
    cards.push({ k: "Need help?", t: "Talk to our team", d: "Send the media, size, pressure and temperature and we’ll confirm the right valve, or call +44 7368 137917.", cta: "Ask on WhatsApp", href: WA(p), ext: true });
  const bgs = ["linear-gradient(135deg, #EEF9EA 0%, #EAF4FF 100%)", "linear-gradient(135deg, #FFF7E6 0%, #FFFDF5 100%)", "linear-gradient(135deg, #F3EEFF 0%, #EAF4FF 100%)"];

  return (
    <Box sx={{ ...textReset, bgcolor: "#fff" }}>
      {/* Top: photo + key facts */}
      <Box component="section" sx={{ background: "linear-gradient(180deg, #F6FAF5 0%, #FFFFFF 100%)", pt: { xs: 3, md: 5 }, pb: { xs: 4, md: 5 } }}>
        <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
          <Box component={Link} href={back.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2.5, fontSize: "0.88rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            <ArrowBackRoundedIcon sx={{ fontSize: 17 }} /> {back.label}
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1fr 1fr" }, gap: { xs: 3, md: 6 }, alignItems: "start" }}>
            <Box sx={{ position: { md: "sticky" }, top: { md: 150 } }}>
              <Box sx={{ position: "relative", aspectRatio: "1 / 1", borderRadius: "28px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, display: "grid", placeItems: "center", overflow: "hidden" }}>
                <Box component="img" src={p.image} alt={`${p.brand} ${p.name}`} sx={{ width: "72%", height: "72%", objectFit: "contain", mixBlendMode: "multiply" }} />
                {p.brandLogo && <Box component="img" src={p.brandLogo} alt={p.brand} sx={{ position: "absolute", top: 18, left: 18, height: 30, maxWidth: 120, width: "auto", objectFit: "contain", mixBlendMode: "multiply" }} />}
                {p.badge && (
                  <Box sx={{ position: "absolute", top: 16, right: 16, maxWidth: "55%", px: 1.5, py: 0.6, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: "0.8rem", fontWeight: 800, textAlign: "center" }}>
                    <KeepUnits text={p.badge} />
                  </Box>
                )}
              </Box>
              <Box sx={{ mt: 1.5, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1 }}>
                {[
                  { icon: <VerifiedOutlinedIcon />, t: `Genuine ${p.brand}` },
                  { icon: <MenuBookOutlinedIcon />, t: "Catalogue data" },
                  { icon: <SupportAgentOutlinedIcon />, t: "UK support" },
                ].map((x) => (
                  <Box key={x.t} sx={{ display: "flex", alignItems: "center", gap: 0.75, p: 1.25, borderRadius: "14px", bgcolor: T.surface, fontSize: "0.78rem", fontWeight: 700, color: T.ink, "& svg": { fontSize: 18, color: T.greenDark } }}>
                    {x.icon}{x.t}
                  </Box>
                ))}
              </Box>
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 1.5 }}>
                <Box component="span" sx={{ px: 1.25, py: 0.4, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: "0.78rem", fontWeight: 700, color: T.ink }}>{p.code ?? p.category}</Box>
                <Box component="span" sx={{ fontSize: "0.82rem", fontWeight: 600, color: T.muted }}>{p.category} · {p.brand}</Box>
              </Box>
              <Box component="h1" sx={{ m: 0, fontSize: { xs: "1.9rem", md: "2.5rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.08, color: T.ink }}>{p.name}</Box>
              <Box component="p" sx={{ m: 0, mt: 1.25, fontSize: "1.05rem", lineHeight: 1.6, color: T.body }}>{p.summary}</Box>

              {facts.length > 0 && (
                <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)" }, gap: 1 }}>
                  {facts.map(([k, v]) => (
                    <Box key={k} sx={{ p: 1.5, borderRadius: "14px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
                      <Box sx={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase !important", color: T.muted }}>{k}</Box>
                      <Box sx={{ mt: 0.25, fontSize: "0.92rem", fontWeight: 800, color: T.ink, lineHeight: 1.3 }}><KeepUnits text={v} /></Box>
                    </Box>
                  ))}
                </Box>
              )}

              {p.benefits && p.benefits.length > 0 && (
                <Box component="ul" sx={{ m: 0, mt: 3, p: 0, listStyle: "none", display: "grid", gap: 1 }}>
                  {p.benefits.map((b) => (
                    <Box component="li" key={b} sx={{ display: "flex", gap: 1, alignItems: "flex-start", fontSize: "0.95rem", lineHeight: 1.5, color: T.body }}>
                      <CheckCircleOutlineRoundedIcon sx={{ fontSize: 19, color: T.greenDark, mt: "2px", flexShrink: 0 }} />
                      <span>{b}</span>
                    </Box>
                  ))}
                </Box>
              )}

              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.25 }}>
                <Box component="button" type="button" onClick={() => setOpen(true)} sx={btn(true)}>
                  Request a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                </Box>
                <Box component="a" href={WA(p)} target="_blank" rel="noopener" sx={btn(false)}>
                  Ask on WhatsApp
                </Box>
              </Box>
              <Box sx={{ mt: 1.5, fontSize: "0.85rem", color: T.body }}>{note ?? "Price, lead time and certificates confirmed on your quote."}</Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Specifications */}
      <Box component="section" aria-labelledby="h2-spec" sx={{ pt: 2, pb: { xs: 6, md: 8 } }}>
        <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
          <Box component="h2" id="h2-spec" sx={h2}>Specifications</Box>
          <Box component="dl" sx={{
            m: 0, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, borderRadius: "18px", border: `1px solid ${T.border}`, overflow: "hidden", bgcolor: "#fff",
            "& > div": { display: "grid", gridTemplateColumns: { xs: "140px 1fr", sm: "200px 1fr" }, borderTop: `1px solid ${T.border}` },
            "& > div:nth-of-type(1), & > div:nth-of-type(2)": { borderTop: { md: 0 } },
            "& > div:nth-of-type(1)": { borderTop: 0 },
            "& > div:nth-of-type(odd)": { borderRight: { md: `1px solid ${T.border}` }, bgcolor: { xs: "#FAFCFA", md: "transparent" } },
            "& > div:nth-of-type(4n+1), & > div:nth-of-type(4n+2)": { bgcolor: { md: "#FAFCFA" } },
            "& dt": { px: 2.25, py: 1.5, fontSize: "0.85rem", fontWeight: 600, color: T.body },
            "& dd": { m: 0, px: 2.25, py: 1.5, fontSize: "0.92rem", fontWeight: 700, color: T.ink },
          }}>
            {[["Brand", p.brand] as [string, string], ...p.specs].map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd><KeepUnits text={v} /></dd></div>
            ))}
          </Box>

          {p.about && p.about.length > 0 && (
            <Box sx={{ mt: 4, display: "grid", gridTemplateColumns: { xs: "1fr", md: `repeat(${Math.min(p.about.length, 3)}, 1fr)` }, gap: 2 }}>
              {p.about.map((a) => (
                <Box key={a.heading} sx={{ p: 3, borderRadius: "22px", border: `1px solid ${T.border}`, bgcolor: "#fff" }}>
                  <Box component="h3" sx={{ m: 0, mb: 1, fontSize: "1.08rem", fontWeight: 800, color: T.ink }}>{a.heading}</Box>
                  <Box component="p" sx={{ m: 0, fontSize: "0.92rem", lineHeight: 1.65, color: T.body }}>{a.text}</Box>
                </Box>
              ))}
            </Box>
          )}

          <Box sx={{ mt: 2.5, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
            {cards.map((x, i) => (
              <Box key={x.k} sx={{ display: "flex", flexDirection: "column", p: 3, borderRadius: "22px", background: bgs[i % 3], border: `1px solid ${T.border}` }}>
                <Box sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase !important", color: T.greenDark, mb: 1 }}>{x.k}</Box>
                <Box sx={{ fontSize: "1.08rem", fontWeight: 800, color: T.ink, mb: 0.75 }}>{x.t}</Box>
                <Box component="p" sx={{ m: 0, mb: 2, flex: 1, fontSize: "0.9rem", lineHeight: 1.6, color: T.body }}>{x.d}</Box>
                <Box component={x.ext ? "a" : Link} href={x.href} {...(x.ext ? { target: "_blank", rel: "noopener" } : {})} sx={{ ...btn(false), alignSelf: "flex-start", py: 1 }}>
                  {x.cta} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Related models */}
      {related.length > 0 && (
        <Box component="section" aria-labelledby="h2-rel" sx={{ py: { xs: 6, md: 8 }, bgcolor: T.surface }}>
          <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
              <Box component="h2" id="h2-rel" sx={{ ...h2, mb: 0 }}>Related models</Box>
              <Box component={Link} href={back.href} sx={{ fontSize: "0.9rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                {back.label.replace(/^All /, "See all ")} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
              </Box>
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: { xs: 1.25, md: 2 } }}>
              {related.map((r) => (
                <Box key={r.id} component={Link} href={r.href} sx={{ display: "block", p: 1.5, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", transform: "translateY(-3px)", boxShadow: T.shadowHover } }}>
                  <Box sx={{ aspectRatio: "4 / 3", borderRadius: "14px", bgcolor: "#F2F5F8", display: "grid", placeItems: "center", overflow: "hidden" }}>
                    <Box component="img" src={r.image} alt={`${r.brand} ${r.name}`} loading="lazy" sx={{ width: "70%", height: "75%", objectFit: "contain", mixBlendMode: "multiply" }} />
                  </Box>
                  <Box sx={{ mt: 1.25, fontWeight: 800, fontSize: "0.9rem", color: T.ink, lineHeight: 1.3 }}>{r.name}</Box>
                  <Box sx={{ mt: 0.25, fontSize: "0.8rem", color: T.body }}>{r.brand}{r.badge ? ` · ${r.badge}` : ""}</Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      )}

      <RFQModal open={open} onClose={() => setOpen(false)} product={rfq} />
    </Box>
  );
}
