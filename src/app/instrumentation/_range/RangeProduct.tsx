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
import Photo from "./Photo";
import { productHref, type RangeDef, type RangeItem, type Variant } from "./types";

const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";
const gbp = (n: number) => `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const WA = (name: string, url: string) =>
  `https://wa.me/447368137917?text=${encodeURIComponent(`Hello Valvenok, I have a question about the ${name} (https://www.valvenok.com${url}).`)}`;
const btn = (primary: boolean) =>
  ({
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 1, px: 3, py: 1.4, borderRadius: 999, fontWeight: 700, fontSize: "0.95rem",
    textDecoration: "none", cursor: "pointer", fontFamily: "inherit", transition: "all .2s",
    ...(primary
      ? { border: 0, bgcolor: T.green, color: T.greenDeep, "&:hover": { bgcolor: "#55C93E" } }
      : { bgcolor: "#fff", color: T.ink, border: `1px solid ${T.border}`, "&:hover": { borderColor: T.greenDark, color: T.greenDark } }),
  }) as const;

function AddToCart({ v }: { v: Variant }) {
  const addItem = useCartStore((s) => s.addItem);
  const [done, setDone] = React.useState(false);
  if (!v.cart) return null;
  const cart = v.cart;
  return (
    <Box component="button" type="button" onClick={() => { addItem(cart); setDone(true); setTimeout(() => setDone(false), 1500); }}
      sx={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.5, py: 0.7, borderRadius: 999, border: 0, bgcolor: done ? T.greenSoft : T.green, color: T.greenDeep, fontFamily: "inherit", fontSize: "0.8rem", fontWeight: 700, whiteSpace: "nowrap" }}>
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
    <Box sx={{ ...textReset, bgcolor: "#fff" }}>
      {/* Top: photo + key facts */}
      <Box component="section" sx={{ background: "linear-gradient(180deg, #F6FAF5 0%, #FFFFFF 100%)", pt: { xs: 3, md: 5 }, pb: { xs: 4, md: 5 } }}>
        <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
          <Box component={Link} href={def.list} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2.5, fontSize: "0.88rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            <ArrowBackRoundedIcon sx={{ fontSize: 17 }} /> All {def.name.toLowerCase()}
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1fr 1fr" }, gap: { xs: 3, md: 6 }, alignItems: "center" }}>
            {/* photo */}
            <Box sx={{ position: "relative", aspectRatio: { xs: "1 / 1", md: "5 / 4" }, borderRadius: "28px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, display: "grid", placeItems: "center", overflow: "hidden" }}>
              <Photo src={m.image} alt={m.name} size="72%" />
              {def.brand?.logo && <Box component="img" src={def.brand.logo} alt={def.brand.name} sx={{ position: "absolute", top: 18, left: 18, height: 22, maxWidth: 130, objectFit: "contain" }} />}
              <Box sx={{ position: "absolute", top: 16, right: 16, maxWidth: "55%", px: 1.5, py: 0.6, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: "0.8rem", fontWeight: 800, textAlign: "right" }}><KeepUnits text={m.badge} /></Box>
            </Box>

            {/* facts + actions */}
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 1.5 }}>
                <Box component="span" sx={{ px: 1.25, py: 0.4, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: "0.78rem", fontWeight: 700, color: T.ink }}>{m.group}</Box>
                <Box component="span" sx={{ fontSize: "0.82rem", fontWeight: 600, color: T.muted }}>{m.kind ?? def.noun}{m.brand ? ` · ${m.brand}` : ""}</Box>
              </Box>
              <Box component="h1" sx={{ m: 0, fontSize: { xs: "2rem", md: "2.7rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, color: T.ink }}>{m.code}</Box>
              <Box component="p" sx={{ m: 0, mt: 1.25, fontSize: "1.05rem", lineHeight: 1.6, color: T.ink, fontWeight: 600 }}><KeepUnits text={`${m.name}.`} /></Box>
              <Box component="p" sx={{ m: 0, mt: 1, fontSize: "0.95rem", lineHeight: 1.7, color: T.body }}><KeepUnits text={m.summary} /></Box>

              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(4, 1fr)" }, gap: 1 }}>
                {m.facts.map(([k, val]) => (
                  <Box key={k} sx={{ p: 1.5, borderRadius: "14px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
                    <Box sx={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase !important", color: T.muted }}>{k}</Box>
                    <Box sx={{ mt: 0.25, fontSize: "0.92rem", fontWeight: 800, color: T.ink, lineHeight: 1.3 }}><KeepUnits text={val} /></Box>
                  </Box>
                ))}
              </Box>

              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.25 }}>
                <Box component="button" type="button" onClick={() => setOpen(true)} sx={btn(true)}>
                  Request a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                </Box>
                <Box component="a" href={WA(`${m.code} ${def.noun}`, url)} target="_blank" rel="noopener" sx={btn(false)}>Ask on WhatsApp</Box>
              </Box>
              <Box component="p" sx={{ m: 0, mt: 1.5, fontSize: "0.85rem", color: T.body }}>
                {def.shop && m.priceFrom != null ? `From ${gbp(m.priceFrom)} ex. VAT. Lead time confirmed on your quote.` : "Price and lead time confirmed on your quote."}
                {def.brand?.href && <> <Box component={Link} href={def.brand.href} sx={{ color: T.greenDark, fontWeight: 700 }}>About {def.brand.name}</Box></>}
              </Box>

              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, borderRadius: "18px", border: `1px solid ${T.border}`, bgcolor: "#fff", overflow: "hidden" }}>
                {[
                  { icon: <RequestQuoteOutlinedIcon />, t: "Quote on request", d: "Send the duty and quantity for price and lead time" },
                  { icon: <VerifiedOutlinedIcon />, t: "Certificates on request", d: "Ask for the certificates you need with your quote" },
                  { icon: <SupportAgentOutlinedIcon />, t: "UK support", d: "Help choosing the right model" },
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
            "& > div": { display: "grid", gridTemplateColumns: { xs: "140px 1fr", sm: "200px 1fr" }, borderTop: `1px solid ${T.border}` },
            "& > div:nth-of-type(1), & > div:nth-of-type(2)": { borderTop: { md: 0 } },
            "& > div:nth-of-type(1)": { borderTop: 0 },
            "& > div:nth-of-type(odd)": { borderRight: { md: `1px solid ${T.border}` } },
            "& dt": { px: 2.25, py: 1.5, fontSize: "0.85rem", fontWeight: 600, color: T.body, bgcolor: "#FAFCFA" },
            "& dd": { m: 0, px: 2.25, py: 1.5, fontSize: "0.92rem", fontWeight: 700, color: T.ink },
          }}>
            {m.specs.map(([k, val]) => (
              <div key={k}><dt><KeepUnits text={k} /></dt><dd><KeepUnits text={val} /></dd></div>
            ))}
          </Box>
          {m.note && <Box component="p" sx={{ m: 0, mt: 1.5, fontSize: "0.88rem", color: T.muted, lineHeight: 1.6 }}><KeepUnits text={m.note} /></Box>}

          {m.variants && (
            <Box sx={{ mt: 4 }}>
              <Box component="h2" sx={{ m: 0, mb: 1.5, fontSize: { xs: "1.3rem", md: "1.55rem" }, fontWeight: 800, letterSpacing: "-0.02em", color: T.ink }}>{m.variants.title}</Box>
              <Box sx={{ borderRadius: "18px", border: `1px solid ${T.border}`, bgcolor: "#fff", overflowX: "auto" }}>
                <Box component="table" sx={{ width: "100%", borderCollapse: "collapse", minWidth: 560, "& th": { textAlign: "left", px: 2, py: 1.25, fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase !important", color: T.muted, bgcolor: T.surface, whiteSpace: "nowrap" }, "& td": { px: 2, py: 1.1, fontSize: "0.9rem", color: T.body, borderTop: `1px solid ${T.border}` } }}>
                  <thead>
                    <tr>
                      <th scope="col">Part number</th>
                      {m.variants.head.map((h) => <th key={h} scope="col"><KeepUnits text={h} /></th>)}
                      {def.shop && <th scope="col">Price (ex. VAT)</th>}
                      {def.shop && <th scope="col"><span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Add to cart</span></th>}
                    </tr>
                  </thead>
                  <tbody>
                    {m.variants.rows.map((v) => (
                      <tr key={v.code}>
                        <Box component="td" sx={{ fontFamily: `${mono} !important`, fontWeight: 700, color: `${T.ink} !important`, textTransform: "none !important", whiteSpace: "nowrap" }}>{v.code}</Box>
                        {v.cells.map((c, k) => <td key={k}><KeepUnits text={c} /></td>)}
                        {def.shop && <Box component="td" sx={{ fontWeight: 700, color: `${T.ink} !important`, whiteSpace: "nowrap" }}>{v.price != null ? gbp(v.price) : "On request"}</Box>}
                        {def.shop && <Box component="td" sx={{ textAlign: "right" }}><AddToCart v={v} /></Box>}
                      </tr>
                    ))}
                  </tbody>
                </Box>
              </Box>
            </Box>
          )}

          <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
            {[
              { k: "Which model?", ...def.guide, ext: false, bg: "linear-gradient(135deg, #EEF9EA 0%, #EAF4FF 100%)" },
              { k: "Ordering", t: "Certificates and delivery", d: "Ask for the certificates you need with your quote. Free UK delivery on orders over £150.", cta: "Delivery information", href: "/delivery", ext: false, bg: "linear-gradient(135deg, #FFF7E6 0%, #FFFDF5 100%)" },
              { k: "Need help?", t: "Talk to our team", d: def.help, cta: "Ask on WhatsApp", href: WA(`${m.code} ${def.noun}`, url), ext: true, bg: "linear-gradient(135deg, #F3EEFF 0%, #EAF4FF 100%)" },
            ].map((c) => (
              <Box key={c.k} sx={{ display: "flex", flexDirection: "column", p: 3, borderRadius: "22px", background: c.bg, border: `1px solid ${T.border}` }}>
                <Box sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase !important", color: T.greenDark, mb: 1 }}>{c.k}</Box>
                <Box sx={{ fontSize: "1.08rem", fontWeight: 800, color: T.ink, mb: 0.75 }}>{c.t}</Box>
                <Box component="p" sx={{ m: 0, mb: 2, flex: 1, fontSize: "0.9rem", lineHeight: 1.6, color: T.body }}>{c.d}</Box>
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
        <Box component="section" aria-labelledby="h2-rel" sx={{ py: { xs: 6, md: 8 }, bgcolor: T.surface }}>
          <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
              <Box component="h2" id="h2-rel" sx={{ m: 0, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: T.ink }}>Related models</Box>
              <Box component={Link} href={def.list} sx={{ fontSize: "0.9rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                All {def.name.toLowerCase()} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
              </Box>
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: { xs: 1.25, md: 2 } }}>
              {related.map((r) => (
                <Box key={r.slug} component={Link} href={productHref(def, r.slug)} sx={{ display: "block", p: 1.5, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", transform: "translateY(-3px)", boxShadow: T.shadowHover } }}>
                  <Box sx={{ aspectRatio: "4 / 3", borderRadius: "14px", bgcolor: T.surface, display: "grid", placeItems: "center", overflow: "hidden" }}>
                    <Photo src={r.image} alt={r.name} size="72%" small />
                  </Box>
                  <Box sx={{ mt: 1.25, fontWeight: 800, fontSize: "0.9rem", color: T.ink }}>{r.code}</Box>
                  <Box sx={{ mt: 0.25, fontSize: "0.8rem", color: T.body }}><KeepUnits text={`${r.group} · ${r.badge}`} /></Box>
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
