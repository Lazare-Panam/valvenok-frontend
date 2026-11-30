"use client";

import * as React from "react";
import { Box } from "@mui/material";
import { T } from "@/src/app/Landing/modern/tokens";
import {
  ArticleLayout,
  Lead,
  H2,
  H3,
  P,
  A,
  UL,
  KeyTakeaways,
  DataTable,
  Callout,
  FAQ,
  CTA,
  RelatedLinks,
} from "../components/Article";

// Copy from Section D of the 30 Nov 2026 content gaps doc. Susin figures match
// /actuators/pneumatic; KOSAPLUS AD/AS and RD/RS are on kosaplus.co.uk; SPAC
// rack and pinion matches the /actuators brands section.

const SLUG = "/news/scotch-yoke-vs-rack-and-pinion-actuator";
const URL = `https://www.valvenok.com${SLUG}`;
const IMG = "https://pblol2.blob.core.windows.net/valvenok-images";
const COVER = `${IMG}/blogs/scotch-yoke-vs-rack-and-pinion-actuator.jpg`;
const HEADLINE = "Scotch Yoke vs Rack and Pinion Actuators: How They Differ and Which to Choose";
const DESCRIPTION =
  "How scotch yoke and rack and pinion pneumatic actuators work, how their torque curves differ, and which suits your valve. With a comparison table and FAQ.";

/* ───────────── torque curves ───────────── */

function TorqueCurves() {
  // Output torque against travel, 0° to 90°. Scotch yoke: U-shape. Rack and pinion: flat.
  const x0 = 70, x1 = 560, yTop = 40, yBot = 250;
  const X = (deg: number) => x0 + ((x1 - x0) * deg) / 90;
  const yoke = Array.from({ length: 31 }, (_, i) => {
    const d = i * 3;
    const r = 1 / Math.cos(((d - 45) * Math.PI) / 180) ** 2; // lever arm longest at the ends
    return `${X(d)},${yBot - 70 - (r - 1) * 110}`;
  }).join(" ");
  const yRp = yBot - 110;
  return (
    <Box component="figure" sx={{ my: 4, mx: 0, p: { xs: 2, md: 3 }, borderRadius: "18px", border: `1px solid ${T.border}`, bgcolor: "#FBFCFB" }}>
      <Box component="svg" viewBox="0 0 600 300" role="img" aria-label="Output torque through 90 degrees: the scotch yoke curve is U-shaped, highest at 0 and 90 degrees; the rack and pinion line is flat" sx={{ width: "100%", maxWidth: 720, height: "auto", display: "block", mx: "auto" }}>
        <line x1={x0} y1={yBot} x2={x1} y2={yBot} stroke="#9AA9A0" strokeWidth="1.5" />
        <line x1={x0} y1={yBot} x2={x0} y2={yTop - 10} stroke="#9AA9A0" strokeWidth="1.5" />
        {[0, 45, 90].map((d) => (
          <text key={d} x={X(d)} y={yBot + 20} textAnchor="middle" style={{ fontSize: 12, fill: T.muted }}>{d}°</text>
        ))}
        <text x={(x0 + x1) / 2} y={yBot + 42} textAnchor="middle" style={{ fontSize: 13, fill: T.muted }}>Valve travel</text>
        <text x={24} y={(yTop + yBot) / 2} textAnchor="middle" transform={`rotate(-90 24 ${(yTop + yBot) / 2})`} style={{ fontSize: 13, fill: T.muted }}>Output torque</text>
        <polyline points={yoke} fill="none" stroke={T.green} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        <line x1={x0} y1={yRp} x2={x1} y2={yRp} stroke="#7CB9F0" strokeWidth="4" strokeLinecap="round" />
        <text x={X(8)} y={yTop + 4} style={{ fontSize: 13, fill: T.greenDark, fontWeight: 800 }}>Scotch yoke: highest at the ends</text>
        <text x={X(45)} y={yRp - 12} textAnchor="middle" style={{ fontSize: 13, fill: "#2F6FA8", fontWeight: 800 }}>Rack and pinion: roughly constant</text>
      </Box>
      <Box component="figcaption" sx={{ mt: 1.5, fontSize: "0.85rem", color: T.muted }}>
        Figure 1. Output torque through the 90° stroke (illustrative). A scotch yoke gives its most torque at break-out and seating; a rack and pinion gives about the same torque throughout.
      </Box>
    </Box>
  );
}

/* ───────────── content ───────────── */

