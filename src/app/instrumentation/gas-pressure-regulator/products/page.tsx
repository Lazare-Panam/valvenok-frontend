"use client";
import { useState, useMemo } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Collapse,
  Typography,
  Stack,
  IconButton,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Chip,
  Drawer,
  useMediaQuery,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FilterListIcon from "@mui/icons-material/FilterList";

const BRAND_GREEN = "#61D649";
const CONTACT_HREF = "/contact";
const PRIMARY_FONT = '"Inter", "Roboto", "Helvetica", Arial, sans-serif';

// ─── DATA ────────────────────────────────────────────────────────────────────

interface GasRegulatorDTO {
  id: string;
  model: string;
  type: string;
  nominalSizes: string;
  designPressure: string;
  inletPressure: string;
  outletPressure: string;
  designTemp: string;
  connections: string;
  accuracyClass: string;
  lockUpClass: string;
  failMode: string;
  hydrogenReady: string;
  image: string;
  description: string;
  badges: string[];
}

const GAS_REGULATORS: GasRegulatorDTO[] = [
  {
    id: "dival-160-ap",
    model: "Dival 160 AP",
    type: "Direct Operated",
    nominalSizes: '1"',
    designPressure: "85 bar",
    inletPressure: "1.4 – 85 bar",
    outletPressure: "0.85 – 4.5 bar",
    designTemp: "-20°C to +60°C",
    connections: "ASME B16.5 Class 300 & 600 RF / RTJ",
    accuracyClass: "AC up to 5",
    lockUpClass: "SG up to 10",
    failMode: "Fail Open",
    hydrogenReady: "Yes — NG-H2 blending",
    image:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/gas-regulator/dival-160-ap.jpg",
    description:
      "Dival 160 AP is a direct-operated gas pressure regulator controlled by a diaphragm and contrasting regulated spring action. Fail Open design. Suitable for high-pressure transmission systems and medium pressure natural gas distribution networks. Hydrogen Ready for NG-H2 blending.",
    badges: [
      "Direct Operated",
      "Fail Open",
      "H2 Ready",
      '1"',
      "85 bar",
    ],
  },
  {
    id: "staflux-185",
    model: "Staflux 185",
    type: "Direct Operated",
    nominalSizes: '1", 2", 3"',
    designPressure: "Up to 100 bar",
    inletPressure: "2 – 85 bar",
    outletPressure: "1 – 75 bar",
    designTemp: "-20°C to +60°C",
    connections: "ASME B16.5 Class 300 & 600 RF / RTJ",
    accuracyClass: "AC up to 5",
    lockUpClass: "SG up to 10",
    failMode: "Fail Open",
    hydrogenReady: "—",
    image:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/gas-regulator/staflux-185.jpg",
    description:
      'Staflux 185 is a direct-operated gas pressure regulator controlled by a diaphragm and contrasting regulated counter pressure action. Suitable for high-pressure transmission systems and medium pressure natural gas distribution networks. Fail Open design. Available in 1", 2" and 3" nominal sizes.',
    badges: ["Direct Operated", "Fail Open", '1"–3"', "100 bar"],
  },
  {
    id: "staflux-187",
    model: "Staflux 187",
    type: "Direct Operated",
    nominalSizes: '1"',
    designPressure: "Up to 250 bar",
    inletPressure: "2 – 250 bar",
    outletPressure: "1 – 75 bar",
    designTemp: "-20°C to +60°C",
    connections: "ASME B16.5 Class 1500 RF / RTJ",
    accuracyClass: "AC up to 5",
    lockUpClass: "SG up to 10",
    failMode: "Fail Open",
    hydrogenReady: "Yes — NG-H2 blending",
    image:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/gas-regulator/staflux-187.jpg",
    description:
      "Staflux 187 is a direct-operated pressure regulator controlled by a diaphragm and contrasting regulated counter pressure action. Suitable for high-pressure transmission systems and medium pressure natural gas distribution networks up to 250 bar. Fail Open design. Hydrogen Ready for NG-H2 blending. 100% hydrogen version available separately.",
    badges: [
      "Direct Operated",
      "Fail Open",
      "H2 Ready",
      '1"',
      "250 bar",
    ],
  },
  {
    id: "atf-15",
    model: "ATF 15",
    type: "Direct Operated",
    nominalSizes: "See connections",
    designPressure: "Up to 220 barg",
    inletPressure: "2 – 250 barg",
    outletPressure: "1.5 – 60 barg",
    designTemp: "-20°C to +60°C",
    connections: '1" NPT (pipe) / Rp ¼" ISO 7/1 (outlet)',
    accuracyClass: "AC up to 5",
    lockUpClass: "SG up to 10",
    failMode: "Fail Open",
    hydrogenReady: "Yes — NG-H2 blending",
    image:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/gas-regulator/atf.jpg",
    description:
      "ATF 15 is a spring-loaded direct-operated gas pressure regulator for high and medium pressure service. Diaphragm-controlled with anti-freeze design — uses main gas flow to warm the laminating seat, preventing freezing during pressure reduction. Suitable for instrument gas feeding, actuators, pneumatic instruments, and pressure regulator pilot feeding. Biomethane compatible with specific versions available for full hydrogen or NG-H2 blending.",
    badges: [
      "Direct Operated",
      "Fail Open",
      "H2 Ready",
      "Anti-Freeze",
    ],
  },
];

