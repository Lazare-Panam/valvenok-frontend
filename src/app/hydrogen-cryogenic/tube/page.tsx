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
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";
import RFQModal from "@/src/app/Common/RFQCard/RFQModal";
import { ProductForRFQ } from "@/src/app/Common/RFQCard/RequestForQuoteCard";
import { GroupSiteLinks, groupSitesIn } from "@/src/app/Common/GroupVisitLinks";

const HIFLUX_LOGO =
  "https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png";
// Site theme (15 Dec 2026): deep action green for buttons and badges, not the bright logo green
const ACCENT = UI.action;
const TUBE_IMAGE =
  "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube.png";

const HIFLUX_PRODUCT: ProductForRFQ = {
  id: "hiflux-high-pressure-tubing",
  name: "Hiflux High Pressure Tubing & Tooling",
  brand: "Hiflux",
  category: "High Pressure Tubing & Tooling",
  categoryId: "high-pressure-tubing",
  subCategory: "Tubes, Nipples, Tooling Sets, Tube Supports",
  thumbnail: TUBE_IMAGE,
  description:
    "Hiflux 316 stainless steel high pressure tube, 1/8\" to 1\" OD, rated 793 to 6,895 bar (11,500 to 100,000 psi), with coned and threaded nipples, tooling sets and tube supports. Certification varies by product.",
  keySpecs: [
    { label: "Max Pressure", value: "6,895 bar (100,000 psi)" },
    { label: "Tube Sizes", value: "1/8\" to 1\" OD" },
    { label: "Types", value: "Tube, Nipple, Tooling Set, Tube Support" },
    { label: "System", value: "Cone & thread high pressure" },
  ],
  variantInfo: { count: 99, sizeRange: "1/8\" to 1\" OD" },
};

// Figures from Hiflux UK (hiflux.uk.com/products/high-pressure-tubing, read 15 Dec 2026),
// which takes them from the HIFLUX catalogue. One data source for both sites.
const TECH_SPECS = [
  { label: "Tube Rating", value: "793 – 6,895 bar (11,500 – 100,000 psi)" },
  { label: "Nipple Rating", value: "1,379 – 4,137 bar (20,000 – 60,000 psi)" },
  { label: "Tube Sizes (OD)", value: "1/8\" to 1\" tube; nipples 1/4\" to 9/16\"" },
  { label: "Material", value: "Cold-worked 316 stainless steel" },
  { label: "Tube Lengths", value: "3, 4 or 6 m plain tube; nipples 2.75\" to 12\"" },
  {
    label: "Tooling Sets",
    value: "Coning, threading and reseating tools, HSS dies, spare cutters and collets, guide bushings",
  },
  { label: "Tube Supports", value: "1, 2 and 3 line; 316 stainless steel with polymer insert" },
  { label: "Range", value: "99 models: 17 tube, 66 nipples, 6 tooling, 10 supports" },
  {
    label: "Certifications",
    value: "Manufacturer ISO 9001; product certificates on request",
  },
];

// Pressure classes for tube, in bar first.
const PRESSURE_CLASSES = [
  { name: "Medium pressure", bar: "1,379 bar", psi: "20,000 psi" },
  { name: "High pressure", bar: "2,068 bar", psi: "30,000 psi" },
  { name: "High pressure", bar: "4,137 bar", psi: "60,000 psi" },
  { name: "Ultra high pressure", bar: "6,895 bar", psi: "100,000 psi" },
];

// OD × ID and minimum bend radius, HIFLUX catalogue (as shown on Hiflux UK).
const TUBE_TABLE = [
  { tube: '1/4"', odId: "6.35 × 2.77 mm", rating: "1,379 bar (20,000 psi)", radius: '1.25" (31.8 mm)' },
  { tube: '3/8"', odId: "9.53 × 5.16 mm", rating: "1,379 bar (20,000 psi)", radius: '1.75" (44.5 mm)' },
  { tube: '9/16"', odId: "14.29 × 7.92 mm", rating: "1,379 bar (20,000 psi)", radius: '2.63" (66.8 mm)' },
  { tube: '3/4"', odId: "19.05 × 11.13 mm", rating: "1,379 bar (20,000 psi)", radius: '3.50" (88.9 mm)' },
  { tube: '1"', odId: "25.4 × 14.27 mm", rating: "1,379 bar (20,000 psi)", radius: '4.63" (117.6 mm)' },
  { tube: '1"', odId: "25.4 × 11.13 mm", rating: "2,068 bar (30,000 psi)", radius: '4.63" (117.6 mm)' },
  { tube: '1/4"', odId: "6.35 × 2.11 mm", rating: "4,137 bar (60,000 psi)", radius: '1.25" (31.8 mm)' },
  { tube: '3/8"', odId: "9.53 × 3.18 mm", rating: "4,137 bar (60,000 psi)", radius: '1.75" (44.5 mm)' },
  { tube: '9/16"', odId: "14.29 × 4.78 mm", rating: "4,137 bar (60,000 psi)", radius: '2.63" (66.8 mm)' },
];

// Ports that share a thread but belong to different pressure classes (HIFLUX port table).
const SHARED_THREADS = [
  { thread: '9/16"-18 UNF', ports: 'H2006 (3/8" tube, 1,379 bar) · H6004 (1/4" tube, 4,137 bar) · H10004 (1/4" tube, 6,895 bar)' },
  { thread: '1-1/8"-12 UNF', ports: 'H6009 (9/16" tube, 4,137 bar) · H10009 (9/16" tube, 6,895 bar)' },
  { thread: '13/16"-16 UN', ports: 'H1008 (1/2" tube, 690 bar) · H2009 (9/16" tube, 1,379 bar)' },
  { thread: '1-3/8"-12 UNF', ports: 'H2016 (1" tube, 1,379 bar) · H3016 (1" tube, 2,068 bar)' },
];