const TAKEAWAYS = [
  "Rack and pinion gives roughly constant torque through the stroke, in a compact body. It is usually the economical choice for small and mid-size valves.",
  "Scotch yoke gives peak torque at the start and end of the stroke and less in the middle, matching how most quarter-turn valves behave. It reaches far higher torques.",
  "Size a scotch yoke on its mid-stroke (minimum) torque against the valve's running torque, not just on break-out.",
  "Both come double acting or spring return and mount to ISO 5211.",
];

const COMPARE = {
  head: ["", "Rack and pinion", "Scotch yoke"],
  rows: [
    ["Torque curve", "Roughly constant through 90°", "Highest at 0° and 90°, lowest mid-stroke"],
    ["Torque range", "Small to mid; typically up to a few thousand Nm", "Small to very large; Susin HD to 120,867 Nm"],
    ["Size and weight", "Compact for low torques", "More efficient at high torques"],
    ["Best valves", "Small and mid-size ball and butterfly valves", "Large ball, plug and butterfly valves; high break-out torque; pipeline and process isolation"],
    ["Modulating duty", "Good: constant torque helps positioning", "Possible; check torque at the control positions"],
    ["Cost", "Usually lower on small valves", "Usually lower at high torque"],
    ["Fail-safe", "Double acting or spring return", "Double acting or spring return"],
    ["Mounting", "ISO 5211 / NAMUR", "ISO 5211 / NAMUR"],
  ],
};