// ─── FILTERS ─────────────────────────────────────────────────────────────────

interface Filters {
  types: string[];
  hydrogenReady: string[];
}

const EMPTY_FILTERS: Filters = { types: [], hydrogenReady: [] };

// "—" in the data means hydrogen suitability is not listed for that model
// (not that it is unsuitable) — shown as "On request" with a footnote.
const H2_NOT_CONFIRMED = "On request";

function applyFilters(
  data: GasRegulatorDTO[],
  filters: Filters,
): GasRegulatorDTO[] {
  return data.filter((v) => {
    if (filters.types.length && !filters.types.includes(v.type)) return false;
    if (
      filters.hydrogenReady.length &&
      !filters.hydrogenReady.includes(
        v.hydrogenReady === "—" ? H2_NOT_CONFIRMED : "Yes",
      )
    )
      return false;
    return true;
  });
}

// ─── SPEC CELL ───────────────────────────────────────────────────────────────

function Spec({ label, value }: { label: string; value: string }) {
  if (!value || value === "—") return null;
  return (
    <Box sx={{ minWidth: 140 }}>
      <Typography
        variant="caption"
        color="text.disabled"
        fontWeight={700}
        sx={{
          display: "block",
          textTransform: "uppercase",
          mb: 0.25,
          fontSize: "0.65rem",
          letterSpacing: "0.05em",
        }}
      >
        {label}
      </Typography>
      <Typography
        variant="body2"
        fontWeight={600}
        sx={{ fontFamily: PRIMARY_FONT }}
      >
        {value}
      </Typography>
    </Box>
  );
}

// ─── TABLE ROW ───────────────────────────────────────────────────────────────

