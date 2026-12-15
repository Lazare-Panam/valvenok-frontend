"use client";

// Product photo, or the neutral "No image" tile used in Quick Order when there is
// no working photo (e.g. the filtration photos lost with the old Cloudinary account).
import { Box } from "@mui/material";
import { T } from "@/src/app/Landing/modern/tokens";

export default function Photo({ src, alt, size = "74%", small }: { src: string | null; alt: string; size?: string; small?: boolean }) {
  if (!src) {
    return (
      <Box role="img" aria-label={`${alt}: photo coming soon`} sx={{ width: "100%", height: "100%", display: "grid", placeItems: "center", bgcolor: T.surface }}>
        <Box component="span" sx={{ fontSize: small ? "0.66rem" : "0.8rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase !important", color: T.muted }}>No image</Box>
      </Box>
    );
  }
  return <Box component="img" src={src} alt={alt} loading="lazy" sx={{ width: size, height: size, objectFit: "contain", mixBlendMode: "multiply" }} />;
}
