"use client";

// One product page per fitting part number, in the same style as the tri-clamp
// and tubing model pages: photo + key facts, quote / WhatsApp (and cart where
// the part has a shop price), other sizes of the same fitting, full specs,
// help cards and related models.

import { useState } from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import RFQModal from "@/src/app/Common/RFQCard/RFQModal";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { useCartStore } from "@/src/app/cart/hooks/useCartStore";
import type { FamilyConf, FitModel } from "./types";
import { BrandPill } from "./Blocks";
import { toRFQ, toCart } from "./rfq";

const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";
const btn = (primary: boolean) =>
  ({
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 1, px: 3, py: 1.4, borderRadius: 999, fontWeight: 700, fontSize: "0.95rem",
    textDecoration: "none", cursor: "pointer", fontFamily: "inherit", transition: "all .2s",
    ...(primary
      ? { border: 0, bgcolor: T.green, color: T.greenDeep, "&:hover": { bgcolor: "#55C93E" } }
      : { bgcolor: "#fff", color: T.ink, border: `1px solid ${T.border}`, "&:hover": { borderColor: T.greenDark, color: T.greenDark } }),
  }) as const;

/** Values with metric units ("6 mm", "100 m") keep lower-case units under the site-wide capitalise rule */
const unit = (v: string) => (/\d\s*(mm|m)\b/i.test(v) ? "nocap" : undefined);

/** Short size label for a model, e.g. 1/4" × 1/8" NPT */
const sizeLabel = (m: FitModel) =>
  Object.entries(m.facets).filter(([k, v]) => k !== "Type" && k !== "Units" && k !== "Series" && v && v !== "–" && v !== "Same size").map(([, v]) => v).join(" × ") || m.pn;

export type ModelDetailProps = {
  conf: FamilyConf;
  m: FitModel;
  /** Other models of the same fitting type (for the size picker) */
  sameKind: FitModel[];
  /** A few neighbouring models */
  related: FitModel[];
};

