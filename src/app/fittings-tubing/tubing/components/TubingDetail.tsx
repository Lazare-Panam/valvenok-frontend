"use client";

// Single tubing (or tube support) part: one fixed page per part number, in the
// same style as the sanitary fittings and hydrogen valve model pages:
// photo + key facts, ordering panel, "same size in other materials",
// full specs, help cards and nearby sizes.

import { useState } from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import RFQModal from "@/src/app/Common/RFQCard/RFQModal";
import { type ProductForRFQ } from "@/src/app/Common/RFQCard/RequestForQuoteCard";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { ALL_TUBING_DATA } from "./data";
import type { TubingDTO } from "./types";

export const TUBING_OVERVIEW = "/fittings-tubing/tubing";
export const TUBING_LIST = "/fittings-tubing/tubing/products";
const LOGO: Record<string, string> = {
  Panam: "https://pblol2.blob.core.windows.net/valvenok-images/brands/panam-logo.png",
  Hiflux: "https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png",
};
const SITE: Record<string, string> = { Panam: "https://www.panamvalve.com/", Hiflux: "https://www.hiflux.uk.com/" };
const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";

const btn = (primary: boolean) =>
  ({
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 1, px: 3, py: 1.4, borderRadius: 999, fontWeight: 700, fontSize: "0.95rem",
    textDecoration: "none", cursor: "pointer", fontFamily: "inherit", transition: "all .2s",
    ...(primary
      ? { border: 0, bgcolor: T.green, color: T.greenDeep, "&:hover": { bgcolor: "#55C93E" } }
      : { bgcolor: "#fff", color: T.ink, border: `1px solid ${T.border}`, "&:hover": { borderColor: T.greenDark, color: T.greenDark } }),
  }) as const;