function RegulatorRow({ row }: { row: GasRegulatorDTO }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <TableRow
        hover
        onClick={() => setOpen((o) => !o)}
        sx={{
          cursor: "pointer",
          bgcolor: open ? alpha(BRAND_GREEN, 0.03) : "inherit",
          "&:hover": { bgcolor: `${alpha(BRAND_GREEN, 0.03)} !important` },
        }}
      >
        <TableCell sx={{ width: 40, py: 1 }}>
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((o) => !o);
            }}
            sx={{
              border: "1px solid",
              borderColor: open ? BRAND_GREEN : "rgba(0,0,0,0.2)",
              borderRadius: "4px",
              color: open ? BRAND_GREEN : "text.disabled",
            }}
          >
            {open ? (
              <KeyboardArrowUpIcon sx={{ fontSize: 12 }} />
            ) : (
              <KeyboardArrowDownIcon sx={{ fontSize: 12 }} />
            )}
          </IconButton>
        </TableCell>
        <TableCell
          sx={{
            fontWeight: 700,
            fontSize: "0.82rem",
            py: 1,
            fontFamily: "monospace",
            color: "text.primary",
          }}
        >
          {row.model}
        </TableCell>
        <TableCell
          sx={{ py: 1, fontSize: "0.82rem", fontFamily: PRIMARY_FONT }}
        >
          {row.nominalSizes}
        </TableCell>
        <TableCell
          sx={{ py: 1, fontSize: "0.82rem", fontFamily: PRIMARY_FONT }}
        >
          {row.designPressure}
        </TableCell>
        <TableCell
          sx={{ py: 1, fontSize: "0.82rem", fontFamily: PRIMARY_FONT }}
        >
          {row.inletPressure}
        </TableCell>
        <TableCell
          sx={{ py: 1, fontSize: "0.82rem", fontFamily: PRIMARY_FONT }}
        >
          {row.outletPressure}
        </TableCell>
        <TableCell sx={{ py: 1 }}>
          {row.hydrogenReady !== "—" ? (
            <Chip
              label="H2 Ready"
              size="small"
              sx={{
                fontSize: "0.65rem",
                fontWeight: 700,
                bgcolor: alpha(BRAND_GREEN, 0.1),
                color: "#2d8a1e",
              }}
            />
          ) : (
            <Typography variant="caption" color="text.disabled">
              {H2_NOT_CONFIRMED}
            </Typography>
          )}
        </TableCell>
        <TableCell sx={{ py: 1 }}>
          <Button
            size="small"
            variant="contained"
            startIcon={<ContactSupportIcon sx={{ fontSize: 13 }} />}
            component="a"
            href={CONTACT_HREF}
            onClick={(e) => e.stopPropagation()}
            sx={{
              fontSize: "0.7rem",
              fontWeight: 700,
              py: 0.5,
              px: 1.5,
              borderRadius: "4px",
              textTransform: "capitalize",
              whiteSpace: "nowrap",
              bgcolor: BRAND_GREEN,
              color: "#fff",
              boxShadow: "none",
              "&:hover": { bgcolor: "#50c23a", boxShadow: "none" },
            }}
          >
            Request Quote
          </Button>
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell
          colSpan={8}
          sx={{
            p: 0,
            borderBottom: open ? "1px solid rgba(0,0,0,0.06)" : "none",
          }}
        >
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box
              sx={{
                p: 3,
                bgcolor: alpha(BRAND_GREEN, 0.02),
                borderLeft: `4px solid ${BRAND_GREEN}`,
                borderBottom: "1px solid rgba(0,0,0,0.08)",
              }}
            >
              <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={4}
                alignItems="flex-start"
              >
                <Box
                  sx={{
                    width: 180,
                    height: 180,
                    flexShrink: 0,
                    border: `1px solid ${alpha(BRAND_GREEN, 0.15)}`,
                    borderRadius: 2,
                    bgcolor: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    p: 2,
                  }}
                >
                  <Box
                    component="img"
                    src={row.image}
                    alt={row.model}
                    sx={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain",
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="caption"
                    fontWeight={900}
                    sx={{
                      letterSpacing: 1,
                      display: "block",
                      mb: 1,
                      color: "primary.dark",
                      fontFamily: PRIMARY_FONT,
                    }}
                  >
                    DESCRIPTION
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 3, lineHeight: 1.6, fontFamily: PRIMARY_FONT }}
                  >
                    {row.description}
                  </Typography>
                  <Typography
                    variant="caption"
                    fontWeight={900}
                    sx={{
                      letterSpacing: 1,
                      display: "block",
                      mb: 2,
                      color: "primary.dark",
                      fontFamily: PRIMARY_FONT,
                    }}
                  >
                    SPECIFICATIONS
                  </Typography>
                  <Stack direction="row" flexWrap="wrap" gap={3} mb={3}>
                    <Spec label="Model" value={row.model} />
                    <Spec label="Nominal Sizes" value={row.nominalSizes} />
                    <Spec label="Design Pressure" value={row.designPressure} />
                    <Spec label="Inlet Pressure" value={row.inletPressure} />
                    <Spec label="Outlet Pressure" value={row.outletPressure} />
                    <Spec label="Design Temperature" value={row.designTemp} />
                    <Spec label="Connections" value={row.connections} />
                    <Spec label="Accuracy Class" value={row.accuracyClass} />
                    <Spec label="Lock-Up Class" value={row.lockUpClass} />
                    <Spec label="Fail Mode" value={row.failMode} />
                    <Spec
                      label="Hydrogen Ready"
                      value={
                        row.hydrogenReady === "—"
                          ? H2_NOT_CONFIRMED
                          : row.hydrogenReady
                      }
                    />
                  </Stack>
                  <Button
                    variant="contained"
                    startIcon={<ContactSupportIcon />}
                    component="a"
                    href={CONTACT_HREF}
                    sx={{
                      textTransform: "capitalize",
                      fontWeight: 700,
                      borderRadius: "6px",
                      bgcolor: BRAND_GREEN,
                      color: "#fff",
                      boxShadow: "none",
                      "&:hover": { bgcolor: "#50c23a", boxShadow: "none" },
                      fontFamily: PRIMARY_FONT,
                    }}
                  >
                    Request Quote
                  </Button>
                </Box>
              </Stack>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

