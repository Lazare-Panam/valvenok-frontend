"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";
import TrustStrip from "@/src/app/Common/Products_Page/TrustStrip";
import RFQModal from "@/src/app/Common/RFQCard/RFQModal";
import { ProductForRFQ } from "@/src/app/Common/RFQCard/RequestForQuoteCard";
import { BRAND } from "@/src/theme/brand";
import LPGTable from "./LPGTable";

const YOUNGDO_LOGO =
  "https://pblol2.blob.core.windows.net/valvenok-images/brands/youngdo-logo.png";
const BRAND_GREEN = BRAND.bright;

const LPG_PRODUCT: ProductForRFQ = {
  id: "youngdo-lpg-valves",
  name: "Youngdo LPG Cylinder Valves",
  brand: "Youngdo",
  category: "LPG Valves",
  categoryId: "lpg",
  subCategory: "LPG Cylinder Valves",
  thumbnail:
    "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2821.png",
  description:
    "Youngdo LPG cylinder valves — cylinder series, OPD overfilling prevention devices and piping connection valves. Approvals (KGS, KS, UL 2227) vary by model; UK / EU conformity to be confirmed on request.",
  keySpecs: [
    { label: "Working Pressure", value: "Up to 23.5 bar (2.35 MPa)" },
    { label: "Spring Working Pressure", value: "Up to 24.3 bar (2.43 MPa)" },
    { label: "Approvals", value: "KGS, KS, UL 2227 (varies by model)" },
    { label: "Series", value: "YLC, LP, MT, YBC, OPD, YLG, YPC" },
    { label: "Service", value: "LPG Cylinder & Distribution" },
  ],
  variantInfo: { count: 20, sizeRange: "7–23.5 bar (0.7–2.35 MPa)" },
};

const TECH_SPECS = [
  { label: "Cylinder Valve Working Pressure", value: "7 – 18.3 bar (0.7 – 1.83 MPa); 17.2 bar (250 psi) on CGA 510 models" },
  { label: "OPD Working Pressure", value: "17.2 bar (250 psi), OPD-3000" },
  { label: "Piping Valve Working Pressure", value: "23.5 bar (2.35 MPa), YLG series" },
  {
    label: "Inlet Thread Options",
    value: "W28-14th, W20-14th, 3/4-14 NGT, 1\"-11 1/2 NGT, PT1/8-25th, PT1/2-14th, PT1/4-19th",
  },
  {
    label: "Outlet Thread Options",
    value:
      "W22.5-14th-LH, CGA 510 (0.885-14 NGO LH), CGA 791 (1312 ACME RH), PT1/8-28th, PT1/2-14th, PT1/4-19th, Quick-ON Type",
  },
  { label: "Fuse Metal Temperature", value: "97.8°C – 105.7°C (where fitted)" },
  {
    label: "Spring Working Pressure",
    value: "20.3 – 24.3 bar (2.03 – 2.43 MPa; 2.04 on YLC-2820(C)) on YLC W28 models; 19.6 – 23.5 bar (1.96 – 2.35 MPa) on YLC-2021 and LP-2010",
  },
  { label: "OPD / CGA Model Spring Pressure", value: "25.9 bar (375 psi)" },
  { label: "Standards", value: "KS B 6212, KGS AA312, KGS AA335, CGA V-1 (connections), UL 2227" },
  { label: "Approvals Listed", value: "KGS, KS, UL (varies by model)" },
  { label: "UK / EU Conformity", value: "Not listed in the catalogue — confirm on request" },
  {
    label: "Total Models",
    value: "20 Models — YLC, LP, MT, YBC, OPD (incl. Y2700, Y1800), YLG, YPC Series",
  },
];

