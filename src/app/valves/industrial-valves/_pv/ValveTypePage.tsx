"use client";

// Type page for a process or sealed valve range: the range's TypeConfig shown in the one type page
// design of the site (_type/TypePage, the Needle Valves layout). Hubs keep TypeView.
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import TypePage from "@/src/app/_type/TypePage";
import type { TypeCfg } from "@/src/app/_type/types";
import { Section } from "@/src/components/ui";
import { UI } from "@/src/theme/brand";
import type { TypeConfig } from "./TypeView";

export default function ValveTypePage({ c, specs, models, total, modelsLabel, visual }: {
  c: TypeConfig; specs: [string, string][]; models: string; total: number; modelsLabel?: string; visual?: TypeCfg["visual"];
}) {
  return (
    <TypePage config={{
      kicker: c.kicker, h1: c.h1, lead: c.lead, specs, models, total, modelsLabel, brands: [],
      visual: visual ?? { img: c.heroImg, alt: c.heroAlt },
      series: {
        kicker: "The range", title: c.series.title, lead: c.series.lead.replace(/Each card/g, "Each one").replace("The MARS card", "The MARS row"),
        items: c.series.items.map((s) => ({ key: s.key, name: s.title, brand: s.brand, logo: s.brandLogo, note: s.text, img: s.img, href: s.href, figure: s.badge ?? s.tags[1] ?? s.tags[0], side: s.tags[0] !== (s.badge ?? s.tags[1] ?? s.tags[0]) ? s.tags[0] : undefined, tags: s.sub.split(" · ").filter((x) => x && x !== s.brand).concat(s.badge ? s.tags.slice(1) : s.tags.slice(2)).slice(0, 4) })),
      },
      which: { title: c.which.title, rows: c.which.rows.map((w) => ({ job: w.need, pick: w.pick, href: w.href })) },
      about: { title: c.intro.h2, paras: [c.intro.text] },
      points: c.notes && { kicker: "Specifying", title: c.notes.title, lead: c.notes.lead, items: c.notes.items.map((n) => ({ icon: FactCheckOutlinedIcon, title: n.heading, text: n.text })) },
      faq: c.faq, guides: c.guides.filter((g) => !g.external), cta: c.cta,
    }}>
      {c.brands && (
        <Section id="brands" eyebrow="Brands" title={c.brands.title}>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" }, gap: 1.5 }}>
            {c.brands.items.map((b) => (
              <Box key={b.name} component={b.external ? "a" : Link} href={b.href} {...(b.external ? { target: "_blank", rel: "noopener" } : {})} sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 2, borderRadius: "18px", bgcolor: UI.white, border: `1px solid ${UI.border}`, textDecoration: "none", "&:hover": { borderColor: UI.action } }}>
                {b.logo && <Box component="img" src={b.logo} alt={b.name} loading="lazy" sx={{ height: 34, width: 90, objectFit: "contain", flexShrink: 0 }} />}
                <Box sx={{ minWidth: 0 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, fontWeight: 800, fontSize: "0.95rem", color: UI.ink }}>{b.name}{b.external && <ArrowOutwardRoundedIcon sx={{ fontSize: 14, color: UI.action }} />}</Box>
                  <Box sx={{ fontSize: "0.85rem", color: UI.body }}>{b.text}</Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Section>
      )}
    </TypePage>
  );
}
