"use client";

// One product page for an Instrumentation-tab range, in the style of the needle valve
// and tri-clamp model pages: photo + key facts, quote / WhatsApp, full specs, the
// orderable parts (with price and Add to cart on shop ranges), help cards, related models.
import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import AddShoppingCartRoundedIcon from "@mui/icons-material/AddShoppingCartRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import RFQModal from "@/src/app/Common/RFQCard/RFQModal";
import type { ProductForRFQ } from "@/src/app/Common/RFQCard/RequestForQuoteCard";
import { useCartStore } from "@/src/app/cart/hooks/useCartStore";
import { KeepUnits } from "@/src/app/Common/KeepUnits";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { UI } from "@/src/theme/brand";
import { PASTELS } from "@/src/app/Common/LightMotion";
import { DataTable, SpecTable, type Column } from "@/src/components/ui";
import { W, btn as look } from "@/src/app/fittings-tubing/_kit/look";
import Photo from "./Photo";
import { productHref, type RangeDef, type RangeItem, type Variant } from "./types";

const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";
const gbp = (n: number) => `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const WA = (name: string, url: string) =>
  `https://wa.me/447368137917?text=${encodeURIComponent(`Hello Valvenok, I have a question about the ${name} (https://www.valvenok.com${url}).`)}`;
const btn = (primary: boolean) => ({ ...look(primary), justifyContent: "center" }) as const;

function AddToCart({ v }: { v: Variant }) {
  const addItem = useCartStore((s) => s.addItem);
  const [done, setDone] = React.useState(false);
  if (!v.cart) return null;
  const cart = v.cart;
  return (
    <Box component="button" type="button" onClick={() => { addItem(cart); setDone(true); setTimeout(() => setDone(false), 1500); }}
      sx={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.5, py: 0.7, borderRadius: 999, border: 0, bgcolor: done ? UI.tintStrong : UI.action, color: done ? UI.action : UI.white, fontFamily: "inherit", fontSize: "0.8rem", fontWeight: 700, whiteSpace: "nowrap" }}>
      {done ? <CheckRoundedIcon sx={{ fontSize: 16 }} /> : <AddShoppingCartRoundedIcon sx={{ fontSize: 16 }} />} {done ? "Added" : "Add to cart"}
    </Box>
  );
}