const FEATURES = [
  {
    letter: "A",
    title: "LPG Cylinder Service",
    body: "Designed specifically for LPG cylinder applications with wide inlet and outlet thread compatibility.",
  },
  {
    letter: "B",
    title: "KGS & KS Models",
    body: "KGS certification on selected cylinder and piping valves, and KS on selected YLC models, to KS B 6212, KGS AA312 and KGS AA335. Certification varies by model — see the product table.",
  },
  {
    letter: "C",
    title: "OPD Safety Devices",
    body: "Overfilling Prevention Devices (OPD) with spring working pressure of 25.9 bar (375 psi) for safe LPG filling operations.",
  },
  {
    letter: "D",
    title: "CGA 510 Outlet Models",
    body: "Selected YLC and MT cylinder valves have a CGA 510 outlet to CGA V-1 (the connection standard) for North American cylinders.",
  },
  {
    letter: "E",
    title: "UL 2227 Listed OPDs",
    body: "UL listing on the OPD-3000 and Y2700 overfilling prevention devices (UL 2227, overfilling prevention devices) for the North American market.",
  },
  {
    letter: "F",
    title: "Piping Connection Range",
    body: "YLG series piping connection valves rated to 23.5 bar (2.35 MPa) for LPG distribution pipeline service.",
  },
  {
    letter: "G",
    title: "Wide Thread Range",
    body: "Multiple inlet and outlet thread configurations covering W28, W20, W22.5, PT and NGT standards.",
  },
  {
    letter: "H",
    title: "Fuse Metal Safety",
    body: "Fuse metal temperature safety devices at 97.8°C–105.7°C for automatic pressure relief on overheat.",
  },
  {
    letter: "I",
    title: "Quick-Connect Options",
    body: "YBC series quick-on-type outlet connections for fast and safe cylinder attachment.",
  },
];

const TRUST_POINTS = [
  { value: "24.3 bar", label: "Max Spring Working Pressure" },
  { value: "KGS · KS", label: "Korean Approvals (by model)" },
  { value: "UL 2227", label: "OPD Listing (OPD-3000, Y2700)" },
  { value: "20 Models", label: "7 Series" },
];

const GUIDE = [
  {
    title: "Cylinder Valve or Piping Valve?",
    body: "A cylinder valve screws into the cylinder neck (W28, W20 or NGT inlet) and carries the cylinder's safety devices. A piping valve (YLG, YPC) sits in the distribution pipework after the regulator or manifold, so it is chosen by pipe thread (PT) and line pressure, 23.5 bar (2.35 MPa) on the YLG series.",
  },
  {
    title: "When Is an OPD Needed?",
    body: "In the US, NFPA 58 requires an overfilling prevention device on cylinders of 4 to 40 lb (about 1.8 to 18 kg) propane capacity, with limited exemptions. The OPD stops filling when the liquid reaches 80% of the cylinder's capacity. OPD-3000 has a CGA 791 (1312 ACME) outlet; Y2700 and Y1800 are OPD units. UK and EU cylinders follow different rules, so ask us first.",
  },
  {
    title: "Relief Valve or Fusible Element?",
    body: "A spring-loaded relief valve opens when cylinder pressure reaches its set point and reseats when pressure falls, so it can act repeatedly. A fusible (fuse metal) element melts at a fixed temperature, here 97.8°C to 105.7°C, and releases the contents for good; it is there for heat from a fire, and the valve must be replaced once it has operated.",
  },
  {
    title: "UK and EU Cylinders",
    body: "Valves for LPG cylinders filled or transported in the UK or EU normally need EN ISO 14245 or EN ISO 15995 conformity and π marking under TPED (or the GB equivalent). None of these Youngdo models lists that in the catalogue. Tell us the cylinder and market and we will confirm with Youngdo before you order.",
  },
];

const CERTIFICATIONS = [
  "KGS",
  "KS",
  "UL 2227 (OPD)",
  "CGA 510 / CGA 791 Outlets",
  "KS B 6212",
  "KGS AA312",
];

