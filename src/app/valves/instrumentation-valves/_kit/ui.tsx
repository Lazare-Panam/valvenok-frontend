"use client";

// Building blocks shared by the overview, model list and product pages:
// icon map, text sections, FAQ (icon per question + FAQPage JSON-LD) and the
// closing call to action. Styling follows the Hydrogen hub (HydrogenHub.tsx).

import { KeepUnits } from "@/src/app/Common/KeepUnits";
import * as React from "react";
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import PlumbingOutlinedIcon from "@mui/icons-material/PlumbingOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import ThermostatOutlinedIcon from "@mui/icons-material/ThermostatOutlined";
import SwapHorizOutlinedIcon from "@mui/icons-material/SwapHorizOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import { Kicker, H2, Lead } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { T } from "@/src/app/Landing/modern/tokens";
import { UI } from "@/src/theme/brand";
import { DataTable as UIDataTable, FaqSection } from "@/src/components/ui";
import type { Faq, IconName, Section } from "./types";

export const ICONS: Record<IconName, typeof SpeedOutlinedIcon> = {
  speed: SpeedOutlinedIcon, build: BuildOutlinedIcon, tune: TuneOutlinedIcon, shield: ShieldOutlinedIcon, plumbing: PlumbingOutlinedIcon,
  verified: VerifiedOutlinedIcon, help: HelpOutlineOutlinedIcon, compare: CompareArrowsOutlinedIcon, lock: LockOutlinedIcon, water: WaterDropOutlinedIcon,
  hub: HubOutlinedIcon, science: ScienceOutlinedIcon, support: SupportAgentOutlinedIcon, settings: SettingsOutlinedIcon, straighten: StraightenOutlinedIcon,
  thermostat: ThermostatOutlinedIcon, swap: SwapHorizOutlinedIcon, inventory: Inventory2OutlinedIcon,
};

export const WHATSAPP = (text: string) => `https://wa.me/447368137917?text=${encodeURIComponent(text)}`;
export const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";
export { Kicker, H2, Lead };

// Content width and buttons are shared by the whole valves group (src/app/valves/_theme.ts)
import { wrap, pillBtn } from "@/src/app/valves/_theme";
export { wrap, pillBtn };

export function IconTile({ name, size = 40 }: { name: IconName; size?: number }) {
  const I = ICONS[name];
  return (
    <Box sx={{ flexShrink: 0, width: size, height: size, borderRadius: "12px", bgcolor: UI.tint, color: UI.action, display: "grid", placeItems: "center" }}>
      <I sx={{ fontSize: Math.round(size * 0.52) }} />
    </Box>
  );
}

/** Reference tables use the site-wide DataTable design */
export function DataTable({ head, rows, caption }: { head: string[]; rows: string[][]; caption?: string }) {
  const cols = head.map((h, i) => ({ key: `c${i}`, label: h }));
  return (
    <Box sx={{ mt: 2.5 }}>
      <UIDataTable columns={cols} rows={rows.map((r) => Object.fromEntries(r.map((c, i) => [`c${i}`, <KeepUnits key={i} text={c} />])))} minWidth={Math.min(head.length * 150, 720)} />
      {caption && <Box component="p" sx={{ m: 0, mt: 1, fontSize: "0.82rem", color: UI.muted }}>{caption}</Box>}
    </Box>
  );
}

