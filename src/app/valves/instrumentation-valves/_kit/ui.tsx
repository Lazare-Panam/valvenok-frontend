"use client";

// Building blocks shared by the overview, model list and product pages:
// icon map, text sections, FAQ (icon per question + FAQPage JSON-LD) and the
// closing call to action. Styling follows the Hydrogen hub (HydrogenHub.tsx).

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
import { wrap, Kicker, H2, Lead, pillBtn } from "@/src/app/hydrogen-cryogenic/components/HydrogenHub";
import { T } from "@/src/app/Landing/modern/tokens";
import type { Faq, IconName, Section } from "./types";

export const ICONS: Record<IconName, typeof SpeedOutlinedIcon> = {
  speed: SpeedOutlinedIcon, build: BuildOutlinedIcon, tune: TuneOutlinedIcon, shield: ShieldOutlinedIcon, plumbing: PlumbingOutlinedIcon,
  verified: VerifiedOutlinedIcon, help: HelpOutlineOutlinedIcon, compare: CompareArrowsOutlinedIcon, lock: LockOutlinedIcon, water: WaterDropOutlinedIcon,
  hub: HubOutlinedIcon, science: ScienceOutlinedIcon, support: SupportAgentOutlinedIcon, settings: SettingsOutlinedIcon, straighten: StraightenOutlinedIcon,
  thermostat: ThermostatOutlinedIcon, swap: SwapHorizOutlinedIcon, inventory: Inventory2OutlinedIcon,
};

export const WHATSAPP = (text: string) => `https://wa.me/447368137917?text=${encodeURIComponent(text)}`;
export const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";
export { wrap, Kicker, H2, Lead, pillBtn };

export function IconTile({ name, size = 40 }: { name: IconName; size?: number }) {
  const I = ICONS[name];
  return (
    <Box sx={{ flexShrink: 0, width: size, height: size, borderRadius: "12px", bgcolor: T.greenSoft, color: T.greenDark, display: "grid", placeItems: "center" }}>
      <I sx={{ fontSize: Math.round(size * 0.52) }} />
    </Box>
  );
}

const tableSx = {
  width: "100%", borderCollapse: "collapse", fontSize: "0.92rem",
  "& th": { textAlign: "left", px: 2, py: 1.4, bgcolor: T.surface, color: T.ink, fontWeight: 800, borderBottom: `1px solid ${T.border}`, verticalAlign: "bottom" },
  "& td": { px: 2, py: 1.4, color: T.body, borderBottom: `1px solid ${T.border}`, verticalAlign: "top", lineHeight: 1.55 },
  "& td:first-of-type": { color: T.ink, fontWeight: 700 },
  "& tr:last-of-type td": { borderBottom: 0 },
} as const;

