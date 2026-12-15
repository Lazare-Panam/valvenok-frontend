"use client";

import { useState } from "react";
import { PageContainer } from "@/src/components/ui";
import { UI } from "@/src/theme/brand";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";
import RFQModal from "@/src/app/Common/RFQCard/RFQModal";
import { ProductForRFQ } from "@/src/app/Common/RFQCard/RequestForQuoteCard";
import { GroupSiteLinks, groupSitesIn } from "@/src/app/Common/GroupVisitLinks";

const HIFLUX_LOGO =
  "https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png";
// Site theme (15 Dec 2026): deep action green for buttons and badges, not the bright logo green
const ACCENT = UI.action;

const HIFLUX_PRODUCT: ProductForRFQ = {
  id: "hiflux-high-pressure-fittings",
  name: "Hiflux High Pressure Fittings & Accessories",
  brand: "Hiflux",
  category: "High Pressure Fittings",
  categoryId: "high-pressure-fittings",
  subCategory: "Fittings, Accessories, Manifold Blocks, Tube Caps",
  thumbnail:
    "https://pblol2.blob.core.windows.net/hiflux/updated%20images/images/rf.jpeg",
  description:
    "Hiflux high pressure fittings, accessories, manifold blocks, tube caps and thread lubricant rated up to 150,000 psi for industrial, hydrogen and wellhead applications.",
  keySpecs: [
    { label: "Max Pressure", value: "10,342 bar (150,000 psi)" },
    { label: "Certifications", value: "Certificates on request" },
    {
      label: "Types",
      value: "Fittings, Accessories, Manifold Blocks, Tube Caps, Lubricant",
    },
    { label: "Service", value: "Industrial, Hydrogen, Wellhead" },
  ],
  variantInfo: { count: 27, sizeRange: "15,000–150,000 psi" },
};

const TECH_SPECS = [
  {
    label: "Max Working Pressure",
    value: "10,342 bar (150,000 psi), ultra high pressure fittings",
  },
  { label: "Lowest Class", value: "1,034 bar (15,000 psi)" },
  { label: "Reducing Fitting Range", value: "1,379 – 4,137 bar (20,000 – 60,000 psi)" },
  { label: "Standard Fitting Range", value: "1,034 – 10,342 bar (15,000 – 150,000 psi)" },
  { label: "Fitting Accessory Range", value: "1,034 – 10,342 bar (15,000 – 150,000 psi)" },
  { label: "Manifold Block Range", value: "1,034 – 4,137 bar (15,000 – 60,000 psi)" },
  { label: "Tube Cap Range", value: "1,034 – 4,137 bar (15,000 – 60,000 psi)" },
  { label: "Connection Types", value: "Cone and thread (UNF), NPT female, PT female (= BSPT / Rc)" },
  {
    label: "Anti-Vibration Options",
    value: "Available at 1,379 and 4,137 bar (20,000 and 60,000 psi)",
  },
  { label: "Thread Lubricant", value: "Oil Based — Blue Lube" },
  { label: "Certifications", value: "Varies by product; certificates on request" },
  { label: "Range", value: "27 product lines across 5 types" },
];

const FEATURES = [
  {
    letter: "A",
    title: "Ultra High Pressure Fittings",
    body: "Standard and reducing fittings rated to 150,000 psi for the most extreme research, test and industrial applications.",
  },
  {
    letter: "B",
    title: "Reducing Fittings",
    body: "High pressure reducing fittings at 20,000 and 60,000 psi for joining two different tube sizes.",
  },
  {
    letter: "C",
    title: "PT & NPT Female Options",
    body: "Standard fittings with PT female (= BSPT / Rc) or NPT female ports, for joining to standard pipe threads.",
  },
  {
    letter: "D",
    title: "Anti-Vibration Accessories",
    body: "Fitting accessories with anti-vibration design at 20,000 and 60,000 psi for dynamic environments.",
  },
  {
    letter: "E",
    title: "Manifold Blocks",
    body: "Multi-port manifold blocks from 15,000 to 60,000 psi in PT female, NPT female and UNF configurations.",
  },
  {
    letter: "F",
    title: "Tube Caps",
    body: "High, medium and low pressure tube caps for sealing lines at 15,000, 20,000 and 60,000 psi.",
  },
  {
    letter: "G",
    title: "Blue Lube Thread Lubricant",
    body: "Oil-based thread lubricant designed for high pressure fittings — prevents galling and seizing on assembly.",
  },
  {
    letter: "H",
    title: "Hydrogen Service",
    body: "Fittings and accessories for hydrogen service infrastructure — please confirm suitability for your specific item and conditions when requesting a quote.",
  },
  {
    letter: "I",
    title: "Certificates on Request",
    body: "Certification varies by product. For UK and EU use, small-bore piping parts normally fall under sound engineering practice (PED Article 4(3)); confirm the classification for your system.",
  },
  {
    letter: "J",
    title: "Wellhead & Industrial",
    body: "Designed for upstream wellhead, industrial high pressure and research test applications.",
  },
  {
    letter: "K",
    title: "Wide Pressure Coverage",
    body: "Products spanning 15,000 to 150,000 psi covering low, medium, high and ultra high pressure systems.",
  },
  {
    letter: "L",
    title: "27 Product Range",
    body: "Fittings, accessories, manifold blocks, tube caps and thread lubricant for cone and thread systems.",
  },
];