export default function ModelDetail({ conf, m, sameKind, related }: ModelDetailProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const href = (x: FitModel) => `${conf.productBase}/${x.id}`;
  const group = conf.groups.find((g) => g.slug === m.group);
  const back = group ?? { href: conf.listHref, label: conf.name };
  const specs: [string, string][] = [["Part number", m.pn], ...m.specs, ...conf.common.filter(([k]) => !m.specs.some(([s]) => s === k))];
  const facts = m.specs.filter(([k]) => k !== "Catalogue description").slice(0, 4);
  const wa = `https://wa.me/447368137917?text=${encodeURIComponent(`Hello Valvenok, I have a question about ${conf.noun} ${m.pn} (https://www.valvenok.com${href(m)}).`)}`;

  return (
    <Box sx={{ ...textReset, bgcolor: "#fff" }}>
      <Box component="section" sx={{ background: "linear-gradient(180deg, #F6FAF5 0%, #FFFFFF 100%)", pt: { xs: 3, md: 5 }, pb: { xs: 4, md: 5 } }}>
        <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
          <Box component={Link} href={back.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2.5, fontSize: "0.88rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            <ArrowBackRoundedIcon sx={{ fontSize: 17 }} /> All {back.label.toLowerCase()}
          </Box>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1fr 1fr" }, gap: { xs: 3, md: 6 }, alignItems: "start" }}>
            {/* photo */}
            <Box sx={{ position: { md: "sticky" }, top: { md: 150 } }}>
              <Box sx={{ position: "relative", aspectRatio: "1 / 1", borderRadius: "28px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, display: "grid", placeItems: "center", overflow: "hidden" }}>
                {m.img && <Box component="img" src={m.img} alt={`${conf.brand} ${m.kind} ${m.pn}`} sx={{ width: "72%", height: "72%", objectFit: "contain", mixBlendMode: "multiply" }} />}
                <BrandPill brands={[conf.brand]} floating />
                <Box sx={{ position: "absolute", top: 16, right: 16, px: 1.5, py: 0.6, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: "0.8rem", fontWeight: 800, maxWidth: "50%", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.kind}</Box>
              </Box>
              <Box sx={{ mt: 1.5, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1 }}>
                {[
                  { icon: <Inventory2OutlinedIcon />, t: conf.brand === "SPAC" ? "SPAC pneumatic" : "Panam catalogue part" },
                  { icon: <VerifiedOutlinedIcon />, t: "Certificates on request" },
                  { icon: <SupportAgentOutlinedIcon />, t: "UK support" },
                ].map((x) => (
                  <Box key={x.t} sx={{ display: "flex", alignItems: "center", gap: 0.75, p: 1.25, borderRadius: "14px", bgcolor: T.surface, fontSize: "0.78rem", fontWeight: 700, color: T.ink, "& svg": { fontSize: 18, color: T.greenDark } }}>
                    {x.icon}{x.t}
                  </Box>
                ))}
              </Box>
            </Box>

            {/* facts + actions */}
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 1.5 }}>
                <Box component="span" sx={{ px: 1.25, py: 0.4, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: "0.78rem", fontWeight: 700, color: T.ink }}>{m.kind}</Box>
                <Box component="span" sx={{ fontSize: "0.82rem", fontWeight: 600, color: T.muted }}>{conf.name} · {conf.brand}</Box>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                <Box component="h1" sx={{ m: 0, fontSize: { xs: "1.9rem", md: "2.6rem" }, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.08, color: T.ink, fontFamily: `${mono} !important`, wordBreak: "break-all" }}>
                  {m.pn}
                </Box>
                <Box component="button" type="button" onClick={() => { navigator.clipboard?.writeText(m.pn); setCopied(true); setTimeout(() => setCopied(false), 1500); }} aria-label="Copy part number"
                  sx={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.25, py: 0.6, borderRadius: 999, border: `1px solid ${T.border}`, bgcolor: "#fff", fontFamily: "inherit", fontSize: "0.78rem", fontWeight: 700, color: T.body }}>
                  {copied ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : <ContentCopyRoundedIcon sx={{ fontSize: 14 }} />} {copied ? "Copied" : "Copy"}
                </Box>
              </Box>
              <Box component="p" sx={{ m: 0, mt: 1.25, fontSize: "1.05rem", lineHeight: 1.6, color: T.body }}>{conf.brand} {m.summary}.</Box>

              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: `repeat(${Math.min(4, Math.max(2, facts.length))}, 1fr)` }, gap: 1 }}>
                {facts.map(([k, v]) => (
                  <Box key={k} sx={{ p: 1.5, borderRadius: "14px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
                    <Box sx={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase !important", color: T.muted }}>{k}</Box>
                    <Box className={unit(v)} sx={{ mt: 0.25, fontSize: "0.92rem", fontWeight: 800, color: T.ink, lineHeight: 1.3 }}>{v}</Box>
                  </Box>
                ))}
              </Box>

              {sameKind.length > 1 && (
                <Box sx={{ mt: 3, p: { xs: 2, md: 2.5 }, borderRadius: "20px", bgcolor: T.surface, border: `1px solid ${T.border}` }}>
                  <Box sx={{ fontSize: "0.95rem", fontWeight: 800, color: T.ink, mb: 1.5 }}>Other sizes of this {m.kind.toLowerCase()}</Box>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                    {sameKind.map((x) => {
                      const on = x.id === m.id;
                      const label = sizeLabel(x);
                      const twin = sameKind.some((y) => y.id !== x.id && sizeLabel(y) === label);
                      return (
                        <Box key={x.id} component={Link} href={href(x)} prefetch={false} title={x.pn} aria-current={on ? "page" : undefined}
                          sx={{ px: 1.4, py: 0.65, borderRadius: "10px", fontSize: "0.82rem", fontWeight: on ? 800 : 600, textDecoration: "none", border: `1.5px solid ${on ? T.greenDark : T.border}`, bgcolor: on ? T.greenSoft : "#fff", color: on ? T.greenDeep : T.ink, "&:hover": { borderColor: T.greenDark } }}>
                          <span className="nocap">{twin ? x.pn : label}</span>
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              )}

              {m.price ? (
                <Box sx={{ mt: 3, display: "flex", alignItems: "baseline", gap: 1 }}>
                  <Box sx={{ fontSize: "1.6rem", fontWeight: 800, color: T.ink }}>£{m.price.toFixed(2)}</Box>
                  <Box sx={{ fontSize: "0.85rem", color: T.body }}>per unit, as listed in our shop</Box>
                </Box>
              ) : null}

              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: m.price ? "1fr 1fr 1fr" : "1fr 1fr" }, gap: 1.25 }}>
                {m.price ? (
                  <Box component="button" type="button" onClick={() => { addItem(toCart(conf, m)); setAdded(true); setTimeout(() => setAdded(false), 1500); }} sx={btn(true)}>
                    {added ? "Added to cart" : "Add to cart"}
                  </Box>
                ) : null}
                <Box component="button" type="button" onClick={() => setOpen(true)} sx={btn(!m.price)}>
                  Request a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                </Box>
                <Box component="a" href={wa} target="_blank" rel="noopener" sx={btn(false)}>Ask on WhatsApp</Box>
              </Box>
              <Box sx={{ mt: 1.5, fontSize: "0.85rem", color: T.body }}>{m.price ? "Bulk pricing and lead time on request." : "Price and lead time confirmed on your quote."}</Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* specifications */}
      <Box component="section" aria-labelledby="h2-spec" sx={{ pt: 2, pb: { xs: 6, md: 8 } }}>
        <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
          <Box component="h2" id="h2-spec" sx={{ m: 0, mb: 2, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: T.ink }}>Specifications</Box>
          <Box component="table" sx={{ width: "100%", borderCollapse: "separate", borderSpacing: 0, borderRadius: "18px", border: `1px solid ${T.border}`, overflow: "hidden", bgcolor: "#fff", "& th, & td": { textAlign: "left", px: 2.25, py: 1.4, borderTop: `1px solid ${T.border}`, fontSize: "0.9rem" }, "& tr:first-of-type th, & tr:first-of-type td": { borderTop: 0 }, "& th": { width: { xs: "42%", sm: "32%" }, fontWeight: 600, color: T.body, bgcolor: "#FAFCFA" }, "& td": { fontWeight: 700, color: T.ink } }}>
            <tbody>
              {specs.map(([k, v]) => (
                <tr key={k}><th scope="row">{k}</th><td className={unit(v)}>{v}</td></tr>
              ))}
            </tbody>
          </Box>

          <Box sx={{ mt: 2.5, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
            {[
              { k: "Choosing a fitting?", t: `${conf.typeLabel} overview`, d: "How the types differ, which one suits which job, and the questions buyers ask most.", cta: conf.typeLabel, href: conf.typeHref, ext: false, bg: "linear-gradient(135deg, #EEF9EA 0%, #EAF4FF 100%)" },
              { k: "Compare models", t: `All ${back.label.toLowerCase()}`, d: "Filter every size and thread side by side, then open a part for its full specification.", cta: "Model list", href: back.href, ext: false, bg: "linear-gradient(135deg, #FFF7E6 0%, #FFFDF5 100%)" },
              { k: "Need help?", t: "Talk to our team", d: "Send the tube size, thread and media and we’ll confirm the right part, or call +44 7368 137917.", cta: "Ask on WhatsApp", href: wa, ext: true, bg: "linear-gradient(135deg, #F3EEFF 0%, #EAF4FF 100%)" },
            ].map((x) => (
              <Box key={x.k} sx={{ display: "flex", flexDirection: "column", p: 3, borderRadius: "22px", background: x.bg, border: `1px solid ${T.border}` }}>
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

      {related.length > 0 && (
        <Box component="section" aria-labelledby="h2-rel" sx={{ py: { xs: 6, md: 8 }, bgcolor: T.surface }}>
          <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
              <Box component="h2" id="h2-rel" sx={{ m: 0, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: T.ink }}>Related models</Box>
              <Box component={Link} href={back.href} sx={{ fontSize: "0.9rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                All {back.label.toLowerCase()} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
              </Box>
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: { xs: 1.25, md: 2 } }}>
              {related.map((r) => (
                <Box key={r.id} component={Link} href={href(r)} prefetch={false} sx={{ display: "block", p: 1.5, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", transform: "translateY(-3px)", boxShadow: T.shadowHover } }}>
                  <Box sx={{ aspectRatio: "4 / 3", borderRadius: "14px", bgcolor: "#F2F5F8", display: "grid", placeItems: "center", overflow: "hidden" }}>
                    {r.img && <Box component="img" src={r.img} alt={`${r.kind} ${r.pn}`} loading="lazy" sx={{ width: "70%", height: "75%", objectFit: "contain", mixBlendMode: "multiply" }} />}
                  </Box>
                  <Box sx={{ mt: 1.25, fontFamily: mono, fontWeight: 700, fontSize: "0.84rem", color: T.ink, wordBreak: "break-all" }}>{r.pn}</Box>
                  <Box sx={{ mt: 0.25, fontSize: "0.8rem", color: T.body }}>{r.kind} · <span className="nocap">{sizeLabel(r)}</span></Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      )}

      {open && <RFQModal open onClose={() => setOpen(false)} product={toRFQ(conf, m)} />}
    </Box>
  );
}