export function DataTable({ head, rows, caption }: { head: string[]; rows: string[][]; caption?: string }) {
  return (
    <Box sx={{ mt: 2.5, borderRadius: "18px", border: `1px solid ${T.border}`, bgcolor: "#fff", overflowX: "auto" }}>
      <Box component="table" sx={tableSx}>
        {caption && <Box component="caption" sx={{ captionSide: "bottom", textAlign: "left", px: 2, py: 1.25, fontSize: "0.82rem", color: T.muted }}>{caption}</Box>}
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r.join("|")}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
      </Box>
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
          <Box key={s.id} component="section" id={s.id} aria-labelledby={`h2-${s.id}`} sx={{ scrollMarginTop: 160, py: { xs: 6, md: 8 }, bgcolor: grey ? T.surface : "#fff" }}>
            <Box sx={{ ...wrap, display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: s.aside ? "minmax(0,1.5fr) minmax(0,1fr)" : "minmax(0,1fr)" }, gap: { xs: 3, md: 6 }, alignItems: "start" }}>
              <Box sx={{ minWidth: 0 }}>
                <Kicker>{s.kicker}</Kicker>
                <H2 id={`h2-${s.id}`}>{s.title}</H2>
                {s.paras?.map((p) => (
                  <Box key={p.slice(0, 40)} component="p" sx={{ m: 0, mt: 1.5, maxWidth: 820, fontSize: "1rem", lineHeight: 1.7, color: T.body }}>{p}</Box>
                ))}
                {s.bullets && (
                  <Box component="ul" sx={{ m: 0, mt: 2, pl: 0, listStyle: "none", display: "grid", gap: 1, maxWidth: 820 }}>
                    {s.bullets.map((b) => (
                      <Box component="li" key={b} sx={{ display: "flex", gap: 1.25, color: T.body, lineHeight: 1.6 }}>
                        <Box component="span" sx={{ mt: "9px", flexShrink: 0, width: 7, height: 7, borderRadius: "50%", bgcolor: T.green }} />
                        <span>{b}</span>
                      </Box>
                    ))}
                  </Box>
                )}
                {s.points && (
                  <Box sx={{ mt: 3, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: s.points.length > 3 ? "repeat(4, 1fr)" : "repeat(3, 1fr)" }, gap: 2 }}>
                    {s.points.map((p) => (
                      <Box key={p.title} sx={{ p: 2.5, borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${T.border}` }}>
                        <IconTile name={p.icon} />
                        <Box component="h3" sx={{ m: 0, mt: 1.5, fontSize: "1.02rem", fontWeight: 800, color: T.ink }}>{p.title}</Box>
                        <Box component="p" sx={{ m: 0, mt: 0.75, fontSize: "0.92rem", lineHeight: 1.6, color: T.body }}>{p.text}</Box>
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
                <Box sx={{ p: { xs: 2.5, md: 3 }, borderRadius: "22px", bgcolor: "#fff", border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
                  <Box component="h3" sx={{ m: 0, mb: 1.5, fontSize: "1.05rem", fontWeight: 800, color: T.ink }}>{s.aside.title}</Box>
                  <Box component="dl" sx={{ m: 0, "& > div": { py: 1.1, borderTop: `1px solid ${T.border}` }, "& > div:first-of-type": { borderTop: 0 } }}>
                    {s.aside.rows.map(([k, v]) => (
                      <div key={k}>
                        <Box component="dt" sx={{ fontSize: "0.78rem", fontWeight: 700, color: T.muted }}>{k}</Box>
                        <Box component="dd" sx={{ m: 0, mt: 0.25, fontSize: "0.95rem", fontWeight: 700, color: T.ink }}>{v}</Box>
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

export function FaqBlock({ title, items, grey = true }: { title: string; items: Faq[]; grey?: boolean }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <Box component="section" id="faq" aria-labelledby="h2-faq" sx={{ scrollMarginTop: 160, py: { xs: 7, md: 10 }, bgcolor: grey ? T.surface : "#fff" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Box sx={{ ...wrap, maxWidth: 900 }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Kicker>FAQ</Kicker>
          <H2 id="h2-faq">{title}</H2>
        </Box>
        <Box sx={{ display: "grid", gap: 1.25 }}>
          {items.map((f, i) => (
            <Box
              component="details"
              key={f.q}
              open={i === 0}
              sx={{
                borderRadius: "16px", bgcolor: "#fff", border: `1px solid ${T.border}`,
                "& summary": { listStyle: "none", cursor: "pointer", px: 2.5, py: 2, fontWeight: 700, color: T.ink, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 },
                "& summary::-webkit-details-marker": { display: "none" },
                "& summary::after": { content: '"+"', flexShrink: 0, width: 28, height: 28, borderRadius: "50%", bgcolor: T.greenSoft, color: T.greenDark, fontWeight: 800, display: "grid", placeItems: "center", lineHeight: "28px", textAlign: "center" },
                "&[open] summary::after": { content: '"–"' },
              }}
            >
              <Box component="summary">
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.75 }}>
                  <IconTile name={f.icon} />
                  <Box component="h3" sx={{ m: 0, font: "inherit" }}>{f.q}</Box>
                </Box>
              </Box>
              <Box component="p" sx={{ m: 0, pl: { xs: 2.5, sm: "78px" }, pr: 2.5, pb: 2.25, color: T.body, lineHeight: 1.7 }}>{f.a}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export function CtaBand({ title, text, wa }: { title: string; text: string; wa: string }) {
  return (
    <Box component="section" aria-labelledby="h2-cta" sx={{ py: { xs: 7, md: 9 } }}>
      <Box sx={wrap}>
        <Box sx={{ p: { xs: 3.5, md: 6 }, borderRadius: "28px", background: "linear-gradient(120deg, #EAF8E4 0%, #EAF4FF 55%, #FFF7DD 100%)", border: `1px solid ${T.border}`, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, justifyContent: "space-between", gap: 3 }}>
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