/** Text sections: alternate white and soft grey bands */
export function Sections({ sections, startGrey = false }: { sections: Section[]; startGrey?: boolean }) {
  return (
    <>
      {sections.map((s, i) => {
        const grey = (i % 2 === 0) === startGrey;
        return (
          <Box key={s.id} component="section" id={s.id} aria-labelledby={`h2-${s.id}`} sx={{ scrollMarginTop: 160, py: { xs: 6, md: 8 }, bgcolor: grey ? UI.surface : UI.white }}>
            <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: s.aside ? "minmax(0,1.5fr) minmax(0,1fr)" : "minmax(0,1fr)" }, gap: { xs: 3, md: 6 }, alignItems: "start" }}>
              <Box sx={{ minWidth: 0 }}>
                <Kicker>{s.kicker}</Kicker>
                <H2 id={`h2-${s.id}`}>{s.title}</H2>
                {s.paras?.map((p) => (
                  <Box key={p.slice(0, 40)} component="p" sx={{ m: 0, mt: 1.5, maxWidth: 820, fontSize: "1rem", lineHeight: 1.7, color: T.body }}><KeepUnits text={p} /></Box>
                ))}
                {s.bullets && (
                  <Box component="ul" sx={{ m: 0, mt: 2, pl: 0, listStyle: "none", display: "grid", gap: 1, maxWidth: 820 }}>
                    {s.bullets.map((b) => (
                      <Box component="li" key={b} sx={{ display: "flex", gap: 1.25, color: T.body, lineHeight: 1.6 }}>
                        <Box component="span" sx={{ mt: "9px", flexShrink: 0, width: 7, height: 7, borderRadius: "50%", bgcolor: T.green }} />
                        <span><KeepUnits text={b} /></span>
                      </Box>
                    ))}
                  </Box>
                )}
                {s.points && (
                  <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: s.points.length > 3 ? "repeat(4, 1fr)" : "repeat(3, 1fr)" }, gap: 2 }}>
                    {s.points.map((p) => (
                      <Box key={p.title} sx={{ p: 2.5, borderRadius: `${UI.radius}px`, bgcolor: UI.white, border: `1px solid ${UI.border}` }}>
                        <IconTile name={p.icon} />
                        <Box component="h3" sx={{ m: 0, mt: 1.5, fontSize: "1.02rem", fontWeight: 800, color: T.ink }}>{p.title}</Box>
                        <Box component="p" sx={{ m: 0, mt: 0.75, fontSize: "0.92rem", lineHeight: 1.6, color: T.body }}><KeepUnits text={p.text} /></Box>
                      </Box>
                    ))}
                  </Box>
                )}
                {s.table && <DataTable {...s.table} />}
                {s.links && (
                  <Box sx={{ mt: 2.5, display: "flex", flexWrap: "wrap", gap: 1.25 }}>
                    {s.links.map((l) => (
                      <Box key={l.href} component={Link} href={l.href} sx={{ ...pillBtn(false), py: 1, fontSize: "0.9rem" }}>
                        {l.label} <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
              {s.aside && (
                <Box sx={{ p: { xs: 2.5, md: 3 }, borderRadius: `${UI.radius}px`, bgcolor: UI.white, border: `1px solid ${UI.border}`, boxShadow: UI.shadow }}>
                  <Box component="h3" sx={{ m: 0, mb: 1.5, fontSize: "1.05rem", fontWeight: 800, color: T.ink }}>{s.aside.title}</Box>
                  <Box component="dl" sx={{ m: 0, "& > div": { py: 1.1, borderTop: `1px solid ${T.border}` }, "& > div:first-of-type": { borderTop: 0 } }}>
                    {s.aside.rows.map(([k, v]) => (
                      <div key={k}>
                        <Box component="dt" sx={{ fontSize: "0.78rem", fontWeight: 700, color: T.muted }}>{k}</Box>
                        <Box component="dd" sx={{ m: 0, mt: 0.25, fontSize: "0.95rem", fontWeight: 700, color: T.ink }}><KeepUnits text={v} /></Box>
                      </div>
                    ))}
                  </Box>
                </Box>
              )}
            </Box>
          </Box>
        );
      })}
    </>
  );
}

/** FAQ: the site-wide FaqSection (icon per question, FAQPage JSON-LD, header width) */
export function FaqBlock({ title, items, grey = true }: { title: string; items: Faq[]; grey?: boolean }) {
  return <FaqSection title={title} bg={grey ? "surface" : "white"} items={items.map((f) => ({ q: f.q, a: f.a, icon: ICONS[f.icon] }))} />;
}

export function CtaBand({ title, text, wa }: { title: string; text: string; wa: string }) {
  return (
    <Box component="section" aria-labelledby="h2-cta" sx={{ py: { xs: 7, md: 9 } }}>
      <Box sx={wrap}>
        <Box sx={{ p: { xs: 3.5, md: 6 }, borderRadius: `${UI.radius + 8}px`, background: `linear-gradient(120deg, ${UI.tintStrong} 0%, ${UI.white} 70%)`, border: `1px solid ${UI.border}`, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, justifyContent: "space-between", gap: 3 }}>
          <Box sx={{ maxWidth: 640 }}>
            <H2 id="h2-cta">{title}</H2>
            <Lead>{text}</Lead>
          </Box>
          <Box sx={{ display: "flex", gap: 1.25, flexWrap: "wrap" }}>
            <Box component={Link} href="/contact" sx={pillBtn(true)}>Contact our team <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} /></Box>
            <Box component="a" href={WHATSAPP(wa)} target="_blank" rel="noopener" sx={pillBtn(false)}>Ask on WhatsApp</Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