export default function LPGValvesPage() {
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
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  borderRadius: 3,
                  overflow: "hidden",
                  bgcolor: "#f0f4ef",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  aspectRatio: "4/3",
                }}
              >
                <Box
                  component="img"
                  src="https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YLC-2821.png"
                  alt="Youngdo LPG Cylinder Valves"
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
                  bgcolor: "#fff",
                  border: "1px solid #E5EBE6",
                  px: 2,
                  py: 1,
                  mb: 3,
                  borderRadius: 1,
                }}
              >
                <Box
                  component="img"
                  src={YOUNGDO_LOGO}
                  alt="Youngdo"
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
                LPG Valves / Cylinder Valves
              </Typography>

              <Typography
                variant="h1"
                sx={{ fontWeight: 800, mt: 1, mb: 1, lineHeight: 1.2 }}
              >
                LPG Cylinder Valves
              </Typography>
              <Typography
                variant="h6"
                sx={{ color: "text.secondary", fontWeight: 400, mb: 3 }}
              >
                Cylinder, OPD & Piping Connection Valves
              </Typography>

              <Typography
                variant="body1"
                sx={{ color: "text.secondary", mb: 3, lineHeight: 1.8 }}
              >
                Youngdo LPG cylinder valves, overfilling prevention devices and
                piping connection valves: 20 models across the YLC, LP, MT, YBC,
                OPD, YLG and YPC series. Approvals listed are Korean (KGS, KS)
                or North American (CGA connections, UL 2227) and vary by model.
                For UK or EU cylinders, ask us to confirm conformity first.
              </Typography>

              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 4 }}>
                {CERTIFICATIONS.map((c) => (
                  <Chip
                    key={c}
                    label={c}
                    size="small"
                    sx={{
                      bgcolor: BRAND_GREEN,
                      color: "text.primary",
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
                  { label: "Spring Working Pressure", value: "Up to 24.3 bar (2.43 MPa)" },
                  { label: "Models", value: "20 (7 Series)" },
                  { label: "Approvals", value: "KGS · KS · UL 2227 (by model)" },
                  { label: "Service", value: "LPG Cylinder & Distribution" },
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
                  href="/hydrogen-cryogenic/lpg/products"
                  sx={{
                    borderRadius: 0,
                    fontWeight: 800,
                    py: 1.75,
                    fontSize: "1rem",
                    boxShadow: "none",
                    borderColor: BRAND_GREEN,
                    color: BRAND_GREEN,
                    "&:hover": {
                      borderColor: "primary.main",
                      color: "primary.main",
                      boxShadow: "none",
                    },
                  }}
                >
                  View Model List
                </Button>
                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  startIcon={<ContactSupportIcon />}
                  onClick={() => setModalOpen(true)}
                  sx={{
                    borderRadius: 0,
                    fontWeight: 800,
                    py: 1.75,
                    fontSize: "1rem",
                    boxShadow: "none",
                    bgcolor: BRAND_GREEN,
                    "&:hover": { bgcolor: BRAND.accent, boxShadow: "none" },
                  }}
                >
                  Request a Quote
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Divider />

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
        <Container maxWidth="lg">
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 6, color: BRAND.ink }}>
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
        </Container>
      </Box>

      <Divider />

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.default" }}>
        <Container maxWidth="lg">
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 6, color: BRAND.ink }}>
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
                      bgcolor: BRAND_GREEN,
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
        </Container>
      </Box>

      <Divider />

      <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: "#fff" }}>
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{ fontSize: { xs: "1.6rem", md: "2rem" }, fontWeight: 800, mb: 1, color: BRAND.ink }}>
            Choosing an LPG Valve
          </Typography>
          <Typography variant="body1" sx={{ color: BRAND.body, mb: 4, maxWidth: 760 }}>
            Four questions that settle most enquiries before you look at the model table.
          </Typography>
          <Grid container spacing={3}>
            {GUIDE.map(({ title, body }) => (
              <Grid size={{ xs: 12, md: 6 }} key={title}>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, height: "100%" }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: BRAND.ink }}>{title}</Typography>
                  <Typography variant="body2" sx={{ color: BRAND.body, lineHeight: 1.7 }}>{body}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Divider />

      <Box id="models" sx={{ py: { xs: 8, md: 10 }, bgcolor: "background.default" }}>
        <Container maxWidth="xl">
          <Typography variant="h2" sx={{ fontSize: { xs: "1.6rem", md: "2rem" }, fontWeight: 800, mb: 1, color: BRAND.ink }}>
            All 20 Youngdo LPG Models
          </Typography>
          <Typography variant="body1" sx={{ color: BRAND.body, mb: 3, maxWidth: 760 }}>
            Pressures in bar, with the catalogue figure in brackets. Click a row for full specifications.
          </Typography>
          <LPGTable />
        </Container>
      </Box>

      <TrustStrip points={TRUST_POINTS} />
      <RFQModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        product={LPG_PRODUCT}
      />
    </>
  );
}
