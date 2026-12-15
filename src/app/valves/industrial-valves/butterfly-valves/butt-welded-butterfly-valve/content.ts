// Catalogue specification and features for this series, moved verbatim from the old series page (15 Dec 2026).
export const TECH_SPECS = [
  {
    label: "Series",
    value:
      "VF-923AL (Lugged) · VF-925AL (Butt Weld) · VF-926AL (Flanged) · VF-875L (Butt Weld) · VF-876L (Short Flanged)",
  },
  { label: "Pressure Class", value: "ANSI 150LB" },
  { label: "Size Range", value: 'DN50–DN900 (2"–36") — varies by series' },
  {
    label: "Temperature Range",
    value:
      "-196°C to +160°C (Double Eccentric) · -196°C to +760°C (Triple Offset)",
  },
  { label: "Cryogenic Standard", value: "BS 6364" },
  { label: "Valve Design", value: "ASME B16.34 · API 609" },
  { label: "Pressure Testing", value: "BS 6364 · ISO 5208" },
  { label: "Face To Face", value: "API 609 · ISO 5752 · ASME B16.10" },
  { label: "Mounting Flange", value: "ISO 5211" },
  { label: "Fire Safe", value: "API 607 · ISO 10497" },
  { label: "Fugitive Emission", value: "ANSI/ISA-SP-93 · ISO 15848 · TA-Luft" },
  { label: "Leakage Class", value: "ANSI FCI 70-2 Class V · ISO 5208 Rate A" },
  {
    label: "Safety Integrity",
    value: "SIL2 (low demand) · SIL3 (redundant architecture)",
  },
  {
    label: "Certifications",
    value:
      "TUV PED(H) 2014/68/EU · ATEX 2014/34/EU · API 609 Monogram · LR · ABS · CR · TSG · TR CU 010 · TR CU 032",
  },
];

export const FEATURES = [
  {
    letter: "A",
    title: "Cryogenic Service To -196°C",
    body: "All series cryogenic tested per BS 6364 to -196°C (-321°F) — suitable for LNG, LPG, liquid nitrogen and liquid oxygen service without risk of seat embrittlement or shaft seizure.",
  },
  {
    letter: "B",
    title: "Butt Welding End Connection",
    body: "VF-925AL and VF-875L feature butt welding end connections per ASME B16.25 — eliminating flanged joint leakage risk in extreme cryogenic and high-temperature pipeline systems.",
  },
  {
    letter: "C",
    title: "Extension Bonnet",
    body: "Extended stainless steel bonnet keeps gland packing and actuator away from the cryogenic process zone — preventing condensation, icing and gland freeze-up in liquid gas service.",
  },
  {
    letter: "D",
    title: "Triple Offset Metal Seat",
    body: "VF-875L and VF-876L triple offset geometry with weld overlay hard face disc provides bubble tight metal-to-metal shutoff from -196°C to +760°C — ANSI FCI 70-2 Class V leakage.",
  },
  {
    letter: "E",
    title: "Double Eccentric Soft & Metal Seat",
    body: "VF-923AL, VF-925AL and VF-926AL double eccentric design accepts PCTFE soft seat and SS316 / Inconel 625 metal seat — bi-directional bubble tight shutoff via patented floating retainer.",
  },
  {
    letter: "F",
    title: "Patented Floating Retainer Ring",
    body: "Proprietary floating retainer achieves 100% body-to-retainer sealing — valve can remain fully closed indefinitely without seat deformation or internal leakage, critical in cryogenic standby service.",
  },
  {
    letter: "G",
    title: "Splined Shaft — No Taper Pin",
    body: "XM-19 splined shaft eliminates taper pin drilling — preventing shaft cracking in thermal cycling from cryogenic to ambient temperature and increasing torque transmission reliability.",
  },
  {
    letter: "H",
    title: "Blow-Out Protection",
    body: "Dual shaft stop and bottom cover design provides positive anti-blowout protection — both components are stainless steel and maintain integrity across the full cryogenic temperature range.",
  },
  {
    letter: "I",
    title: "Anti-Static Structure",
    body: "Built-in anti-static device provides continuous electrical continuity between disc, shaft and body — compliant with ATEX 2014/34/EU for use in explosive atmosphere LNG and LPG installations.",
  },
  {
    letter: "J",
    title: "Dust-Proof Bearing System",
    body: "Stainless Steel + RTFE bushing system prevents ingress of foreign material into the shaft area — maintaining smooth operation without special tools after prolonged cryogenic service.",
  },
  {
    letter: "K",
    title: "SIL2 / SIL3 Capable",
    body: "Suitable for safety instrumented systems to SIL2 in low demand mode and SIL3 in redundant architecture, for LNG terminal and power plant safety systems.",
  },
  {
    letter: "L",
    title: "API 609 Monogram Certified",
    body: "API 609 Monogram, API 607 fire safe, ISO 15848 fugitive emission and PED Module H certified.",
  },
];
