"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Box, IconButton } from "@mui/material";
import { keyframes } from "@mui/system";
import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { SCALE, UI, withAlpha } from "@/src/theme/brand";

// Site-wide scrolling announcement strip above the header, on every page
// (9 Dec 2026: MARS stock). Same green gradient as the topic band on /news.
// To change it, edit ANNOUNCEMENT and give it a new `id` (so people who closed
// the old one see the new one). To switch it off, set ANNOUNCEMENT to null.
const ANNOUNCEMENT: { id: string; tag: string; logo?: { src: string; alt: string }; messages: string[]; link: string; linkText: string } | null = {
  id: "mars-stock-2026-12",
  tag: "Just landed",
  logo: { src: "https://pblol2.blob.core.windows.net/valvenok-images/brands/mars.png", alt: "MARS Valve" },
  messages: [
    "New MARS ball valve stock has arrived in the UK",
    "Enquire now for availability, pricing and quotations",
  ],
  link: "/news/mars-valve-stock-arrived-uk",
  linkText: "Read the news",
};

// Dark green band: the bright accent is allowed here (site theme, 15 Dec 2026)
const GREEN = UI.accent;
const GREEN_DARK = SCALE[600];
const GREEN_DEEP = UI.dark;
const KEY = "vk-announcement-closed";

/** Small stack of cardboard boxes (2 + 1), drawn inline so it stays crisp at any size. */
function StockBoxes() {
  const box = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={14} height={11} rx={1.5} fill="#C9935A" stroke="#8A5A2B" strokeWidth={1} />
      <rect x={x + 5.5} y={y} width={3} height={11} fill="#E9C995" />
      <line x1={x + 1.5} y1={y + 3} x2={x + 12.5} y2={y + 3} stroke="#8A5A2B" strokeWidth={0.6} opacity={0.6} />
    </g>
  );
  return (
    <Box component="svg" viewBox="0 0 31 24" aria-hidden sx={{ width: 38, height: 30, flexShrink: 0, display: "block", filter: "drop-shadow(0 1px 1px rgba(0,0,0,.35))" }}>
      {box(1, 12.5)}
      {box(16, 12.5)}
      {box(8.5, 1)}
    </Box>
  );
}
const scroll = keyframes`from { transform: translateX(0); } to { transform: translateX(-50%); }`;

export default function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  // Server HTML carries the message once (crawlers read it once, before the H1).
  // The repeats that make the marquee loop are added in the browser after mount.
  const [full, setFull] = useState(false);

  useEffect(() => {
    if (ANNOUNCEMENT && localStorage.getItem(KEY) === ANNOUNCEMENT.id) setOpen(false);
    setFull(true);
  }, []);

  if (!ANNOUNCEMENT || !open) return null;
  const a = ANNOUNCEMENT;

  const close = () => {
    localStorage.setItem(KEY, a.id);
    setOpen(false);
  };

  // MARS logo chip: separates the messages
  const logo = (key: string, label: boolean) =>
    a.logo ? (
      <Box
        key={key}
        sx={{
          height: 30,
          px: 1,
          borderRadius: "8px",
          bgcolor: "#fff",
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
          boxShadow: `0 1px 4px ${withAlpha("#000000", 0.25)}`,
        }}
      >
        <Box component="img" src={a.logo.src} alt={label ? a.logo.alt : ""} sx={{ height: 26, width: "auto", display: "block" }} />
      </Box>
    ) : (
      <Box key={key} component="span" sx={{ width: 5, height: 5, borderRadius: "50%", bgcolor: GREEN, flexShrink: 0 }} />
    );

  // One run of the announcement; repeated so the strip fills wide screens and loops seamlessly
  const run = (
    <Box sx={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
      {Array.from({ length: full ? 3 : 1 }).flatMap((_, r) => [
        // Megaphone + tag as one bold pill, with a thin divider before the logo
        <Box key={`tag-${r}`} sx={{ display: "flex", alignItems: "center", pr: 2.5, mr: 2.5, borderRight: `1px solid ${withAlpha("#FFFFFF", 0.25)}` }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.75,
              height: 30,
              pl: 1,
              pr: 1.5,
              borderRadius: 999,
              bgcolor: GREEN,
              color: GREEN_DEEP,
              boxShadow: `0 0 0 3px ${withAlpha(GREEN, 0.25)}`,
            }}
          >
            <CampaignRoundedIcon sx={{ fontSize: 22 }} />
            <Box component="span" sx={{ fontSize: "0.8rem", fontWeight: 900, letterSpacing: ".08em", textTransform: "uppercase !important" }}>
              {a.tag}
            </Box>
          </Box>
        </Box>,
        ...a.messages.flatMap((m, i) => [
          // Logo between messages only (not straight after the tag)
          ...(i > 0 ? [<Box key={`l-${r}-${i}`} sx={{ pr: 2 }}>{logo(`lg-${r}-${i}`, r === 0)}</Box>] : []),
          // Stock boxes in front of the first message
          ...(i === 0 ? [<Box key={`b-${r}`} sx={{ pr: 1.5 }}><StockBoxes /></Box>] : []),
          <Box key={`m-${r}-${i}`} component="span" sx={{ pr: 3 }}>{m}</Box>,
        ]),
        <Box
          key={`link-${r}`}
          component="span"
          className="ab-link"
          sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontWeight: 700, color: GREEN, pr: 6 }}
        >
          {a.linkText}
          <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
        </Box>,
      ])}
    </Box>
  );

  return (
    <Box
      role="region"
      aria-label="Announcement"
      sx={{
        position: "relative",
        // Above the home page's fixed white backdrop (HomeFlowLayer, z-index -1)
        zIndex: 1,
        overflow: "hidden",
        background: `linear-gradient(90deg, ${GREEN_DEEP} 0%, ${GREEN_DARK} 50%, ${GREEN_DEEP} 100%)`,
        color: "#fff",
        "& span": { textTransform: "capitalize" },
        "&:hover .ab-track": { animationPlayState: "paused" },
      }}
    >
      <Box
        component={Link}
        href={a.link}
        aria-label={`${a.tag}: ${a.messages.join(". ")}. ${a.linkText}`}
        sx={{ display: "block", color: "inherit", textDecoration: "none", "&:hover .ab-link": { textDecoration: "underline" } }}
      >
        <Box
          className="ab-track"
          aria-hidden
          sx={{
            display: "flex",
            width: "max-content",
            alignItems: "center",
            height: 44,
            whiteSpace: "nowrap",
            fontSize: { xs: "0.82rem", md: "0.88rem" },
            fontWeight: 600,
            animation: `${scroll} 40s linear infinite`,
            "@media (prefers-reduced-motion: reduce)": { animation: "none" },
          }}
        >
          {run}
          {full && run}
        </Box>
      </Box>

      {/* Close: sits on a fade so the scrolling text slides under it */}
      <Box
        sx={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          display: "flex",
          alignItems: "center",
          pl: 4,
          pr: { xs: 0.5, md: 1.5 },
          background: `linear-gradient(90deg, transparent 0%, ${GREEN_DEEP} 45%)`,
        }}
      >
        <IconButton
          aria-label="Close announcement"
          onClick={close}
          size="small"
          sx={{ color: withAlpha("#FFFFFF", 0.75), "&:hover": { color: "#fff", bgcolor: withAlpha("#FFFFFF", 0.12) } }}
        >
          <CloseRoundedIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>
    </Box>
  );
}
