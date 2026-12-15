'use client';

import { Typography, Box } from "@mui/material";
import Grid from "@mui/material/Grid";

export default function CartHeader() {
  return (
    <Box sx={{ bgcolor: "background.default", px: 3, py: 1.5, color: "text.secondary", borderBottom: "1px solid", borderColor: "divider", display: { xs: "none", md: "block" } }}>
      <Grid container alignItems="center">
        <Grid size={{ md: 5 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: "0.8rem", letterSpacing: 0.4, ml: 2 }}>
            Technical Component
          </Typography>
        </Grid>
        <Grid size={{ md: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: "0.8rem", letterSpacing: 0.4 }}>
            Unit Price
          </Typography>
        </Grid>
        <Grid size={{ md: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: "0.8rem", letterSpacing: 0.4, textAlign: "center" }}>
            Quantity
          </Typography>
        </Grid>
        <Grid size={{ md: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: "0.8rem", letterSpacing: 0.4, textAlign: "right", pr: 2 }}>
            Subtotal
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );
}