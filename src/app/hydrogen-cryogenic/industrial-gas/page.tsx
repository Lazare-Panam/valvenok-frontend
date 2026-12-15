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
import { alpha } from "@mui/material/styles";
import { BRAND } from "@/src/theme/brand";

const YOUNGDO_LOGO =
  "https://pblol2.blob.core.windows.net/valvenok-images/brands/youngdo-logo.png";
const BRAND_GREEN = BRAND.bright;

const IGV_PRODUCT: ProductForRFQ = {
  id: "youngdo-industrial-gas-valves",
  name: "Youngdo Industrial Gas Valves",
  brand: "Youngdo",
  category: "Industrial Gas Valves",
  categoryId: "industrial-gas",
  subCategory: "Industrial Gas Valves",
  thumbnail:
    "https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YOC-2820.png",
  description:
    "Youngdo industrial gas cylinder valves — cylinder, non-return (RPV), acetylene, chlorine / ammonia, tube trailer and piping valves. Design standards and certification vary by model.",
  keySpecs: [
    { label: "Max Working Pressure", value: "250 bar (25 MPa)" },
    { label: "Certifications", value: "KGS, KS (varies by model)" },
    { label: "Types", value: "Cylinder, RPV, Acetylene, Chlorine / Ammonia, Tube Trailer, Piping" },
    { label: "Service", value: "Industrial Gas Cylinder & Distribution" },
  ],
  variantInfo: { count: 75, sizeRange: "Up to 250 bar (25 MPa)" },
};

const TECH_SPECS = [
  { label: "Cylinder Valves (KGS / KS)", value: "118 – 196 bar (11.8 – 19.6 MPa), W28 or NGT inlet" },
  { label: "Cylinder Valves (BS 341, DIN 477, UNI 11144)", value: "123 – 250 bar (12.3 – 25 MPa)" },
  { label: "Cylinder Valves (CGA Outlets)", value: "124 – 165 bar (1,800 – 2,400 psi)" },
  { label: "Non-Return / RPV Valves", value: "118 – 200 bar (11.76 – 20 MPa), ISO 15996 listed" },
  { label: "Acetylene Valves", value: "29 – 34.5 bar (2.9 MPa / 420 – 500 psi)" },
  { label: "Chlorine / Ammonia Valves", value: "13 – 17.6 bar (1.3 – 1.76 MPa); 34.5 bar (500 psi) on CGA 820 models" },
  { label: "Tube Trailer Valves", value: "172 – 250 bar (17.2 – 25 MPa)" },
  { label: "Piping Connection Valves", value: "147 – 196 bar (14.7 – 19.6 MPa)" },
  {
    label: "Inlet Threads",
    value: "Taper: 3/8-18, 3/4-14 and 1\"-11 1/2 NGT, 25E (W28.8), BS 341 1\". Parallel: 1.125-12 and 0.750-16 UNF. Korean W22, W28 and W39, PF 3/4",
  },
  {
    label: "Outlet Standards",
    value: "CGA 200, 320, 326, 350, 510, 520, 540, 580, 820 · BS 341 No.2, 3, 4, 8 · DIN 477 No.9 · UNI 11144 No.2 · Korean W22 / W23 / W26",
  },
];

