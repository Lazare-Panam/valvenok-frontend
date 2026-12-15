"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import ProductInfoTabs from "./ProductInfoTabs";
import { alpha } from "@mui/material/styles";
import { ProductQuickOrder } from "../product";
import { ProductContent } from "../product-content";
import RelatedProducts from "@/src/components/RelatedProducts";
import AddToCartSection from "./AddToCartSection";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import { T, textReset } from "@/src/app/Landing/modern/tokens";
import { shopCard } from "@/src/app/cart/components/ShopHero";
import Link from "next/link";
import { BRAND } from "@/src/theme/brand";
import ProductImageZoom from "./ProductImageZoom";
interface Props {
  product: ProductQuickOrder;
  content: ProductContent;
}

export default function ProductPageClient({ product, content }: Props) {

  return (
    <Box sx={{ ...textReset, bgcolor: T.surface, minHeight: "100vh" }}>
      {/* Light info strip (replaces the old scrolling green promo bar): said once, in the HTML once */}
      <Box sx={{ borderBottom: `1px solid ${T.border}`, background: `linear-gradient(180deg, ${BRAND.white} 0%, ${T.greenSoft} 100%)` }}>
        <Container maxWidth="xl" sx={{ px: { xs: 2, md: 4 }, py: 1.5, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 1.5 }}>
          <Box component={Link} href="/quick-order" sx={{ fontSize: "0.9rem", fontWeight: 600, color: T.greenDark, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            ← Quick Order
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {[
              { icon: <LocalShippingOutlinedIcon sx={{ fontSize: 17 }} />, text: "Free UK delivery on orders over £150 + VAT" },
              { icon: <ReceiptLongOutlinedIcon sx={{ fontSize: 17 }} />, text: "Guide prices ex VAT, confirmed on enquiry" },
            ].map((c) => (
              <Box key={c.text} sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 1.25, py: 0.5, borderRadius: 999, bgcolor: BRAND.white, border: `1px solid ${T.border}`, color: T.body, fontSize: "0.8rem", fontWeight: 600, "& svg": { color: T.greenDark } }}>
                {c.icon}
                {c.text}
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 4 }, py: { xs: 3, md: 5 } }}>
        <Box
          sx={{
            ...shopCard,
            p: { xs: 2.5, md: 4 },
            display: "flex",
            gap: { xs: 4, md: 6 },
            flexDirection: { xs: "column", md: "row" },
            alignItems: "flex-start",
          }}
        >
          {/* LEFT — Image */}
          <ProductImageZoom
  imageUrl={product.cloudinaryId}
  alt={`${content.metaTitle.replace(' | Valvenok', '')} - Part ${product.sku}`}
/>

          {/* RIGHT — Details */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box>
              <Typography
                component="h1"
                sx={{
                  fontFamily: '"Barlow Condensed", sans-serif',
                  fontSize: { xs: "26px", md: "32px" },
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.15,
                  color: "text.primary",
                  mb: 1,
                }}
              >
                {product.brand ?? "PANAM"} {product.name}
              </Typography>
              <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 1.25, py: 0.5, mb: 1, borderRadius: 999, bgcolor: T.greenSoft, color: T.greenDark, fontSize: "0.85rem", fontWeight: 700 }}>
                Part Number
                <Box component="span" className="nocap" sx={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace !important", color: T.ink }}>
                  {product.sku}
                </Box>
              </Box>
              {product.catalogueName && (
                <Typography sx={{ fontSize: "14px", color: "text.secondary", mb: 0.5 }}>
                  PANAM catalogue name: {product.catalogueName}
                </Typography>
              )}
            </Box>

            <Divider sx={{ mb: 3 }} />

            {/* Specs Table */}
            {content.specRows.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Typography
                  sx={{
                    fontFamily: '"Barlow Condensed", sans-serif',
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "text.secondary",
                    mb: 1.5,
                  }}
                >
                  Specifications
                </Typography>
                <Box
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: "12px",
                    overflow: "hidden",
                  }}
                >
                  {content.specRows.map(({ label, value }, i, arr) => (
                    <Box
                      key={label}
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "160px 1fr",
                        borderBottom: i < arr.length - 1 ? "1px solid" : "none",
                        borderColor: "divider",
                        bgcolor:
                          i % 2 === 0
                            ? "background.default"
                            : (t) => alpha(t.palette.text.primary, 0.02),
                      }}
                    >
                      <Box
                        sx={{
                          px: 2,
                          py: 1.25,
                          borderRight: "1px solid",
                          borderColor: "divider",
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: '"Barlow Condensed", sans-serif',
                            fontSize: "11px",
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                            color: "text.secondary",
                          }}
                        >
                          {label}
                        </Typography>
                      </Box>
                      <Box sx={{ px: 2, py: 1.25 }}>
                        <Typography
                          sx={{
                            fontFamily: '"Barlow Condensed", sans-serif',
                            fontSize: "13px",
                            fontWeight: 600,
                            color: "text.primary",
                          }}
                        >
                          {value}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            <Divider sx={{ mb: 3 }} />
            <AddToCartSection product={product} />
            <Divider sx={{ mt: 3, mb: 3 }} />

            <Button
              variant="outlined"
              href="/quick-order"
              sx={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 700,
                fontSize: "14px",
                px: 3,
                py: 1.25,
                boxShadow: "none",
                borderRadius: 999,
                borderColor: "divider",
                color: "text.secondary",
                "&:hover": {
                  boxShadow: "none",
                  borderColor: "primary.main",
                  color: "primary.main",
                },
              }}
            >
              ← Back to Quick Order
            </Button>
          </Box>
        </Box>

        {/* ─── NEW: PRODUCT DESCRIPTION ────────────────────────────── */}
              <ProductInfoTabs content={content} />
        {/* ─── END NEW SECTIONS ────────────────────────────────────── */}

        {content.variants.length > 0 && (
          <Box sx={{ mt: 8 }}>
            <Typography sx={{ fontFamily: '"Barlow Condensed", sans-serif', fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "text.secondary", mb: 0.25 }}>
              Same PANAM range
            </Typography>
            <Typography component="h2" sx={{ fontFamily: '"Barlow Condensed", sans-serif', fontSize: "18px", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.04em", color: "text.primary", mb: 2 }}>
              Other sizes and end connections
            </Typography>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: 1.5 }}>
              {content.variants.map((v) => (
                <Box
                  key={v.sku}
                  component={Link}
                  href={v.href}
                  sx={{ display: "block", p: 2, border: "1px solid", borderColor: "divider", borderRadius: "12px", bgcolor: BRAND.white, textDecoration: "none", color: "text.primary", "&:hover": { borderColor: "primary.main" } }}
                >
                  <Box className="nocap" sx={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: "13px", fontWeight: 800, color: "text.primary", textTransform: "none !important" }}>
                    {v.sku}
                  </Box>
                  <Box sx={{ fontSize: "14px", mt: 0.5 }}>{v.label}</Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}

        <RelatedProducts
          currentSku={product.sku}
          category={product.category}
          count={6}
        />
      </Container>
    </Box>
  );
}