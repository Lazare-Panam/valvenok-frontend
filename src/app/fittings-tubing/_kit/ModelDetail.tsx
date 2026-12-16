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
import { UI } from "@/src/theme/brand";
import { PASTELS } from "@/src/app/Common/LightMotion";
import { SpecTable } from "@/src/components/ui";
import { W, btn as look } from "./look";
import { useCartStore } from "@/src/app/cart/hooks/useCartStore";
import type { FamilyConf, FitModel } from "./types";
import { BrandPill } from "./Blocks";
import { toRFQ, toCart } from "./rfq";

const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";
const btn = (primary: boolean) => ({ ...look(primary), justifyContent: "center" }) as const;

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
  const back = group ? { href: `${group.href}/products`, label: group.label } : { href: conf.listHref, label: conf.name };
  const specs: [string, string][] = [["Part number", m.pn], ...m.specs, ...conf.common.filter(([k]) => !m.specs.some(([s]) => s === k))];
  const facts = m.specs.filter(([k]) => k !== "Catalogue description").slice(0, 4);
  const wa = `https://wa.me/447368137917?text=${encodeURIComponent(`Hello Valvenok, I have a question about ${conf.noun} ${m.pn} (https://www.valvenok.com${href(m)}).`)}`;

  return (
    <Box sx={{ ...textReset, bgcolor: UI.white }}>
      <Box component="section" sx={{ background: `linear-gradient(180deg, ${UI.surface} 0%, ${UI.white} 100%)`, pt: { xs: 3, md: 5 }, pb: { xs: 4, md: 5 } }}>
        <Box sx={W}>
          <Box component={Link} href={back.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2.5, fontSize: "0.88rem", fontWeight: 700, color: UI.action, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            <ArrowBackRoundedIcon sx={{ fontSize: 17 }} /> All {back.label.toLowerCase()}
          </Box>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1fr 1fr" }, gap: { xs: 3, md: 6 }, alignItems: "start" }}>
            {/* photo */}
            <Box sx={{ position: { md: "sticky" }, top: { md: 150 } }}>
              <Box sx={{ position: "relative", aspectRatio: "1 / 1", borderRadius: "28px", bgcolor: UI.white, border: `1px solid ${UI.border}`, boxShadow: UI.shadow, display: "grid", placeItems: "center", overflow: "hidden" }}>
                {m.img && <Box component="img" src={m.img} alt={`${conf.brand} ${m.kind} ${m.pn}`} sx={{ width: "72%", height: "72%", objectFit: "contain", mixBlendMode: "multiply" }} />}
                <BrandPill brands={[conf.brand]} floating />
                <Box sx={{ position: "absolute", top: 16, right: 16, px: 1.5, py: 0.6, borderRadius: 999, bgcolor: UI.tintStrong, color: UI.action, fontSize: "0.8rem", fontWeight: 800, maxWidth: "50%", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.kind}</Box>
              </Box>
              <Box sx={{ mt: 1.5, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1 }}>
                {[
                  { icon: <Inventory2OutlinedIcon />, t: conf.brand === "SPAC" ? "SPAC pneumatic" : "Panam catalogue part" },
                  { icon: <VerifiedOutlinedIcon />, t: "Certificates on request" },
                  { icon: <SupportAgentOutlinedIcon />, t: "UK support" },
                ].map((x) => (
                  <Box key={x.t} sx={{ display: "flex", alignItems: "center", gap: 0.75, p: 1.25, borderRadius: "14px", bgcolor: UI.surface, fontSize: "0.78rem", fontWeight: 700, color: UI.ink, "& svg": { fontSize: 18, color: UI.action } }}>
                    {x.icon}{x.t}
                  </Box>
                ))}
              </Box>
            </Box>

            {/* facts + actions */}
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 1.5 }}>
                <Box component="span" sx={{ px: 1.25, py: 0.4, borderRadius: 999, bgcolor: UI.surface, border: `1px solid ${UI.border}`, fontSize: "0.78rem", fontWeight: 700, color: UI.ink }}>{m.kind}</Box>
                <Box component="span" sx={{ fontSize: "0.82rem", fontWeight: 600, color: UI.muted }}>{conf.name} · {conf.brand}</Box>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                <Box component="h1" sx={{ m: 0, fontSize: { xs: "1.9rem", md: "2.6rem" }, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.08, color: UI.ink, fontFamily: `${mono} !important`, wordBreak: "break-all" }}>
                  {m.pn}
                </Box>
                <Box component="button" type="button" onClick={() => { navigator.clipboard?.writeText(m.pn); setCopied(true); setTimeout(() => setCopied(false), 1500); }} aria-label="Copy part number"
                  sx={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.25, py: 0.6, borderRadius: 999, border: `1px solid ${UI.border}`, bgcolor: UI.white, fontFamily: "inherit", fontSize: "0.78rem", fontWeight: 700, color: UI.body }}>
                  {copied ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : <ContentCopyRoundedIcon sx={{ fontSize: 14 }} />} {copied ? "Copied" : "Copy"}
                </Box>
              </Box>
              <Box component="p" sx={{ m: 0, mt: 1.25, fontSize: "1.05rem", lineHeight: 1.6, color: UI.body }}>{conf.brand} {m.summary}.</Box>

              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: `repeat(${Math.min(4, Math.max(2, facts.length))}, 1fr)` }, gap: 1 }}>
                {facts.map(([k, v]) => (
                  <Box key={k} sx={{ p: 1.5, borderRadius: "14px", bgcolor: UI.white, border: `1px solid ${UI.border}` }}>
                    <Box sx={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase !important", color: UI.muted }}>{k}</Box>
                    <Box className={unit(v)} sx={{ mt: 0.25, fontSize: "0.92rem", fontWeight: 800, color: UI.ink, lineHeight: 1.3 }}>{v}</Box>
                  </Box>
                ))}
              </Box>

              {sameKind.length > 1 && (
                <Box sx={{ mt: 3, p: { xs: 2, md: 2.5 }, borderRadius: "20px", bgcolor: UI.surface, border: `1px solid ${UI.border}` }}>
                  <Box sx={{ fontSize: "0.95rem", fontWeight: 800, color: UI.ink, mb: 1.5 }}>Other sizes of this {m.kind.toLowerCase()}</Box>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                    {sameKind.map((x) => {
                      const on = x.id === m.id;
                      const label = sizeLabel(x);
                      const twin = sameKind.some((y) => y.id !== x.id && sizeLabel(y) === label);
                      return (
                        <Box key={x.id} component={Link} href={href(x)} prefetch={false} title={x.pn} aria-current={on ? "page" : undefined}
                          sx={{ px: 1.4, py: 0.65, borderRadius: "10px", fontSize: "0.82rem", fontWeight: on ? 800 : 600, textDecoration: "none", border: `1.5px solid ${on ? UI.action : UI.border}`, bgcolor: on ? UI.tintStrong : UI.white, color: on ? UI.action : UI.ink, "&:hover": { borderColor: UI.action } }}>
                          <span className="nocap">{twin ? x.pn : label}</span>
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              )}

              {m.price ? (
                <Box sx={{ mt: 3, display: "flex", alignItems: "baseline", gap: 1 }}>
                  <Box sx={{ fontSize: "1.6rem", fontWeight: 800, color: UI.ink }}>£{m.price.toFixed(2)}</Box>
                  <Box sx={{ fontSize: "0.85rem", color: UI.body }}>per unit, as listed in our shop</Box>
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
              <Box sx={{ mt: 1.5, fontSize: "0.85rem", color: UI.body }}>{m.price ? "Bulk pricing and lead time on request." : "Price and lead time confirmed on your quote."}</Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* specifications */}
      <Box component="section" aria-labelledby="h2-spec" sx={{ pt: 2, pb: { xs: 6, md: 8 } }}>
        <Box sx={W}>
          <Box component="h2" id="h2-spec" sx={{ m: 0, mb: 2, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: UI.ink }}>Specifications</Box>
          <SpecTable caption={`${m.pn} specifications`} columns={specs.length > 8 ? 2 : 1} rows={specs.map(([k, v]) => [k, <span key={k} className={unit(v)}>{v}</span>])} />

          <Box sx={{ mt: 2.5, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
            {[
              { k: "Choosing a fitting?", t: `${conf.typeLabel} overview`, d: "How the types differ, which one suits which job, and the questions buyers ask most.", cta: conf.typeLabel, href: conf.typeHref, ext: false, bg: `linear-gradient(135deg, ${UI.tintStrong} 0%, ${PASTELS[1].tint} 100%)` },
              { k: "Compare models", t: `All ${back.label.toLowerCase()}`, d: "Filter every size and thread side by side, then open a part for its full specification.", cta: "Model list", href: back.href, ext: false, bg: `linear-gradient(135deg, ${PASTELS[2].tint} 0%, ${UI.white} 100%)` },
              { k: "Need help?", t: "Talk to our team", d: "Send the tube size, thread and media and we’ll confirm the right part, or call +44 7368 137917.", cta: "Ask on WhatsApp", href: wa, ext: true, bg: `linear-gradient(135deg, ${PASTELS[3].tint} 0%, ${PASTELS[1].tint} 100%)` },
            ].map((x) => (
              <Box key={x.k} sx={{ display: "flex", flexDirection: "column", p: 3, borderRadius: "22px", background: x.bg, border: `1px solid ${UI.border}` }}>
                <Box sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase !important", color: UI.action, mb: 1 }}>{x.k}</Box>
                <Box sx={{ fontSize: "1.08rem", fontWeight: 800, color: UI.ink, mb: 0.75 }}>{x.t}</Box>
                <Box component="p" sx={{ m: 0, mb: 2, flex: 1, fontSize: "0.9rem", lineHeight: 1.6, color: UI.body }}>{x.d}</Box>
                <Box component={x.ext ? "a" : Link} href={x.href} {...(x.ext ? { target: "_blank", rel: "noopener" } : {})} sx={{ ...btn(false), alignSelf: "flex-start", py: 1 }}>
                  {x.cta} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {related.length > 0 && (
        <Box component="section" aria-labelledby="h2-rel" sx={{ py: { xs: 6, md: 8 }, bgcolor: UI.surface }}>
          <Box sx={W}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
              <Box component="h2" id="h2-rel" sx={{ m: 0, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: UI.ink }}>Related models</Box>
              <Box component={Link} href={back.href} sx={{ fontSize: "0.9rem", fontWeight: 700, color: UI.action, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                All {back.label.toLowerCase()} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
              </Box>
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: { xs: 1.25, md: 2 } }}>
              {related.map((r) => (
                <Box key={r.id} component={Link} href={href(r)} prefetch={false} sx={{ display: "block", p: 1.5, borderRadius: "20px", bgcolor: UI.white, border: `1px solid ${UI.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: UI.tintBorder, transform: "translateY(-3px)", boxShadow: T.shadowHover } }}>
                  <Box sx={{ aspectRatio: "4 / 3", borderRadius: "14px", bgcolor: UI.surface, display: "grid", placeItems: "center", overflow: "hidden" }}>
                    {r.img && <Box component="img" src={r.img} alt={`${r.kind} ${r.pn}`} loading="lazy" sx={{ width: "70%", height: "75%", objectFit: "contain", mixBlendMode: "multiply" }} />}
                  </Box>
                  <Box sx={{ mt: 1.25, fontFamily: mono, fontWeight: 700, fontSize: "0.84rem", color: UI.ink, wordBreak: "break-all" }}>{r.pn}</Box>
                  <Box sx={{ mt: 0.25, fontSize: "0.8rem", color: UI.body }}>{r.kind} · <span className="nocap">{sizeLabel(r)}</span></Box>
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