export default function RangeProduct({ item: m, def, related }: { item: RangeItem; def: RangeDef; related: RangeItem[] }) {
  const [open, setOpen] = React.useState(false);
  const url = productHref(def, m.slug);
  const rfq: ProductForRFQ = {
    id: m.code, name: m.name, brand: m.brand ?? "Valvenok", category: def.category, categoryId: def.categoryId, subCategory: m.group,
    thumbnail: m.image ?? "", description: m.summary, keySpecs: m.facts.map(([label, value]) => ({ label, value })),
    variantInfo: { count: m.variants?.rows.length ?? 1, sizeRange: m.badge },
  };

  return (
    <Box sx={{ ...textReset, bgcolor: UI.white }}>
      {/* Top: photo + key facts */}
      <Box component="section" sx={{ background: `linear-gradient(180deg, ${UI.surface} 0%, ${UI.white} 100%)`, pt: { xs: 3, md: 5 }, pb: { xs: 4, md: 5 } }}>
        <Box sx={W}>
          <Box component={Link} href={def.list} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2.5, fontSize: "0.88rem", fontWeight: 700, color: UI.action, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            <ArrowBackRoundedIcon sx={{ fontSize: 17 }} /> All {def.name.toLowerCase()}
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1fr 1fr" }, gap: { xs: 3, md: 6 }, alignItems: "center" }}>
            {/* photo */}
            <Box sx={{ position: "relative", aspectRatio: { xs: "1 / 1", md: "5 / 4" }, borderRadius: "28px", bgcolor: UI.white, border: `1px solid ${UI.border}`, boxShadow: UI.shadow, display: "grid", placeItems: "center", overflow: "hidden" }}>
              <Photo src={m.image} alt={m.name} size="72%" />
              {def.brand?.logo && <Box component="img" src={def.brand.logo} alt={def.brand.name} sx={{ position: "absolute", top: 18, left: 18, height: 22, maxWidth: 130, objectFit: "contain" }} />}
              <Box sx={{ position: "absolute", top: 16, right: 16, maxWidth: "55%", px: 1.5, py: 0.6, borderRadius: 999, bgcolor: UI.tintStrong, color: UI.action, fontSize: "0.8rem", fontWeight: 800, textAlign: "right" }}><KeepUnits text={m.badge} /></Box>
            </Box>

            {/* facts + actions */}
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 1.5 }}>
                <Box component="span" sx={{ px: 1.25, py: 0.4, borderRadius: 999, bgcolor: UI.surface, border: `1px solid ${UI.border}`, fontSize: "0.78rem", fontWeight: 700, color: UI.ink }}>{m.group}</Box>
                <Box component="span" sx={{ fontSize: "0.82rem", fontWeight: 600, color: UI.muted }}>{m.kind ?? def.noun}{m.brand ? ` · ${m.brand}` : ""}</Box>
              </Box>
              <Box component="h1" sx={{ m: 0, fontSize: { xs: "2rem", md: "2.7rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, color: UI.ink }}>{m.code}</Box>
              <Box component="p" sx={{ m: 0, mt: 1.25, fontSize: "1.05rem", lineHeight: 1.6, color: UI.ink, fontWeight: 600 }}><KeepUnits text={`${m.name}.`} /></Box>
              <Box component="p" sx={{ m: 0, mt: 1, fontSize: "0.95rem", lineHeight: 1.7, color: UI.body }}><KeepUnits text={m.summary} /></Box>

              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(4, 1fr)" }, gap: 1 }}>
                {m.facts.map(([k, val]) => (
                  <Box key={k} sx={{ p: 1.5, borderRadius: "14px", bgcolor: UI.white, border: `1px solid ${UI.border}` }}>
                    <Box sx={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase !important", color: UI.muted }}>{k}</Box>
                    <Box sx={{ mt: 0.25, fontSize: "0.92rem", fontWeight: 800, color: UI.ink, lineHeight: 1.3 }}><KeepUnits text={val} /></Box>
                  </Box>
                ))}
              </Box>

              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.25 }}>
                <Box component="button" type="button" onClick={() => setOpen(true)} sx={btn(true)}>
                  Request a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                </Box>
                <Box component="a" href={WA(`${m.code} ${def.noun}`, url)} target="_blank" rel="noopener" sx={btn(false)}>Ask on WhatsApp</Box>
              </Box>
              <Box component="p" sx={{ m: 0, mt: 1.5, fontSize: "0.85rem", color: UI.body }}>
                {def.shop && m.priceFrom != null ? `From ${gbp(m.priceFrom)} ex. VAT. Lead time confirmed on your quote.` : "Price and lead time confirmed on your quote."}
                {def.brand?.href && <> <Box component={Link} href={def.brand.href} sx={{ color: UI.action, fontWeight: 700 }}>About {def.brand.name}</Box></>}
              </Box>

              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, borderRadius: "18px", border: `1px solid ${UI.border}`, bgcolor: UI.white, overflow: "hidden" }}>
                {[
                  { icon: <RequestQuoteOutlinedIcon />, t: "Quote on request", d: "Send the duty and quantity for price and lead time" },
                  { icon: <VerifiedOutlinedIcon />, t: "Certificates on request", d: "Ask for the certificates you need with your quote" },
                  { icon: <SupportAgentOutlinedIcon />, t: "UK support", d: "Help choosing the right model" },
                  { icon: <LocalShippingOutlinedIcon />, t: "UK delivery", d: "Free on orders over £150" },
                ].map((x, i) => (
                  <Box key={x.t} sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, p: 2, borderTop: { xs: i ? `1px solid ${UI.border}` : 0, sm: i > 1 ? `1px solid ${UI.border}` : 0 }, borderLeft: { sm: i % 2 ? `1px solid ${UI.border}` : 0 } }}>
                    <Box sx={{ flexShrink: 0, width: 38, height: 38, borderRadius: "12px", bgcolor: UI.tintStrong, color: UI.action, display: "grid", placeItems: "center", "& svg": { fontSize: 20 } }}>{x.icon}</Box>
                    <Box>
                      <Box sx={{ fontSize: "0.9rem", fontWeight: 800, color: UI.ink }}>{x.t}</Box>
                      <Box sx={{ fontSize: "0.8rem", color: UI.body, lineHeight: 1.45 }}>{x.d}</Box>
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
        <Box sx={W}>
          <Box component="h2" id="h2-spec" sx={{ m: 0, mb: 2, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: UI.ink }}>Specifications</Box>
          <SpecTable caption={`${m.code} specifications`} columns={m.specs.length > 6 ? 2 : 1} rows={m.specs.map(([k, val]) => [<KeepUnits key="k" text={k} />, <KeepUnits key="v" text={val} />])} />
          {m.note && <Box component="p" sx={{ m: 0, mt: 1.5, fontSize: "0.88rem", color: UI.muted, lineHeight: 1.6 }}><KeepUnits text={m.note} /></Box>}

          {m.variants && (
            <Box sx={{ mt: 4 }}>
              <Box component="h2" sx={{ m: 0, mb: 1.5, fontSize: { xs: "1.3rem", md: "1.55rem" }, fontWeight: 800, letterSpacing: "-0.02em", color: UI.ink }}>{m.variants.title}</Box>
              <DataTable caption={m.variants.title} minWidth={560}
                columns={[
                  { key: "code", label: "Part number", nowrap: true, nocap: true },
                  ...m.variants.head.map((h, k): Column => ({ key: `h${k}`, label: <KeepUnits text={h} /> })),
                  ...(def.shop ? [{ key: "price", label: "Price (ex. VAT)", nowrap: true, align: "right" } as Column, { key: "cart", label: <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Add to cart</span>, align: "right" } as Column] : []),
                ]}
                rows={m.variants.rows.map((v) => ({
                  id: v.code,
                  code: <Box component="span" sx={{ fontFamily: `${mono} !important` }}>{v.code}</Box>,
                  ...Object.fromEntries(v.cells.map((c, k) => [`h${k}`, <KeepUnits key={k} text={c} />])),
                  price: v.price != null ? gbp(v.price) : "On request",
                  cart: <AddToCart v={v} />,
                }))} />
            </Box>
          )}

          <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
            {[
              { k: "Which model?", ...def.guide, ext: false, bg: `linear-gradient(135deg, ${UI.tintStrong} 0%, ${PASTELS[1].tint} 100%)` },
              { k: "Ordering", t: "Certificates and delivery", d: "Ask for the certificates you need with your quote. Free UK delivery on orders over £150.", cta: "Delivery information", href: "/delivery", ext: false, bg: `linear-gradient(135deg, ${PASTELS[2].tint} 0%, ${UI.white} 100%)` },
              { k: "Need help?", t: "Talk to our team", d: def.help, cta: "Ask on WhatsApp", href: WA(`${m.code} ${def.noun}`, url), ext: true, bg: `linear-gradient(135deg, ${PASTELS[3].tint} 0%, ${PASTELS[1].tint} 100%)` },
            ].map((c) => (
              <Box key={c.k} sx={{ display: "flex", flexDirection: "column", p: 3, borderRadius: "22px", background: c.bg, border: `1px solid ${UI.border}` }}>
                <Box sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase !important", color: UI.action, mb: 1 }}>{c.k}</Box>
                <Box sx={{ fontSize: "1.08rem", fontWeight: 800, color: UI.ink, mb: 0.75 }}>{c.t}</Box>
                <Box component="p" sx={{ m: 0, mb: 2, flex: 1, fontSize: "0.9rem", lineHeight: 1.6, color: UI.body }}>{c.d}</Box>
                <Box component={c.ext ? "a" : Link} href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener" } : {})} sx={{ ...btn(false), alignSelf: "flex-start", py: 1 }}>
                  {c.cta} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Related */}
      {related.length > 0 && (
        <Box component="section" aria-labelledby="h2-rel" sx={{ py: { xs: 6, md: 8 }, bgcolor: UI.surface }}>
          <Box sx={W}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
              <Box component="h2" id="h2-rel" sx={{ m: 0, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: UI.ink }}>Related models</Box>
              <Box component={Link} href={def.list} sx={{ fontSize: "0.9rem", fontWeight: 700, color: UI.action, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                All {def.name.toLowerCase()} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
              </Box>
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: { xs: 1.25, md: 2 } }}>
              {related.map((r) => (
                <Box key={r.slug} component={Link} href={productHref(def, r.slug)} sx={{ display: "block", p: 1.5, borderRadius: "20px", bgcolor: UI.white, border: `1px solid ${UI.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: UI.tintBorder, transform: "translateY(-3px)", boxShadow: T.shadowHover } }}>
                  <Box sx={{ aspectRatio: "4 / 3", borderRadius: "14px", bgcolor: UI.surface, display: "grid", placeItems: "center", overflow: "hidden" }}>
                    <Photo src={r.image} alt={r.name} size="72%" small />
                  </Box>
                  <Box sx={{ mt: 1.25, fontWeight: 800, fontSize: "0.9rem", color: UI.ink }}>{r.code}</Box>
                  <Box sx={{ mt: 0.25, fontSize: "0.8rem", color: UI.body }}><KeepUnits text={`${r.group} · ${r.badge}`} /></Box>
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