const FAQS = [
  { q: "Is a scotch yoke actuator better than rack and pinion?", a: "Neither is better overall. Scotch yoke suits high-torque valves because it puts its torque where the valve needs it; rack and pinion suits smaller valves and is more compact and economical there." },
  { q: "Why does a scotch yoke have less torque in the middle of the stroke?", a: "The lever arm between the sliding block and the shaft centre is shortest at mid-stroke, so the same piston force produces less torque. Most quarter-turn valves need less torque there anyway." },
  { q: "Can a rack and pinion actuator be used on a large valve?", a: "It can, but it has to be sized for the valve's highest torque across the whole stroke, so it often ends up much larger than a scotch yoke would be. Above a few thousand Nm, scotch yoke is normally more practical." },
  { q: "Are both types available as spring return?", a: "Yes. Both come double acting or spring return (fail-open or fail-closed)." },
  { q: "Is a pneumatic actuator a rotary actuator?", a: "A quarter-turn pneumatic actuator, whether scotch yoke or rack and pinion, is a type of rotary actuator. Pneumatic cylinders that push and pull are linear actuators." },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      headline: HEADLINE,
      description: DESCRIPTION,
      mainEntityOfPage: URL,
      image: COVER,
      datePublished: "2026-11-30",
      dateModified: "2026-11-30",
      author: { "@type": "Organization", name: "Valvenok" },
      publisher: {
        "@type": "Organization",
        name: "Valvenok Ltd",
        logo: { "@type": "ImageObject", url: `${IMG}/valvenok-new-logo.jpeg` },
      },
      inLanguage: "en-GB",
      about: ["scotch yoke actuator", "rack and pinion actuator", "pneumatic rotary actuator", "quarter-turn actuator"],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function ScotchYokeVsRackPinionPage() {
  return (
    <ArticleLayout
      schema={schema}
      meta={{
        slug: SLUG,
        category: "Technical Guide",
        title: HEADLINE,
        dek: "How each mechanism turns air into 90° of rotation, why the torque curve matters, and which one suits your valve.",
        date: "November 2026",
        readMinutes: 7,
        cover: COVER,
        coverAlt: "Scotch yoke vs rack and pinion pneumatic actuators",
      }}
    >
      <Lead>
        Scotch yoke and rack and pinion are the two mechanisms behind almost every pneumatic quarter-turn actuator. Both
        turn air pressure into 90° of rotation to open and close ball, butterfly and plug valves. Where they differ is in
        how torque is delivered through the stroke, and that decides which one suits your valve.
      </Lead>

      <KeyTakeaways items={TAKEAWAYS} />

      <H2>How a rack and pinion actuator works</H2>
      <P>
        Air enters the centre chamber and pushes two opposed pistons outwards. Each piston carries a toothed rack that
        engages a central pinion gear on the output shaft, so as the pistons move apart, the pinion turns. Reversing the
        air (or letting the springs return) drives the pistons back and rotates the shaft the other way.
      </P>
      <P>
        Because the gear teeth always engage at the same radius, the output torque stays roughly constant across the full
        90°. The design is compact and symmetrical, and suits frequent cycling.
      </P>

      <H2>How a scotch yoke actuator works</H2>
      <P>
        A single piston drives a rod in a straight line. The rod carries a sliding block that runs in a slot in a yoke
        fixed to the output shaft. As the block moves along the slot, it turns the yoke. The effective lever arm is longest
        at each end of the stroke and shortest in the middle, so torque is highest at 0° and 90° and lowest around 45°.
        This is the “U-shaped” torque curve.
      </P>
      <P>
        Canted-yoke designs angle the slot so that more torque is available at the break position and less is wasted at
        the end, which can allow a smaller actuator when the valve’s torque profile suits it.
      </P>

      <H2>Why the torque curve matters</H2>
      <TorqueCurves />
      <P>
        Most quarter-turn valves need the most torque to unseat (break-out) and to reseat at the end of travel, with lower
        running torque in between. A scotch yoke’s curve follows that shape naturally, so it can deliver high break-out
        torque without being oversized through mid-stroke. A rack and pinion has to be sized for the highest point on the
        valve curve across the whole stroke, which on large or high-friction valves means a much bigger unit. For the full
        sizing method, see our <A href="/news/valve-actuator-sizing-torque-guide">valve actuator sizing guide</A>.
      </P>

      <H2>Scotch yoke vs rack and pinion at a glance</H2>
      <DataTable {...COMPARE} />

      <H2>Which should you choose?</H2>
      <H3>Choose rack and pinion when:</H3>
      <UL
        items={[
          "the valve is small to mid-size and its torque demand is moderate",
          "space is tight and you want a compact, symmetrical unit",
          "the valve cycles often or is used for modulating control",
          "cost matters on a high volume of small automated valves",
        ]}
      />
      <H3>Choose scotch yoke when:</H3>
      <UL
        items={[
          "break-out or seating torque is high: large ball valves, plug valves, metal-seated or high-pressure-differential service",
          "you need spring return at high torque, where a rack and pinion spring pack would be very large",
          "the duty is heavy-duty process or pipeline isolation",
        ]}
      />

      <H2>Spring return on each type</H2>
      <P>
        In both designs, springs drive the valve to its fail position when air is lost. On a spring-return actuator, check
        two separate strokes: the air stroke (air compressing the springs while turning the valve) and the spring stroke
        (springs alone turning the valve back). The weakest point is usually the spring’s end torque, when the springs are
        most extended. Our <A href="/news/valve-actuator-sizing-torque-guide">sizing guide</A> covers this in detail.
      </P>
      <Callout type="tip" title="Check both strokes">
        A spring-return actuator that passes on the air stroke can still fail on the spring stroke. Compare the spring end
        torque with the valve’s seating torque, with your safety factor applied.
      </Callout>

      <H2>Our ranges</H2>
      <UL
        items={[
          <>
            <strong>Susin I-Tork scotch yoke:</strong> MHD micro (63–1,474 Nm), PDS (10–4,000 Nm) and HD heavy duty
            (132–120,867 Nm), double acting or spring return. See <A href="/actuators/pneumatic">pneumatic actuators</A>.
          </>,
          <>
            <strong>KOSAPLUS:</strong> AD/AS scotch yoke and RD/RS rack and pinion actuators. See{" "}
            <A href="https://www.kosaplus.co.uk/">kosaplus.co.uk</A>.
          </>,
          <>
            <strong>SPAC Pneumatic:</strong> spring-return rack and pinion pneumatic actuators. See{" "}
            <A href="https://www.spacpneumatic.co.uk/">spacpneumatic.co.uk</A>.
          </>,
          <>
            <strong>Accessories:</strong> <A href="/actuators/accessories">limit switch boxes</A> and mounting for a
            complete automated valve.
          </>,
        ]}
      />

      <FAQ items={FAQS} />

      <CTA
        title="Not sure which to specify?"
        body="Send us the valve type, size, torque data (or make and model), air supply pressure and fail position, and we will size and quote the actuator."
        primary={{ label: "Request a quote", href: "/contact" }}
        secondary={{ label: "View pneumatic actuators", href: "/actuators/pneumatic" }}
      />

      <RelatedLinks
        links={[
          { label: "How to choose a valve actuator", href: "/news/how-to-choose-a-valve-actuator" },
          { label: "Valve actuator sizing explained", href: "/news/valve-actuator-sizing-torque-guide" },
          { label: "All valve actuators", href: "/actuators" },
          { label: "Pneumatic actuators", href: "/actuators/pneumatic" },
        ]}
      />
    </ArticleLayout>
  );
}
