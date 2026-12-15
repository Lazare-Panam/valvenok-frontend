"use client";

import { Box, Typography, Button, Container } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useRouter } from "next/navigation";
import { T, textReset } from "@/src/app/Landing/modern/tokens";

export default function EmptyCartView() {
  const router = useRouter();

  return (
    <Container maxWidth="sm" sx={textReset}>
      <Box
        sx={{
          py: 15,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            width: 120,
            height: 120,
            bgcolor: "background.paper",
            borderRadius: "28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 4,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: T.shadow,
          }}
        >
          <ShoppingCartOutlinedIcon
            sx={{ fontSize: 60, color: "primary.main" }}
          />
        </Box>

        <Typography
          variant="h1"
          sx={{
            fontWeight: 800,
            mb: 2,
            fontSize: { xs: "2rem", md: "2.6rem" },
            letterSpacing: "-0.02em",
          }}
        >
          Cart is Empty
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",
            mb: 5,
            fontWeight: 500,
            maxWidth: 400,
          }}
        >
          Your procurement list is empty. Access the industrial catalog to
          select components for your project.
        </Typography>

        <Button
          variant="contained"
          onClick={() => router.push("/products")}
          endIcon={<ArrowForwardIcon />}
          // Site theme (15 Dec 2026): action green with white text, sized to its label (was full width, bright green)
          sx={{
            borderRadius: 999,
            fontWeight: 700,
            px: 4,
            py: 1.4,
            fontSize: "1rem",
            boxShadow: "none",
          }}
        >
          Explore Catalog
        </Button>
      </Box>
    </Container>
  );
}