const GUIDE = [
  {
    letter: "1",
    title: "Start With the Gas and the Outlet Standard",
    body: "Outlet connections differ from gas to gas on purpose, so a regulator for one gas cannot be fitted to a cylinder of another. The outlet is set by the market's standard: CGA numbers in North America, BS 341 numbers in the UK, DIN 477 in Germany, UNI 11144 in Italy. Tell us the gas and the market and we will match the outlet; the number for each gas is fixed by that standard, not chosen by the valve maker.",
  },
  {
    letter: "2",
    title: "Match the Cylinder Inlet Thread",
    body: "The inlet must match the cylinder neck. NGT (US) and 25E (W28.8, the European ISO 11363 neck) are taper threads; UNF is a parallel thread, usually sealed with an O-ring; BS 341 1\" is the UK taper neck. Youngdo's catalogue groups (\"Tapered\" and \"Unified\" inlet threads) don't match every model's inlet, so the model table filters by the actual inlet thread.",
  },
  {
    letter: "3",
    title: "Check the Working Pressure Against the Cylinder",
    body: "The valve's working pressure must be at least the cylinder's service pressure. This range lists up to 196 bar on KGS cylinder valves, 200 bar on BS 341 No.3 / No.4 and DIN 477 No.9 models, and 250 bar on NH-02BBN(III) and the tube trailer valves. Only NH-02BBN(III) is listed high enough for 230 bar cylinders, and no model is listed for 300 bar.",
  },
  {
    letter: "4",
    title: "Residual Pressure (RPV) and Non-Return Valves",
    body: "A residual pressure valve keeps a small positive pressure in the cylinder when it is emptied, so air and moisture cannot get back in, and a non-return function stops backflow from the process. ISO 15996 covers residual pressure valves on cylinder valves. The RP1 and HR series list ISO 15996.",
  },
  {
    letter: "5",
    title: "Acetylene, Chlorine and Ammonia",
    body: "These gases have their own valves. The YAC acetylene valves use CGA 200, 510 or 520 outlets or a Korean W22.5 LH outlet at 29 – 34.5 bar. YCL and YMC valves for chlorine and ammonia use a CGA 820 outlet or Korean W26 / W22 outlets, with fusible elements on some models.",
  },
  {
    letter: "6",
    title: "UK and EU Cylinders",
    body: "Valves on cylinders filled or transported in the UK or EU normally need ISO 10297 conformity and π marking under TPED (or the GB equivalent). Some models list ISO 10297 or BS 341 as design standards, but π marking isn't stated in the catalogue for any model. The KGS / KS models are certified for Korea. Ask us to confirm before ordering for UK or EU use.",
  },
];

const TRUST_POINTS = [
  { value: "250 bar", label: "Max Working Pressure" },
  { value: "75 Models", label: "In the Model Table" },
  { value: "BS 341 · ISO 10297", label: "Design Standards (selected models)" },
  { value: "KGS · KS", label: "Korean Certification (by model)" },
];

const CERTIFICATIONS = [
  "KGS · KS by model",
  "CGA connections by model",
  "BS 341 outlets",
  "ISO 10297 (selected)",
  "DIN477",
  "UNI 11144",
];

export default function IndustrialGasValvesPage() {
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
                  src="https://pblol2.blob.core.windows.net/valvenok-images/products/cryogenic/YOC-2820.png"
                  alt="Youngdo Industrial Gas Valves"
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
                Industrial Gas Valves
              </Typography>

              <Typography
                variant="h1"
                sx={{ fontWeight: 800, mt: 1, mb: 1, lineHeight: 1.2 }}
              >
                Industrial Gas Cylinder Valves
              </Typography>
              <Typography
                variant="h6"
                sx={{ color: "text.secondary", fontWeight: 400, mb: 3 }}
              >
                How to Choose: Outlet Standard, Inlet Thread, Pressure
              </Typography>

              <Typography
                variant="body1"
                sx={{ color: "text.secondary", mb: 3, lineHeight: 1.8 }}
              >
                Youngdo industrial gas cylinder valves: cylinder, non-return
                (RPV), acetylene, chlorine / ammonia, tube trailer and piping
                valves, 75 models to 250 bar. This page explains how to choose
                one; the model table lists every model with its outlet standard,
                inlet thread and pressure.
              </Typography>

              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 4 }}>
                {CERTIFICATIONS.map((c) => (
                  <Chip
                    key={c}
                    label={c}
                    size="small"
                    sx={{
                      bgcolor: alpha(BRAND_GREEN, 0.1),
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
                  { label: "Max Working Pressure", value: "250 bar (25 MPa)" },
                  { label: "Models", value: "75 (6 Types)" },
                  { label: "Outlet Standards", value: "CGA · BS 341 · DIN 477 · UNI" },
                  { label: "Certification", value: "KGS · KS (by model)" },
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
                  href="/hydrogen-cryogenic/industrial-gas/products"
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
                  View All 75 Models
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
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 6 }}>
            Range at a Glance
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
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 6 }}>
            How to Choose an Industrial Gas Valve
          </Typography>
          <Grid container spacing={3}>
            {GUIDE.map(({ letter, title, body }) => (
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

      <TrustStrip points={TRUST_POINTS} />
      <RFQModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        product={IGV_PRODUCT}
      />
    </>
  );
}