const isSupport = (t: TubingDTO) => t.productType === "Tube Support";
const odLabel = (t: TubingDTO) => (t.unit === "metric" && !/mm/i.test(t.outerDiameter) ? `${t.outerDiameter} mm` : t.outerDiameter);
const wallLabel = (t: TubingDTO) => (t.unit === "metric" && !/mm|"/i.test(t.wallThickness) ? `${t.wallThickness} mm` : t.wallThickness);
const typeWord = (t: TubingDTO) => (t.productType === "High Pressure Tubing" ? "high pressure tubing" : "tubing");
const psi = (n: number) => `${n.toLocaleString("en-GB")} psi`;
const bar = (n: number) => `${n.toLocaleString("en-GB")} bar`;

/** e.g. "Panam SS 316 Stainless Steel seamless tubing, 1/4" OD × 0.035" wall, 5,100 psi (352 bar)" */
export const tubingName = (t: TubingDTO) =>
  isSupport(t)
    ? `${t.brand} ${t.tubingType.toLowerCase()} for ${odLabel(t)} OD tube, ${t.material}`
    : `${t.brand} ${t.material} seamless ${typeWord(t)}, ${odLabel(t)} OD × ${wallLabel(t)} wall, ${psi(t.workingPressurePsi)} (${bar(t.workingPressureBar)})`;

const href = (base: string, t: TubingDTO) => `${base}/${t.id}`;
const sizeValue = (s: string) => {
  const m = s.match(/(\d+)\/(\d+)/);
  if (m) return +m[1] / +m[2];
  return parseFloat(s) || 0;
};

export default function TubingDetail({ id, base }: { id: string; base: string }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const t = ALL_TUBING_DATA.find((x) => x.id === id)!;
  const support = isSupport(t);

  const specs: [string, string][] = support
    ? [["Part number", t.partNumber], ["Brand", t.brand], ["Product", t.tubingType], ["For tube OD", odLabel(t)], ["Material", t.material], ["Unit system", t.unit === "metric" ? "Metric" : "Imperial"]]
    : [
        ["Part number", t.partNumber], ["Brand", t.brand], ["Product", t.productType], ["Construction", t.tubingType],
        ["Material", t.material], ["Outer diameter", odLabel(t)], ["Wall thickness", wallLabel(t)], ["Unit system", t.unit === "metric" ? "Metric" : "Imperial"],
        ["Working pressure (psi)", psi(t.workingPressurePsi)], ["Working pressure (bar)", bar(t.workingPressureBar)],
      ];
  const facts: [string, string][] = support
    ? [["Lines", t.tubingType.split(" ")[0]], ["Tube OD", odLabel(t)], ["Material", t.material], ["Brand", t.brand]]
    : [["Outer diameter", odLabel(t)], ["Wall", wallLabel(t)], ["Working pressure", psi(t.workingPressurePsi)], ["Material", t.material]];

  const rfq: ProductForRFQ = {
    id: t.partNumber, name: `${t.brand} ${support ? t.tubingType : `${t.material} Seamless Tubing`} — ${t.partNumber}`, brand: t.brand,
    category: "Tubing", categoryId: "tubing", subCategory: t.productType, thumbnail: t.imageUrl, description: t.description,
    keySpecs: specs.map(([label, value]) => ({ label, value })), variantInfo: { count: 1, sizeRange: odLabel(t) },
  };
  const WA = `https://wa.me/447368137917?text=${encodeURIComponent(`Hello Valvenok, I have a question about tubing ${t.partNumber} (https://www.valvenok.com${href(base, t)}).`)}`;

  // Same OD and wall in other materials (tubing only)
  const otherMaterials = support ? [] : ALL_TUBING_DATA.filter((x) => x.id !== t.id && x.productType === t.productType && x.unit === t.unit && x.outerDiameter === t.outerDiameter && x.wallThickness === t.wallThickness);
  // Nearby sizes: same brand, product, material and unit system, ordered by OD then wall
  const family = ALL_TUBING_DATA.filter((x) => x.brand === t.brand && x.productType === t.productType && x.material === t.material && x.unit === t.unit)
    .sort((a, b) => sizeValue(a.outerDiameter) - sizeValue(b.outerDiameter) || sizeValue(a.wallThickness) - sizeValue(b.wallThickness));
  const idx = family.findIndex((x) => x.id === t.id);
  const others = family.filter((x) => x.id !== t.id);
  const related = [...others.slice(Math.max(0, idx - 2), idx), ...others.slice(idx, idx + 2)].slice(0, 4);

  const copy = () => { navigator.clipboard?.writeText(t.partNumber); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <Box sx={{ ...textReset, bgcolor: "#fff" }}>

      {/* Top: photo + key facts */}
      <Box component="section" sx={{ background: "linear-gradient(180deg, #F6FAF5 0%, #FFFFFF 100%)", pt: { xs: 3, md: 5 }, pb: { xs: 4, md: 5 } }}>
        <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
          <Box component={Link} href={TUBING_LIST} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mb: 2.5, fontSize: "0.88rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            <ArrowBackRoundedIcon sx={{ fontSize: 17 }} /> All tubing models
          </Box>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "1fr 1fr" }, gap: { xs: 3, md: 6 }, alignItems: "center" }}>
            {/* photo */}
            <Box>
              <Box sx={{ position: "relative", aspectRatio: { xs: "1 / 1", md: "5 / 4" }, borderRadius: "28px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow, display: "grid", placeItems: "center", overflow: "hidden" }}>
                <Box component="img" src={t.imageUrl} alt={`${t.brand} ${t.partNumber} ${support ? "tube support" : `${t.material} tubing`}`} sx={{ width: "70%", height: "74%", objectFit: "contain", mixBlendMode: "multiply" }} />
                {LOGO[t.brand] && <Box component="img" src={LOGO[t.brand]} alt={t.brand} sx={{ position: "absolute", top: 18, left: 18, height: t.brand === "Panam" ? 32 : 21, maxWidth: 110, objectFit: "contain" }} />}
                <Box sx={{ position: "absolute", top: 16, right: 16, px: 1.5, py: 0.6, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: "0.8rem", fontWeight: 800 }}>
                  {support ? `${odLabel(t)} tube` : `${odLabel(t)} OD`}
                </Box>
              </Box>
              <Box sx={{ mt: 1, fontSize: "0.78rem", color: T.muted, textAlign: "center" }}>Photo shows the product type; size as listed.</Box>
            </Box>

            {/* facts + actions */}
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 1.5 }}>
                <Box component="span" sx={{ px: 1.25, py: 0.4, borderRadius: 999, bgcolor: T.surface, border: `1px solid ${T.border}`, fontSize: "0.78rem", fontWeight: 700, color: T.ink }}>{t.productType}</Box>
                <Box component="span" sx={{ fontSize: "0.82rem", fontWeight: 600, color: T.muted }}>Tubing · {t.brand}</Box>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap" }}>
                <Box component="h1" sx={{ m: 0, fontSize: { xs: "2rem", md: "2.8rem" }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, color: T.ink, fontFamily: `${mono} !important`, wordBreak: "break-word" }}>
                  {t.partNumber}
                </Box>
                <Box component="button" type="button" onClick={copy} aria-label="Copy part number" sx={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.25, py: 0.6, borderRadius: 999, border: `1px solid ${T.border}`, bgcolor: "#fff", fontFamily: "inherit", fontSize: "0.78rem", fontWeight: 700, color: copied ? T.greenDark : T.body }}>
                  {copied ? <CheckRoundedIcon sx={{ fontSize: 15 }} /> : <ContentCopyRoundedIcon sx={{ fontSize: 14 }} />} {copied ? "Copied" : "Copy"}
                </Box>
              </Box>
              <Box component="p" sx={{ m: 0, mt: 1.25, fontSize: "1.05rem", lineHeight: 1.6, color: T.ink, fontWeight: 600 }}>{tubingName(t)}.</Box>
              <Box component="p" sx={{ m: 0, mt: 1, fontSize: "0.95rem", lineHeight: 1.7, color: T.body }}>
                {support
                  ? <>The {t.partNumber} is a {t.brand} {t.tubingType.toLowerCase()} in {t.material}, holding {t.tubingType.split("-")[0]} line{t.tubingType.startsWith("1") ? "" : "s"} of {odLabel(t)} OD tube in place on high pressure installations. </>
                  : <>The {t.partNumber} is {t.brand} seamless {typeWord(t)} in {t.material}, {odLabel(t)} outer diameter with a {wallLabel(t)} wall, rated to a working pressure of {psi(t.workingPressurePsi)} ({bar(t.workingPressureBar)}). </>}
                Request a quote for price, lengths and lead time, or ask our UK team to confirm it suits your pressure and fittings.
              </Box>

              {/* key facts */}
              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(4, 1fr)" }, gap: 1 }}>
                {facts.map(([k, v]) => (
                  <Box key={k} sx={{ p: 1.5, borderRadius: "14px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
                    <Box sx={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase !important", color: T.muted }}>{k}</Box>
                    <Box sx={{ mt: 0.25, fontSize: "0.92rem", fontWeight: 800, color: T.ink, lineHeight: 1.3 }}>{v}</Box>
                  </Box>
                ))}
              </Box>

              {/* actions */}
              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.25 }}>
                <Box component="button" type="button" onClick={() => setModalOpen(true)} sx={btn(true)}>
                  Request a quote <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                </Box>
                <Box component="a" href={WA} target="_blank" rel="noopener" sx={btn(false)}>
                  Ask on WhatsApp
                </Box>
              </Box>
              <Box sx={{ mt: 1.5, fontSize: "0.85rem", color: T.body }}>
                Price, lengths and lead time confirmed on your quote.{" "}
                {SITE[t.brand] && <Box component="a" href={SITE[t.brand]} target="_blank" rel="noopener" sx={{ color: T.greenDark, fontWeight: 700 }}>Visit the {t.brand} website</Box>}
              </Box>

              {/* ordering reassurance */}
              <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, borderRadius: "18px", border: `1px solid ${T.border}`, bgcolor: "#fff", overflow: "hidden" }}>
                {[
                  { icon: <ShieldOutlinedIcon />, t: support ? t.material : "Seamless construction", d: support ? "Body material" : t.material },
                  { icon: <VerifiedOutlinedIcon />, t: "Certificates on request", d: "Ask for material or test certificates when you order" },
                  { icon: <SupportAgentOutlinedIcon />, t: "UK support", d: "Help matching tube and fittings" },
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

      {/* Same size in other materials */}
      {otherMaterials.length > 0 && (
        <Box component="section" aria-labelledby="h2-mat" sx={{ pt: 2, pb: { xs: 5, md: 6 } }}>
          <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
            <Box component="h2" id="h2-mat" sx={{ m: 0, mb: 0.75, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: T.ink }}>
              {odLabel(t)} × {wallLabel(t)} in other materials
            </Box>
            <Box component="p" sx={{ m: 0, mb: 2, color: T.body, lineHeight: 1.6 }}>The same size, for other media or corrosion needs. Working pressure varies by material.</Box>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: 1.25 }}>
              {otherMaterials.map((x) => (
                <Box key={x.id} component={Link} href={href(base, x)} sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 1.5, borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", bgcolor: T.greenSoft } }}>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ fontSize: "0.82rem", fontWeight: 700, color: T.ink }}>{x.material}</Box>
                    <Box sx={{ fontFamily: mono, fontWeight: 700, fontSize: "0.85rem", color: T.greenDark, wordBreak: "break-all" }}>{x.partNumber}</Box>
                    <Box sx={{ fontSize: "0.76rem", color: T.muted }}>{psi(x.workingPressurePsi)}</Box>
                  </Box>
                  <ArrowForwardRoundedIcon sx={{ fontSize: 17, color: T.muted }} />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      )}

      {/* Specifications */}
      <Box component="section" aria-labelledby="h2-spec" sx={{ pt: otherMaterials.length ? 0 : 2, pb: { xs: 6, md: 8 } }}>
        <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
          <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 1, mb: 2 }}>
            <Box component="h2" id="h2-spec" sx={{ m: 0, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: T.ink }}>Specifications</Box>
            <Box component="p" sx={{ m: 0, fontSize: "0.9rem", color: T.body }}>{t.description}</Box>
          </Box>
          <Box component="dl" sx={{
            m: 0, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, borderRadius: "18px", border: `1px solid ${T.border}`, overflow: "hidden", bgcolor: "#fff",
            "& > div": { display: "grid", gridTemplateColumns: { xs: "150px 1fr", sm: "210px 1fr" }, borderTop: `1px solid ${T.border}` },
            "& > div:nth-of-type(1), & > div:nth-of-type(2)": { borderTop: { md: 0 } },
            "& > div:nth-of-type(1)": { borderTop: 0 },
            "& > div:nth-of-type(odd)": { borderRight: { md: `1px solid ${T.border}` }, bgcolor: { xs: "#FAFCFA", md: "transparent" } },
            "& > div:nth-of-type(4n+1), & > div:nth-of-type(4n+2)": { bgcolor: { md: "#FAFCFA" } },
            "& dt": { px: 2.25, py: 1.5, fontSize: "0.85rem", fontWeight: 600, color: T.body },
            "& dd": { m: 0, px: 2.25, py: 1.5, fontSize: "0.92rem", fontWeight: 700, color: T.ink },
          }}>
            {specs.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </Box>

          <Box sx={{ mt: 2.5, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
            {[
              { k: "New to tubing?", t: "Materials, ratings and sizes", d: "Compare the 13 materials, standard and high pressure ratings, and imperial and metric sizes.", cta: "Tubing guide", href: TUBING_OVERVIEW, ext: false, bg: "linear-gradient(135deg, #EEF9EA 0%, #EAF4FF 100%)" },
              { k: "Complete the line", t: "Tube fittings", d: "Connectors, unions, elbows and adapters to join and route your tubing.", cta: "Tube fittings", href: "/fittings-tubing/instrumentation-fittings/tube-fittings/connectors", ext: false, bg: "linear-gradient(135deg, #FFF7E6 0%, #FFFDF5 100%)" },
              { k: "Need help?", t: "Talk to our team", d: "Send your media, pressure and tube size and we’ll confirm the right tube, or call +44 7368 137917.", cta: "Ask on WhatsApp", href: WA, ext: true, bg: "linear-gradient(135deg, #F3EEFF 0%, #EAF4FF 100%)" },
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

      {/* Nearby sizes */}
      {related.length > 0 && (
        <Box component="section" aria-labelledby="h2-rel" sx={{ py: { xs: 6, md: 8 }, bgcolor: T.surface }}>
          <Box sx={{ maxWidth: 1240, mx: "auto", px: { xs: 2, md: 4 } }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
              <Box component="h2" id="h2-rel" sx={{ m: 0, fontSize: { xs: "1.5rem", md: "1.9rem" }, fontWeight: 800, letterSpacing: "-0.025em", color: T.ink }}>Nearby sizes in {t.material}</Box>
              <Box component={Link} href={`${TUBING_LIST}?material=${encodeURIComponent(t.material)}&unit=${t.unit}`} sx={{ fontSize: "0.9rem", fontWeight: 700, color: T.greenDark, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                All {family.length} {t.unit} sizes <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
              </Box>
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: { xs: 1.25, md: 2 } }}>
              {related.map((r) => (
                <Box key={r.id} component={Link} href={href(base, r)} sx={{ display: "block", p: 1.5, borderRadius: "20px", bgcolor: "#fff", border: `1px solid ${T.border}`, textDecoration: "none", transition: "all .2s", "&:hover": { borderColor: "#BFE5B3", transform: "translateY(-3px)", boxShadow: T.shadowHover } }}>
                  <Box sx={{ aspectRatio: "4 / 3", borderRadius: "14px", bgcolor: "#F2F5F8", display: "grid", placeItems: "center", overflow: "hidden" }}>
                    <Box component="img" src={r.imageUrl} alt={`${r.partNumber} ${r.material} tubing`} loading="lazy" sx={{ width: "70%", height: "75%", objectFit: "contain", mixBlendMode: "multiply" }} />
                  </Box>
                  <Box sx={{ mt: 1.25, fontFamily: mono, fontWeight: 700, fontSize: "0.86rem", color: T.ink, wordBreak: "break-all" }}>{r.partNumber}</Box>
                  <Box sx={{ mt: 0.25, fontSize: "0.8rem", color: T.body }}>{isSupport(r) ? r.tubingType : `${odLabel(r)} × ${wallLabel(r)} · ${psi(r.workingPressurePsi)}`}</Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      )}

      <RFQModal open={modalOpen} onClose={() => setModalOpen(false)} product={rfq} />
    </Box>
  );
}