const FEATURES = [
  {
    letter: "A",
    title: "Tube or Nipple?",
    body: "Plain tube comes in 3, 4 or 6 m lengths and is coned and threaded on site with a tooling set. Nipples arrive coned and threaded at both ends in the length you order. New to cone and thread? Start with nipples.",
  },
  {
    letter: "B",
    title: "Match by Port Code, Not Thread",
    body: "Some ports share a thread across pressure classes (e.g. 9/16\"-18 UNF on H2006, H6004 and H10004). A part that screws in is not proof it is rated for the line: order by port code, which is in every part number.",
  },
  {
    letter: "C",
    title: "Respect the Bend Radius",
    body: "Bend tube to at least the minimum radius in the table above, measured to the tube centre line. Tighter bends work-harden the tube; where the route will not allow it, use a fitting.",
  },
  {
    letter: "D",
    title: "Coning & Threading Tools",
    body: "Coning and threading tool sets for 1/4\" to 9/16\" tube at 1,379 and 4,137 bar (20,000 and 60,000 psi), with HSS dies, guide bushings, spare cutters and collets.",
  },
  {
    letter: "E",
    title: "Reseating Tool",
    body: "Restores a damaged cone seat in a fitting or valve body on site, so the part can be reused instead of replaced.",
  },
  {
    letter: "F",
    title: "1, 2 & 3 Line Tube Supports",
    body: "316 stainless steel clamps with a polymer insert hold one, two or three runs of 1/4\" to 9/16\" tube to the frame and cut vibration at the joints.",
  },
];

const CERTIFICATIONS = [
  "Up to 6,895 bar (100,000 psi)",
  "Cone & Thread",
  "1/8\" to 1\" OD",
];

export default function HifluxTubingPage() {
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
                  src={TUBE_IMAGE}
                  alt="Hiflux High Pressure Tubing"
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
                High Pressure Tubing & Tooling
              </Typography>

              <Typography
                variant="h1"
                sx={{ fontWeight: 800, mt: 1, mb: 1, lineHeight: 1.2 }}
              >
                High Pressure Tubing
              </Typography>
              <Typography
                variant="h6"
                sx={{ color: "text.secondary", fontWeight: 400, mb: 3 }}
              >
                Tubes, Nipples, Tooling Sets & Tube Supports
              </Typography>

              <Typography
                variant="body1"
                sx={{ color: "text.secondary", mb: 3, lineHeight: 1.8 }}
              >
                Hiflux cold-worked 316 stainless steel tube from 1/8&quot; to 1&quot; OD,
                rated 793 to 6,895 bar (11,500 to 100,000 psi), and coned and
                threaded nipples from 1,379 to 4,137 bar (20,000 to 60,000 psi).
                Add coning, threading and reseating tools to prepare tube ends on
                site, and 1, 2 and 3 line supports to hold the runs. 99 models
                across 4 types; certificates on request.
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
                  { label: "Max Pressure", value: "6,895 bar (100,000 psi)" },
                  { label: "Range", value: "99 models, 4 types" },
                  { label: "Tube Sizes", value: '1/8" to 1" OD' },
                  { label: "System", value: "Cone & thread" },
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
                  href="/hydrogen-cryogenic/tube/products"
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
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 6 }}>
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
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
            Pressure Classes
          </Typography>
          <Typography variant="body1" sx={{ color: "text.secondary", mb: 4, maxWidth: 760 }}>
            Tube and nipples are made for one pressure class. Use tube, fittings
            and valves of the same class.
          </Typography>
          <Grid container spacing={2} sx={{ mb: 8 }}>
            {PRESSURE_CLASSES.map((c) => (
              <Grid size={{ xs: 6, md: 3 }} key={c.bar}>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, height: "100%" }}>
                  <Typography variant="caption" sx={{ color: "text.secondary", letterSpacing: 1 }}>
                    {c.name}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>{c.bar}</Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>({c.psi})</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
            Tube Sizes: OD × ID and Minimum Bend Radius
          </Typography>
          <Typography variant="body1" sx={{ color: "text.secondary", mb: 3, maxWidth: 760 }}>
            Bend radius is measured to the centre line of the tube. Dimensions from
            the HIFLUX catalogue, for reference.
          </Typography>
          <TableContainer component={Paper} variant="outlined" sx={{ mb: 8 }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  {["Tube", "OD × ID", "Rating", "Min. Bend Radius"].map((h) => (
                    <TableCell key={h} sx={{ fontWeight: 700 }}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {TUBE_TABLE.map((r) => (
                  <TableRow key={r.tube + r.odId}>
                    <TableCell sx={{ fontWeight: 700 }}>{r.tube}</TableCell>
                    <TableCell>{r.odId}</TableCell>
                    <TableCell>{r.rating}</TableCell>
                    <TableCell>{r.radius}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
            Same Thread, Different Pressure Class
          </Typography>
          <Typography variant="body1" sx={{ color: "text.secondary", mb: 3, maxWidth: 760 }}>
            These ports share a thread but are rated differently. Order by port
            code, not by thread.
          </Typography>
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2 }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Thread</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Port codes using it</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {SHARED_THREADS.map((r) => (
                  <TableRow key={r.thread}>
                    <TableCell sx={{ fontWeight: 700, whiteSpace: "nowrap" }}>{r.thread}</TableCell>
                    <TableCell>{r.ports}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </PageContainer>
      </Box>

      <Divider />

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
        <PageContainer>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 6 }}>
            Buying Notes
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