// ─── TABLE ───────────────────────────────────────────────────────────────────

function RegulatorTable({ models }: { models: GasRegulatorDTO[] }) {
  const headerSx = {
    bgcolor: alpha(BRAND_GREEN, 0.04),
    borderBottom: `2px solid ${BRAND_GREEN}`,
    fontSize: "0.72rem",
    fontWeight: 700,
    textTransform: "uppercase" as const,
    letterSpacing: "0.05em",
    color: "text.primary",
    py: 1.5,
  };
  return (
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={headerSx} />
              <TableCell sx={headerSx}>Model</TableCell>
              <TableCell sx={headerSx}>Size</TableCell>
              <TableCell sx={headerSx}>Design Pressure</TableCell>
              <TableCell sx={headerSx}>Inlet Pressure</TableCell>
              <TableCell sx={headerSx}>Outlet Pressure</TableCell>
              <TableCell sx={headerSx}>H2 Ready</TableCell>
              <TableCell sx={headerSx} align="center">
                Quote
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {models.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} sx={{ py: 6, textAlign: "center" }}>
                  <Typography variant="body2" color="text.secondary">
                    No regulators match the current filters.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              models.map((row) => <RegulatorRow key={row.id} row={row} />)
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

// ─── SIDEBAR ─────────────────────────────────────────────────────────────────

function Sidebar({
  filters,
  setFilters,
  activeCount,
}: {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  activeCount: number;
}) {
  const toggleType = (v: string) =>
    setFilters((prev) => ({
      ...prev,
      types: prev.types.includes(v)
        ? prev.types.filter((x) => x !== v)
        : [...prev.types, v],
    }));
  const toggleH2 = (v: string) =>
    setFilters((prev) => ({
      ...prev,
      hydrogenReady: prev.hydrogenReady.includes(v)
        ? prev.hydrogenReady.filter((x) => x !== v)
        : [...prev.hydrogenReady, v],
    }));

  const typeOptions = Array.from(new Set(GAS_REGULATORS.map((v) => v.type)));

  return (
    <Box
      sx={{
        width: 200,
        flexShrink: 0,
        p: 2,
        borderRight: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        boxSizing: "border-box",
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography
          variant="caption"
          fontWeight={900}
          letterSpacing={1}
          color="text.secondary"
        >
          FILTER
        </Typography>
        {activeCount > 0 && (
          <Typography
            variant="caption"
            fontWeight={700}
            sx={{ cursor: "pointer", color: "primary.dark" }}
            onClick={() => setFilters(EMPTY_FILTERS)}
          >
            Clear all
          </Typography>
        )}
      </Stack>

      <Accordion
        disableGutters
        elevation={0}
        defaultExpanded
        sx={{ bgcolor: "transparent", "&:before": { display: "none" } }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon sx={{ fontSize: 16 }} />}
          sx={{
            px: 0,
            minHeight: 36,
            "& .MuiAccordionSummary-content": { my: 0.5 },
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="caption" fontWeight={700} color="text.primary">
              TYPE
            </Typography>
            {filters.types.length > 0 && (
              <Chip
                label={filters.types.length}
                size="small"
                sx={{
                  height: 16,
                  fontSize: "0.65rem",
                  bgcolor: BRAND_GREEN,
                  color: "#fff",
                }}
              />
            )}
          </Stack>
        </AccordionSummary>
        <AccordionDetails sx={{ px: 0, pt: 0 }}>
          <FormGroup>
            {typeOptions.map((opt) => (
              <FormControlLabel
                key={opt}
                control={
                  <Checkbox
                    size="small"
                    checked={filters.types.includes(opt)}
                    onChange={() => toggleType(opt)}
                    sx={{ py: 0.25, "&.Mui-checked": { color: BRAND_GREEN } }}
                  />
                }
                label={
                  <Typography variant="body2" fontSize="0.8rem">
                    {opt}
                  </Typography>
                }
                sx={{ mr: 0 }}
              />
            ))}
          </FormGroup>
        </AccordionDetails>
      </Accordion>

      <Accordion
        disableGutters
        elevation={0}
        defaultExpanded
        sx={{ bgcolor: "transparent", "&:before": { display: "none" } }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon sx={{ fontSize: 16 }} />}
          sx={{
            px: 0,
            minHeight: 36,
            "& .MuiAccordionSummary-content": { my: 0.5 },
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="caption" fontWeight={700} color="text.primary">
              HYDROGEN READY
            </Typography>
            {filters.hydrogenReady.length > 0 && (
              <Chip
                label={filters.hydrogenReady.length}
                size="small"
                sx={{
                  height: 16,
                  fontSize: "0.65rem",
                  bgcolor: BRAND_GREEN,
                  color: "#fff",
                }}
              />
            )}
          </Stack>
        </AccordionSummary>
        <AccordionDetails sx={{ px: 0, pt: 0 }}>
          <FormGroup>
            {["Yes", H2_NOT_CONFIRMED].map((opt) => (
              <FormControlLabel
                key={opt}
                control={
                  <Checkbox
                    size="small"
                    checked={filters.hydrogenReady.includes(opt)}
                    onChange={() => toggleH2(opt)}
                    sx={{ py: 0.25, "&.Mui-checked": { color: BRAND_GREEN } }}
                  />
                }
                label={
                  <Typography variant="body2" fontSize="0.8rem">
                    {opt}
                  </Typography>
                }
                sx={{ mr: 0 }}
              />
            ))}
          </FormGroup>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
}

// ─── ACTIVE FILTERS ──────────────────────────────────────────────────────────

function ActiveFilters({
  filters,
  setFilters,
}: {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}) {
  const chips: { label: string; onDelete: () => void }[] = [];
  filters.types.forEach((v) =>
    chips.push({
      label: `Type: ${v}`,
      onDelete: () =>
        setFilters((p) => ({ ...p, types: p.types.filter((x) => x !== v) })),
    }),
  );
  filters.hydrogenReady.forEach((v) =>
    chips.push({
      label: `H2 Ready: ${v}`,
      onDelete: () =>
        setFilters((p) => ({
          ...p,
          hydrogenReady: p.hydrogenReady.filter((x) => x !== v),
        })),
    }),
  );
  if (!chips.length) return null;
  return (
    <Stack direction="row" alignItems="center" gap={1} flexWrap="wrap" mb={2}>
      <Typography variant="caption" color="text.disabled" fontWeight={700}>
        ACTIVE FILTERS:
      </Typography>
      {chips.map((c) => (
        <Chip
          key={c.label}
          label={c.label}
          size="small"
          variant="outlined"
          sx={{ borderColor: BRAND_GREEN, color: BRAND_GREEN }}
          onDelete={c.onDelete}
        />
      ))}
    </Stack>
  );
}

// ─── PAGE ────────────────────────────────────────────────────────────────────

export default function GasRegulatorPage() {
  const isMobile = useMediaQuery("(max-width:1200px)");
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [mobileOpen, setMobileOpen] = useState(false);

  const models = useMemo(
    () => applyFilters(GAS_REGULATORS, filters),
    [filters],
  );
  const activeCount = filters.types.length + filters.hydrogenReady.length;

  const sidebar = (
    <Sidebar
      filters={filters}
      setFilters={setFilters}
      activeCount={activeCount}
    />
  );

  return (
    <>
      
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          bgcolor: "#f8f9fa",
        }}
      >
        <Box
          sx={{
            p: 4,
            borderBottom: "1px solid rgba(0,0,0,0.08)",
            bgcolor: "background.paper",
          }}
        >
          <Typography
            variant="h1"
            fontWeight={800}
            mb={1}
            sx={{ color: "text.primary", fontFamily: PRIMARY_FONT }}
          >
            Gas Pressure Regulators
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            mb={2}
            sx={{ maxWidth: 700, fontFamily: PRIMARY_FONT }}
          >
            Pietro Fiorentini direct-operated gas pressure regulators for
            high-pressure transmission systems and medium pressure natural gas
            distribution networks. Diaphragm-controlled with Fail Open
            behaviour. Dival 160 AP, Staflux 187 and ATF 15 are marked Hydrogen
            Ready for NG-H2 blending — see the H2 Ready column below. For other
            models, contact us to confirm hydrogen suitability.
          </Typography>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {[
              "Dival 160 AP · Staflux 185 · 187 · ATF 15",
              "Direct Operated",
              "Fail Open",
              "Up to 250 bar",
              "H2 Ready — Selected Models",
            ].map((s) => (
              <Box
                key={s}
                sx={{
                  px: 1.5,
                  py: 0.5,
                  borderRadius: "20px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  bgcolor: alpha(BRAND_GREEN, 0.08),
                  color: "#2d8a1e",
                  border: `1px solid ${alpha(BRAND_GREEN, 0.3)}`,
                  fontFamily: PRIMARY_FONT,
                }}
              >
                {s}
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ p: { xs: 2, md: 3 }, flex: 1 }}>
          {isMobile && (
            <IconButton onClick={() => setMobileOpen(true)} sx={{ mb: 2 }}>
              <FilterListIcon />
            </IconButton>
          )}
          <ActiveFilters filters={filters} setFilters={setFilters} />
          <Typography
            variant="caption"
            fontWeight={700}
            color="text.disabled"
            sx={{ display: "block", mb: 1, fontFamily: PRIMARY_FONT }}
          >
            {`${models.length} MODELS`}
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "stretch",
              border: `1px solid ${alpha(BRAND_GREEN, 0.2)}`,
              borderRadius: "8px",
              overflow: "hidden",
              bgcolor: "background.paper",
            }}
          >
            {!isMobile && sidebar}
            <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)}>
              {sidebar}
            </Drawer>
            <RegulatorTable models={models} />
          </Box>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mt: 1.5, fontFamily: PRIMARY_FONT }}
          >
            {`${H2_NOT_CONFIRMED}: hydrogen suitability is not listed for this model — contact us to confirm.`}
          </Typography>
        </Box>
      </Box>
    </>
  );
}
