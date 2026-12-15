"use client";

// One Panam product (part number) page, in the same layout as the high pressure
// valve product pages: photo + key facts + quote, full specification, help
// cards, then other models from the same list.

import { useState } from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import RFQModal from "@/src/app/Common/RFQCard/RFQModal";
import type { ProductForRFQ } from "@/src/app/Common/RFQCard/RequestForQuoteCard";
import { GroupSiteLinks, groupSitesIn } from "@/src/app/Common/GroupVisitLinks";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { WHATSAPP, mono, pillBtn } from "./ui";
import type { Model, Related } from "./types";

const PANAM_LOGO = "https://pblol2.blob.core.windows.net/valvenok-images/brands/panam-logo.png";

export default function ProductView({ m, related, guide }: { m: Model; related: Related[]; guide: { href: string; title: string; text: string; cta: string } }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wa = WHATSAPP(`Hello Valvenok, I have a question about the Panam ${m.noun} ${m.partNumber} (https://www.valvenok.com${m.href}).`);
  const rfq: ProductForRFQ = {
    id: m.partNumber, name: `Panam ${m.partNumber}`, brand: "Panam", category: m.category, categoryId: m.category.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    subCategory: m.series, thumbnail: m.image, description: m.name, keySpecs: m.specs.map(([label, value]) => ({ label, value })), variantInfo: { count: 1, sizeRange: m.facts[1]?.[1] ?? "" },
  };
  const copy = () => { navigator.clipboard?.writeText(m.partNumber); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <Box sx={{ ...textReset, bgcolor: "#fff" }}>
      {/* Top: photo + key facts */}
      <Box component="section" sx={{ background: "linear-gradient(180deg, #F6FAF5 0%, #FFFFFF 100%)", pt: { xs: 3, md: 5 }, pb: { xs: 4, md: 5 } }}>
        <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
          <Box component={Link} href={m.listHref} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2.5, fontSize: "0.88rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            <ArrowBackRoundedIcon sx={{ fontSize: 17 }} /> {m.listLabel}
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1fr 1fr" }, gap: { xs: 3, md: 6 }, alignItems: "center" }}>
            <Box sx={{ position: "relative", aspectRatio: { xs: "1 / 1", md: "5 / 4" }, borderRadius: "28px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, display: "grid", placeItems: "center", overflow: "hidden" }}>
              <Box component="img" src={m.image} alt={`Panam ${m.partNumber} ${m.noun}`} sx={{ width: "70%", height: "74%", objectFit: "contain" }} />
              <Box component="img" src={PANAM_LOGO} alt="Panam" sx={{ position: "absolute", top: 18, left: 18, height: 32, maxWidth: 110, objectFit: "contain" }} />
              <Box sx={{ position: "absolute", top: 16, right: 16, maxWidth: "55%", px: 1.5, py: 0.6, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: "0.8rem", fontWeight: 800, textAlign: "center" }}>{m.badge}</Box>
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 1.5 }}>
                <Box component="span" sx={{ px: 1.25, py: 0.4, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: "0.78rem", fontWeight: 700, color: T.ink }}>{m.series}</Box>
                <Box component="span" sx={{ fontSize: "0.82rem", fontWeight: 600, color: T.muted }}>{m.category} · Panam</Box>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap" }}>
                <Box component="h1" className="nocap" sx={{ m: 0, fontSize: { xs: "1.7rem", md: "2.4rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: T.ink, fontFamily: `${mono} !important`, wordBreak: "break-word" }}>
                  {m.partNumber}
                </Box>
                <Box component="button" type="button" onClick={copy} aria-label="Copy part number" sx={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.25, py: 0.6, borderRadius: 999, border: `1px solid ${T.border}`, bgcolor: "#fff", color: T.ink, fontFamily: "inherit", fontSize: "0.78rem", fontWeight: 700 }}>
                  {copied ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : <ContentCopyRoundedIcon sx={{ fontSize: 14 }} />} {copied ? "Copied" : "Copy"}
                </Box>
              </Box>
              <Box component="p" sx={{ m: 0, mt: 1.25, fontSize: "1.05rem", lineHeight: 1.6, color: T.ink, fontWeight: 600 }}>{m.name}.</Box>
              <Box component="p" sx={{ m: 0, mt: 1, fontSize: "0.95rem", lineHeight: 1.7, color: T.body }}>{m.summary}</Box>

              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(4, 1fr)" }, gap: 1 }}>
                {m.facts.map(([k, v]) => (
                  <Box key={k} sx={{ p: 1.5, borderRadius: "14px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
                    <Box sx={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase !important", color: T.muted }}>{k}</Box>
                    <Box sx={{ mt: 0.25, fontSize: "0.9rem", fontWeight: 800, color: T.ink, lineHeight: 1.3 }}>{v}</Box>
                  </Box>
                ))}
              </Box>

              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.25 }}>
                <Box component="button" type="button" onClick={() => setOpen(true)} sx={{ ...pillBtn(true), justifyContent: "center", border: 0, cursor: "pointer", fontFamily: "inherit" }}>
                  Request a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                </Box>
                <Box component="a" href={wa} target="_blank" rel="noopener" sx={{ ...pillBtn(false), justifyContent: "center" }}>Ask on WhatsApp</Box>
              </Box>
              <Box sx={{ mt: 1.5, fontSize: "0.85rem", color: T.body }}>Price and lead time are confirmed on your quote.</Box>
              <GroupSiteLinks variant="inline" sites={groupSitesIn("Panam")} />

              <Box sx={{ mt: 2, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, borderRadius: "18px", border: `1px solid ${T.border}`, bgcolor: "#fff", overflow: "hidden" }}>
                {[
                  { icon: <VerifiedOutlinedIcon />, t: "Genuine Panam", d: "Supplied through Valvenok, a Panam group company" },
                  { icon: <DescriptionOutlinedIcon />, t: "Certificates on request", d: "Ask for material or test certificates with your quote" },
                  { icon: <SupportAgentOutlinedIcon />, t: "UK support", d: "Help choosing the right part number" },
                  { icon: <LocalShippingOutlinedIcon />, t: "UK delivery", d: "Free on orders over £150" },
                ].map((x, i) => (
                  <Box key={x.t} sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, p: 2, borderTop: { xs: i ? `1px solid ${T.border}` : 0, sm: i > 1 ? `1px solid ${T.border}` : 0 }, borderLeft: { sm: i % 2 ? `1px solid ${T.border}` : 0 } }}>
                    <Box sx={{ flexShrink: 0, width: 38, height: 38, borderRadius: "12px", bgcolor: T.greenSoft, color: T.greenDark, display: "grid", placeItems: "center", "& svg": { fontSize: 20 } }}>{x.icon}</Box>
                    <Box>
                      <Box sx={{ fontSize: "0.9rem", fontWeight: 800, color: T.ink }}>{x.t}</Box>
                      <Box sx={{ fontSize: "0.8rem", color: T.body, lineHeight: 1.45 }}>{x.d}</Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Specifications */}
      <Box component="section" aria-labelledby="h2-spec" sx={{ pt: 2, pb: { xs: 6, md: 8 } }}>
        <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
          <Box component="h2" id="h2-spec" sx={{ m: 0, mb: 2, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: T.ink }}>Specifications</Box>
          <Box component="dl" sx={{
            m: 0, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, borderRadius: "18px", border: `1px solid ${T.border}`, overflow: "hidden", bgcolor: "#fff",
            "& > div": { display: "grid", gridTemplateColumns: { xs: "140px 1fr", sm: "210px 1fr" }, borderTop: `1px solid ${T.border}` },
            "& > div:nth-of-type(1), & > div:nth-of-type(2)": { borderTop: { md: 0 } },
            "& > div:nth-of-type(1)": { borderTop: 0 },
            "& > div:nth-of-type(odd)": { borderRight: { md: `1px solid ${T.border}` } },
            "& > div:nth-of-type(4n+1), & > div:nth-of-type(4n+2)": { bgcolor: { md: "#FAFCFA" } },
            "& dt": { px: 2.25, py: 1.5, fontSize: "0.85rem", fontWeight: 600, color: T.body },
            "& dd": { m: 0, px: 2.25, py: 1.5, fontSize: "0.92rem", fontWeight: 700, color: T.ink },
          }}>
            {m.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </Box>
          {m.note && <Box component="p" sx={{ m: 0, mt: 1.5, fontSize: "0.86rem", lineHeight: 1.6, color: T.muted }}>{m.note}</Box>}

          <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
            {[
              { k: "Guide", t: guide.title, d: guide.text, cta: guide.cta, href: guide.href, ext: false, bg: "linear-gradient(135deg, #EEF9EA 0%, #EAF4FF 100%)" },
              { k: "Ordering", t: "Certificates and delivery", d: "Ask for material or test certificates with your quote. Free UK delivery on orders over £150.", cta: "Delivery information", href: "/delivery", ext: false, bg: "linear-gradient(135deg, #FFF7E6 0%, #FFFDF5 100%)" },
              { k: "Need help?", t: "Talk to our team", d: "Send your pressure, media and connection and we will confirm the right model, or call +44 7368 137917.", cta: "Ask on WhatsApp", href: wa, ext: true, bg: "linear-gradient(135deg, #F3EEFF 0%, #EAF4FF 100%)" },
            ].map((c) => (
              <Box key={c.k} sx={{ display: "flex", flexDirection: "column", p: 3, borderRadius: "22px", background: c.bg, border: `1px solid ${T.border}` }}>
                <Box sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase !important", color: T.greenDark, mb: 1 }}>{c.k}</Box>
                <Box component="h3" sx={{ m: 0, fontSize: "1.08rem", fontWeight: 800, color: T.ink, mb: 0.75 }}>{c.t}</Box>
                <Box component="p" sx={{ m: 0, mb: 2, flex: 1, fontSize: "0.9rem", lineHeight: 1.6, color: T.body }}>{c.d}</Box>
                <Box component={c.ext ? "a" : Link} href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener" } : {})} sx={{ ...pillBtn(false), alignSelf: "flex-start", py: 1 }}>
                  {c.cta} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Related */}
      {related.length > 0 && (
        <Box component="section" aria-labelledby="h2-rel" sx={{ py: { xs: 6, md: 8 }, bgcolor: T.surface }}>
          <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
              <Box component="h2" id="h2-rel" sx={{ m: 0, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: T.ink }}>Similar models</Box>
              <Box component={Link} href={m.listHref} sx={{ fontSize: "0.9rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                {m.listLabel} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
              </Box>
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: { xs: 1.25, md: 2 } }}>
              {related.map((r) => (
                <Box key={r.partNumber} component={Link} href={r.href} sx={{ display: "block", p: 1.5, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: T.greenDark, boxShadow: T.shadowHover } }}>
                  <Box sx={{ aspectRatio: "4 / 3", borderRadius: "14px", bgcolor: T.surface, display: "grid", placeItems: "center", overflow: "hidden" }}>
                    <Box component="img" src={r.image} alt={`${r.partNumber} ${m.noun}`} loading="lazy" sx={{ width: "70%", height: "75%", objectFit: "contain", mixBlendMode: "multiply" }} />
                  </Box>
                  <Box className="nocap" sx={{ mt: 1.25, fontFamily: `${mono} !important`, fontWeight: 700, fontSize: "0.82rem", color: T.ink, wordBreak: "break-all" }}>{r.partNumber}</Box>
                  <Box sx={{ mt: 0.25, fontSize: "0.8rem", color: T.body }}>{r.cols.slice(0, 2).join(" · ")}</Box>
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