const CERTIFICATIONS = [
  "Up to 10,342 bar (150,000 psi)",
  "Cone & Thread",
  "27 Product Lines",
];

export default function HifluxFittingsPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Box
        sx={{
          bgcolor: "background.default",
          pt: { xs: 6, md: 10 },
          pb: { xs: 6, md: 8 },
        }}
      >
        <PageContainer>
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  borderRadius: 3,
                  overflow: "hidden",
                  bgcolor: UI.surface,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  aspectRatio: "4/3",
                }}
              >
                <Box
                  component="img"
                  src="https://pblol2.blob.core.windows.net/hiflux/updated%20images/images/rf.jpeg"
                  alt="Hiflux High Pressure Fittings"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    p: 3,
                  }}
                />
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  bgcolor: ACCENT,
                  px: 2,
                  py: 1,
                  mb: 3,
                  borderRadius: 1,
                }}
              >
                <Box
                  component="img"
                  src={HIFLUX_LOGO}
                  alt="Hiflux"
                  sx={{ maxHeight: 32, maxWidth: 130, objectFit: "contain" }}
                />
              </Box>

              <Typography
                variant="overline"
                sx={{
                  color: "primary.dark",
                  fontWeight: 700,
                  letterSpacing: 2,
                  display: "block",
                }}
              >
                High Pressure Fittings & Accessories
              </Typography>

              <Typography
                variant="h1"
                sx={{ fontWeight: 800, mt: 1, mb: 1, lineHeight: 1.2 }}
              >
                High Pressure Fittings
              </Typography>
              <Typography
                variant="h6"
                sx={{ color: "text.secondary", fontWeight: 400, mb: 3 }}
              >
                Fittings, Accessories, Manifold Blocks, Tube Caps & Lubricant
              </Typography>

              <Typography
                variant="body1"
                sx={{ color: "text.secondary", mb: 3, lineHeight: 1.8 }}
              >
                Hiflux high pressure fittings and accessories rated up to
                10,342 bar (150,000 psi): 27 product lines across fittings,
                accessories, manifold blocks, tube caps and thread lubricant.
                Hiflux describes the range for industrial, hydrogen and
                wellhead service; confirm the rating and certificates for your
                item when requesting a quote.
              </Typography>
              <GroupSiteLinks variant="inline" sites={groupSitesIn("Hiflux")} />

              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 4 }}>
                {CERTIFICATIONS.map((c) => (
                  <Chip
                    key={c}
                    label={c}
                    size="small"
                    sx={{
                      bgcolor: ACCENT,
                      color: "#fff",
                      fontWeight: 600,
                      fontSize: "0.7rem",
                    }}
                  />
                ))}
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 2,
                  mb: 4,
                }}
              >
                {[
                  { label: "Max Pressure", value: "10,342 bar (150,000 psi)" },
                  { label: "Products", value: "27 Items" },
                  { label: "Certifications", value: "On request, by product" },
                  { label: "Service", value: "Industrial · H₂ · Wellhead" },
                ].map(({ label, value }) => (
                  <Box key={label}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "text.secondary",
                        textTransform: "uppercase",
                        letterSpacing: 1,
                      }}
                    >
                      {label}
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 700 }}>
                      {value}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Box sx={{ display: "flex", gap: 2 }}>
                <Button
                  variant="outlined"
                  size="large"
                  fullWidth
                  href="/hydrogen-cryogenic/fittings/products"
                  sx={{
                    fontWeight: 700,
                    py: 1.75,
                    fontSize: "1rem",
                    boxShadow: "none",
                    borderColor: ACCENT,
                    color: ACCENT,
                    "&:hover": {
                      borderColor: UI.actionHover,
                      color: UI.actionHover,
                      boxShadow: "none",
                    },
                  }}
                >
                  View All Products
                </Button>
                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  startIcon={<ContactSupportIcon />}
                  onClick={() => setModalOpen(true)}
                  sx={{
                    fontWeight: 700,
                    py: 1.75,
                    fontSize: "1rem",
                    boxShadow: "none",
                    bgcolor: ACCENT,
                    "&:hover": { bgcolor: UI.actionHover, boxShadow: "none" },
                  }}
                >
                  Request a Quote
                </Button>
              </Box>
            </Grid>
          </Grid>
        </PageContainer>
      </Box>

      <Divider />

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
        <PageContainer>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 6 }}>
            Technical Specifications
          </Typography>
          <Grid container spacing={2}>
            {TECH_SPECS.map(({ label, value }) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={label}>
                <Paper
                  variant="outlined"
                  sx={{ p: 3, borderRadius: 2, height: "100%" }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: "text.secondary",
                      textTransform: "uppercase",
                      letterSpacing: 1.5,
                    }}
                  >
                    {label}
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 700, mt: 0.5 }}>
                    {value}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </PageContainer>
      </Box>

      <Divider />

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.default" }}>
        <PageContainer>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 6 }}>
            Key Features
          </Typography>
          <Grid container spacing={3}>
            {FEATURES.map(({ letter, title, body }) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={letter}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 3,
                    borderRadius: 2,
                    height: "100%",
                    display: "flex",
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      flexShrink: 0,
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      bgcolor: ACCENT,
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {letter}
                  </Box>
                  <Box>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 700, mb: 0.5 }}
                    >
                      {title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary", lineHeight: 1.6 }}
                    >
                      {body}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </PageContainer>
      </Box>

      <RFQModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        product={HIFLUX_PRODUCT}
      />
    </>
  );
}
