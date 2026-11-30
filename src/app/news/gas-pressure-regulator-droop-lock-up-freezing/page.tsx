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
  Finder,
  Checklist,
  Figure,
  FAQ,
  CTA,
  RelatedLinks,
} from "../components/Article";

// Product examples are the Pietro Fiorentini regulators listed on
// /instrumentation/gas-pressure-regulator/products (Dival 160 AP, Staflux 185,
// Staflux 187, ATF 15) and the VS/AM 58 relief valve from our partnership post.
// The four problems are illustrative scenarios, not customer case studies.

const SLUG = "/news/gas-pressure-regulator-droop-lock-up-freezing";
const URL = `https://www.valvenok.com${SLUG}`;
const IMG = "https://pblol2.blob.core.windows.net/valvenok-images";
const COVER = "https://pblol2.blob.core.windows.net/valvenok-images/blogs/gas-pressure-regulator-droop-lock-up-freezing.jpg";
const PRODUCTS = "/instrumentation/gas-pressure-regulator/products";
const HEADLINE = "Why Gas Pressure Regulators Drift: Droop, Lock-Up and Freezing Explained";
const DESCRIPTION =
  "Why gas regulators sag, creep and freeze: droop, lock-up and Joule-Thomson cooling explained, how to read AC and SG classes, and what safety devices to specify.";

/* ───────────── droop and lock-up curve ───────────── */

function DroopCurve() {
  // Outlet pressure against flow. Set point dashed; lock-up at zero flow above it; droop at high flow below it.
  const x0 = 70, x1 = 560, yTop = 40, yBot = 250;
  const ySet = 130;
  return (
    <Box component="figure" sx={{ my: 4, mx: 0, p: { xs: 2, md: 3 }, borderRadius: "18px", border: `1px solid ${T.border}`, bgcolor: "#FBFCFB" }}>
      <Box component="svg" viewBox="0 0 600 300" role="img" aria-label="Gas regulator outlet pressure curve: lock-up above set pressure at zero flow, a flat band across the working range, and droop below set pressure at high flow" sx={{ width: "100%", height: "auto", display: "block" }}>
        {/* accuracy band */}
        <rect x={x0} y={ySet - 22} width={x1 - x0} height={44} fill="#E6F6E0" />
        <text x={x1 - 6} y={ySet - 28} textAnchor="end" style={{ fontSize: 12, fill: T.greenDark, fontWeight: 700 }}>Accuracy band (AC)</text>
        {/* axes */}
        <line x1={x0} y1={yBot} x2={x1} y2={yBot} stroke="#9AA9A0" strokeWidth="1.5" />
        <line x1={x0} y1={yBot} x2={x0} y2={yTop - 10} stroke="#9AA9A0" strokeWidth="1.5" />
        <text x={(x0 + x1) / 2} y={yBot + 32} textAnchor="middle" style={{ fontSize: 13, fill: T.muted }}>Flow</text>
        <text x={24} y={(yTop + yBot) / 2} textAnchor="middle" transform={`rotate(-90 24 ${(yTop + yBot) / 2})`} style={{ fontSize: 13, fill: T.muted }}>Outlet pressure</text>
        {/* set point */}
        <line x1={x0} y1={ySet} x2={x1} y2={ySet} stroke="#7A8A80" strokeDasharray="6 5" />
        <text x={x0 + 8} y={ySet + 16} style={{ fontSize: 12, fill: T.body, fontWeight: 700 }}>Set pressure</text>
        {/* lock-up rise at zero flow */}
        <line x1={x0} y1={ySet} x2={x0} y2={ySet - 62} stroke="#D3202F" strokeWidth="3" strokeDasharray="3 4" />
        <circle cx={x0} cy={ySet - 62} r={6} fill="#D3202F" />
        <text x={x0 + 14} y={ySet - 66} style={{ fontSize: 12, fill: "#B01523", fontWeight: 800 }}>Lock-up (SG): flow stops, pressure rises</text>
        {/* regulator curve */}
        <path d={`M ${x0} ${ySet - 62} C ${x0 + 40} ${ySet - 20}, ${x0 + 70} ${ySet - 8}, ${x0 + 120} ${ySet - 6} S ${x1 - 170} ${ySet + 8}, ${x1 - 110} ${ySet + 22} S ${x1 - 30} ${ySet + 70}, ${x1} ${ySet + 98}`} fill="none" stroke={T.green} strokeWidth="4" strokeLinecap="round" />
        <text x={x1 - 10} y={ySet + 118} textAnchor="end" style={{ fontSize: 12, fill: T.greenDark, fontWeight: 800 }}>Droop: high flow, pressure sags</text>
      </Box>
      <Box component="figcaption" sx={{ mt: 1.5, fontSize: "0.85rem", color: T.muted }}>
        Figure 1. Outlet pressure against flow (illustrative). The accuracy class AC limits the band across the declared flow range; the lock-up class SG limits the rise when flow stops.
      </Box>
    </Box>
  );
}

/* ───────────── content ───────────── */

const TAKEAWAYS = [
  "Droop is the fall in outlet pressure as flow rises. Lock-up is the rise in outlet pressure when flow stops. Accuracy class AC and lock-up class SG put numbers on them.",
  "Direct-acting and pilot-operated regulators trade simplicity against accuracy over a wide flow range.",
  "A regulator can fail open or fail closed. A fail-open design needs a safety device downstream, such as a slam-shut valve or a monitor regulator.",
  "A slam-shut valve stops flow at a preset pressure. A relief valve vents small, temporary overpressure. They do different jobs.",
  "Large pressure drops cool the gas and can freeze moisture. Reducing in stages, heating or drier gas can help.",
  "Size for the full flow range, with the lowest inlet pressure at the highest flow, and specify the classes and standards your application needs.",
];

const CLASSES = {
  head: ["Term", "What it describes", "How to read it"],
  rows: [
    ["Accuracy class AC", "The deviation of outlet pressure from the set value, across the declared flow range, as a percentage", "A lower number is tighter control. “AC up to 5” means deviation of up to ±5%"],
    ["Lock-up pressure class SG", "The maximum rise in outlet pressure above the set value once flow stops and the valve closes", "A lower number means less creep. “SG up to 10” allows up to 10% above set"],
    ["Lock-up pressure zone class SZ", "The zone above the set pressure within which the regulator must reseat as flow falls to zero", "Declared by the manufacturer"],
  ],
};

const TYPES = {
  head: ["", "Direct-acting", "Pilot-operated"],
  rows: [
    ["How it works", "Outlet pressure acts on a diaphragm against a spring, moving the valve directly", "A small pilot senses outlet pressure and controls the loading on the main valve"],
    ["Accuracy", "Adequate for many duties; the direct-operated models we list are rated AC up to 5", "Generally tighter over a wide flow range"],
    ["Complexity", "Simpler", "More components, including the pilot and sensing line"],
    ["Typical use", "Civil and industrial supply, transmission and distribution, instrument gas", "Medium and high pressure, higher capacities and tighter accuracy"],
  ],
};

const DEVICES = {
  head: ["Device", "What it does", "When it’s needed"],
  rows: [
    ["Slam-shut valve", "Quickly stops gas flow when the monitored pressure reaches a preset limit. Covered by EN 14382", "Where sustained overpressure downstream is not acceptable"],
    ["Relief valve", "Vents gas when system pressure exceeds the set value because of temporary events, such as thermal expansion or pressure shocks", "To cope with small, temporary rises. It doesn’t replace a slam-shut"],
    ["Monitor regulator", "A second regulator in series, set slightly higher. It takes over if the working regulator fails open", "Where supply must continue after a failure"],
  ],
};

const SPEC = {
  head: ["Item", "What to state", "Why it matters"],
  rows: [
    ["Gas", "Type, composition, moisture and cleanliness, including any hydrogen blend", "Sets the materials and filtration"],
    ["Inlet pressure", "Minimum and maximum", "The lowest inlet at the highest flow decides the size"],
    ["Outlet pressure", "Set pressure and range", "Sets the spring or pilot range"],
    ["Flow", "Minimum and maximum", "Decides the size and the accuracy at both ends"],
    ["Classes", "The accuracy class AC, lock-up class SG and zone class SZ you need", "Puts numbers on droop and lock-up"],
    ["Failure mode and safety devices", "Fail-open or fail-close, and slam-shut, relief and monitor requirements", "Decides the protection"],
    ["Temperature", "Minimum and maximum ambient and gas temperatures", "Flags freezing risk"],
    ["Standards", "EN 334, EN 14382, and EN 12186 or EN 12279 for stations and installations, with the edition", "Defines the design and test basis"],
    ["Connections", "Size and type, for example ASME B16.5 flange class and facing", "Matches the pipework"],
  ],
};

const CHECKLIST = [
  "Gas type and composition, moisture, filtration, hydrogen content",
  "Minimum and maximum inlet pressure",
  "Set outlet pressure and adjustment range",
  "Minimum and maximum flow",
  "Accuracy class AC, lock-up class SG and zone class SZ required",
  "Fail-open or fail-close, plus slam-shut, relief or monitor requirements",
  "Minimum and maximum ambient and gas temperatures",
  "Standards and editions (EN 334, EN 14382, EN 12186 / EN 12279)",
  "Connection size and type",
];

const FAQS = [
  { q: "What does a gas pressure regulator do?", a: "A gas pressure regulator reduces a higher, variable inlet pressure to a lower, steady outlet pressure, and holds that outlet pressure as demand changes. It does this with a diaphragm, a setting spring or pilot, and a valve that opens and closes in response to the downstream pressure." },
  { q: "What is regulator droop?", a: "Droop is the fall in outlet pressure as flow rises, because the regulator needs a small pressure error to open its valve further. Accuracy class AC limits that deviation, as a percentage of the set pressure, across the flow range the manufacturer declares." },
  { q: "What is lock-up pressure?", a: "Lock-up pressure is the outlet pressure a regulator settles at when flow stops and the valve closes. It sits above the set pressure, because the seat needs a closing force. Lock-up pressure class SG states the maximum permitted rise above the set value, as a percentage." },
  { q: "What does accuracy class AC mean?", a: "Accuracy class AC, used in EN 334, states how far the outlet pressure may deviate from the set value, as a percentage, across the flow range the manufacturer declares. A lower number means tighter control. For example, AC 5 allows up to 5% deviation, and AC 1 up to 1%." },
  { q: "What is the difference between a slam-shut valve and a relief valve?", a: "A slam-shut valve stops gas flow when the pressure it monitors reaches a preset limit, protecting downstream equipment from sustained overpressure. A relief valve vents a small amount of gas to cope with temporary rises, such as thermal expansion or pressure shocks. Many installations use both." },
  { q: "What happens if a gas regulator diaphragm fails?", a: "It depends on the design. A fail-open regulator, such as the Pietro Fiorentini Staflux 185, opens if the main diaphragm fails, so downstream equipment must be protected by a safety device. A fail-close regulator shuts instead, which protects downstream pressure but interrupts the supply." },
  { q: "What is a monitor regulator?", a: "A monitor regulator is a second regulator in series with the working regulator, set slightly higher. If the working regulator fails open, the monitor takes over and holds the downstream pressure at its own set point. It protects against overpressure without shutting off the supply." },
  { q: "Why does a gas pressure regulator freeze?", a: "Gas cools as it expands across a regulator, and the larger the pressure drop, the greater the cooling. If the temperature falls far enough, moisture in the gas or on the body can freeze and block or stick the regulator. Heating, drier gas, or reducing the pressure in stages can help." },
  { q: "What is the difference between direct-acting and pilot-operated regulators?", a: "In a direct-acting regulator the outlet pressure acts on the diaphragm against a spring, which moves the valve directly. In a pilot-operated regulator a small pilot senses the outlet pressure and controls the loading on the main valve, which generally gives tighter accuracy over a wide flow range, with more complexity." },
  { q: "Which standard covers gas pressure regulators?", a: "EN 334 covers gas pressure regulators for inlet pressures up to 100 bar, including construction, performance, sizing, testing, documentation and marking. Slam-shut devices are covered by EN 14382, and regulating stations and installations by EN 12186 and EN 12279. Check the edition your project cites." },
  { q: "What information do you need to size a gas regulator?", a: "Gas type and composition, minimum and maximum inlet pressure, required outlet pressure, minimum and maximum flow, temperature and connection size. Size for the full flow range, with the lowest inlet pressure at the highest flow, and check the accuracy and lock-up classes the application needs." },
  { q: "Does Valvenok supply Pietro Fiorentini regulators?", a: "Yes. Valvenok is an Authorized Representative of Pietro Fiorentini and lists the Dival 160 AP, Staflux 185, Staflux 187 and ATF 15 regulators. Send your gas, pressure, flow and safety-device requirements, and we will confirm which regulator and accessories suit the duty." },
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
      about: ["gas pressure regulator", "regulator droop", "lock-up pressure", "EN 334", "slam-shut valve", "monitor regulator"],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function GasRegulatorGuidePage() {
  return (
    <ArticleLayout
      schema={schema}
      meta={{
        slug: SLUG,
        category: "Technical Guide",
        title: HEADLINE,
        dek: "Why outlet pressure sags, creeps or freezes, how to read the EN 334 classes, and what to specify, with examples from the Pietro Fiorentini range.",
        date: "November 2026",
        readMinutes: 10,
        cover: COVER,
        coverAlt: "Why gas pressure regulators drift: droop, lock-up and freezing, with Pietro Fiorentini regulators",
      }}
    >
      <Lead>
        A gas pressure regulator has one job: hold a steady downstream pressure while demand moves. When it doesn’t, the
        symptoms are familiar. Pressure sags when demand rises, pressure creeps up when demand stops, or the regulator
        ices up on a big pressure drop. Each has a specific cause and a specific fix. This guide explains droop, lock-up
        and freezing, how to read the accuracy and lock-up classes in EN 334, and what happens when a regulator fails,
        with an example from the Pietro Fiorentini range for each problem.
      </Lead>

      <KeyTakeaways items={TAKEAWAYS} />

      <Finder
        kicker="Quick answer"
        title="What is your regulator doing?"
        hint="Pick the symptom to jump to the cause."
        options={[
          { label: "Pressure sags at full demand", result: <><strong>Droop.</strong> The regulator needs a small pressure error to open further, and it grows when the regulator is undersized or the inlet pressure is low at peak flow. See problem 1.</> },
          { label: "Pressure creeps up when demand stops", result: <><strong>Lock-up</strong>, or a seat that isn’t sealing. Check the lock-up class against what downstream equipment accepts, and filter the gas. See problem 2.</> },
          { label: "Downstream pressure runs away", result: <><strong>A failed regulator</strong>, most likely a fail-open design after a diaphragm failure. It needs a slam-shut valve or a monitor regulator. See problem 3.</> },
          { label: "Frost on the body, erratic outlet", result: <><strong>Freezing</strong> from gas cooling across a large pressure drop. Reduce in stages, dry or heat the gas. See problem 4.</> },
        ]}
      />

      <H2>What does a gas pressure regulator do?</H2>
      <P>
        A gas pressure regulator reduces a higher, variable inlet pressure to a lower, steady outlet pressure, and holds
        that outlet pressure as demand changes. It does this with a diaphragm, a setting spring or pilot, and a valve that
        opens and closes in response to the downstream pressure.
      </P>
      <P>
        Every regulator balances a force from the downstream pressure against a reference force from a spring or pilot.
        When demand rises and the outlet pressure dips, the valve opens further. When demand falls and the outlet pressure
        rises, it closes. The four problems below come from the limits of that balance.
      </P>

      <H2>How is regulator performance described?</H2>
      <P>
        EN 334 covers gas pressure regulators for inlet pressures up to 100 bar. It sets requirements for construction,
        performance, sizing, testing, documentation and marking, and it classifies how well a regulator holds its set
        pressure.
      </P>
      <DataTable {...CLASSES} />
      <DroopCurve />

      <H2>Problem 1: outlet pressure sags when demand rises</H2>
      <P>
        <strong>The scenario (illustrative).</strong> A burner or process line is set at a stable outlet pressure at low
        load. At full demand the pressure falls, and equipment starts to trip or run lean.
      </P>
      <P>
        <strong>Why it happens.</strong> This is droop. A regulator needs a small pressure error to open its valve
        further, so outlet pressure falls as flow rises. If the regulator is too small, or the inlet pressure is too low at
        peak demand, the fall can be larger than the equipment tolerates.
      </P>
      <P>
        <strong>What to specify.</strong> Size the regulator for the whole flow range, using the lowest inlet pressure at
        the highest flow. Choose an accuracy class that matches what the equipment tolerates, and consider the regulator
        type:
      </P>
      <DataTable {...TYPES} />
      <Callout type="tip" title="Pietro Fiorentini example">
        The Dival 160 AP is a direct-operated regulator controlled by a diaphragm and a regulated spring, for
        high-pressure transmission and medium pressure distribution. It takes inlet pressures from 1.4 to 85 bar, sets
        outlet pressures from 0.85 to 4.5 bar and is rated AC up to 5. For larger flows, the Staflux 185 comes in 1″, 2″
        and 3″ sizes. If your duty needs tighter accuracy across a wide flow range, ask us about pilot-operated options
        from the wider Pietro Fiorentini range.
      </Callout>

      <H2>Problem 2: outlet pressure creeps up when demand stops</H2>
      <P>
        <strong>The scenario (illustrative).</strong> At night, when appliances shut down, the pressure downstream of a
        regulator rises, and a relief valve lifts or a slam-shut trips.
      </P>
      <P>
        <strong>Why it happens.</strong> This is lock-up. When flow stops the valve closes onto its seat, and the outlet
        pressure settles above the set value. How far above depends on the design, and the lock-up class SG limits it.
        Debris on the seat, or a worn or damaged seat, can make the rise bigger and can cause creep, where the pressure
        keeps climbing because the valve isn’t sealing.
      </P>
      <P>
        <strong>What to specify.</strong> Check the lock-up class against the highest pressure the downstream equipment
        can accept. Filter the gas upstream. Fit a safety device or a <A href="/valves/safety-relief-valves">relief valve</A> sized for the case where
        the regulator doesn’t seal.
      </P>
      <Callout type="tip" title="Pietro Fiorentini example">
        All four Pietro Fiorentini regulators we list, the Dival 160 AP, Staflux 185, Staflux 187 and ATF 15, are rated
        SG up to 10, so the lock-up rise is limited to 10% above the set pressure. Check that figure against the most
        sensitive equipment downstream.
      </Callout>

      <H2>Problem 3: the regulator fails and downstream pressure runs away</H2>
      <P>
        <strong>The scenario (illustrative).</strong> A diaphragm ruptures. Downstream pressure rises to inlet pressure,
        and everything on the low-pressure side is at risk.
      </P>
      <P>
        <strong>Why it happens.</strong> Regulators fail in one of two directions. A fail-open design opens the valve if
        the main diaphragm fails, so downstream pressure can climb toward inlet pressure. A fail-close design shuts
        instead, which protects the downstream side but interrupts the supply. Which is right depends on the process, and
        a fail-open design needs protection.
      </P>
      <P>
        <strong>What to specify.</strong> Decide the failure mode first, then specify the protection that goes with it:
      </P>
      <DataTable {...DEVICES} />
      <Callout type="tip" title="Pietro Fiorentini example">
        The Dival 160 AP, Staflux 185, Staflux 187 and ATF 15 are all fail-open designs. That is a design fact to plan
        around, not a flaw: the station needs a slam-shut valve or a monitor regulator downstream. For small, temporary
        rises, the Pietro Fiorentini <A href="/brands/pietro-fiorentini">VS/AM 58 relief valve</A> vents gas when the
        system pressure exceeds its set value.
      </Callout>

      <H2>Problem 4: the regulator freezes on a large pressure drop</H2>
      <P>
        <strong>The scenario (illustrative).</strong> On a cold day, with a high inlet pressure and heavy demand, frost
        builds up on a regulator and its outlet pressure becomes erratic.
      </P>
      <P>
        <strong>Why it happens.</strong> Gas cools as it expands across a regulator (the Joule-Thomson effect), and the
        bigger the pressure drop, the greater the cooling. If the temperature falls enough, moisture in the gas or on the
        body can freeze, which can block or stick the valve or the pilot. Freezing is most likely at high pressure drops
        and high flows.
      </P>
      <H3>What to specify</H3>
      <UL
        items={[
          "Reduce the pressure in stages, so each step has a smaller drop.",
          "Keep the gas dry, or filter and separate moisture upstream.",
          "Heat the gas or the regulator where the duty needs it.",
          "State the minimum ambient and gas temperatures in the specification.",
        ]}
      />
      <Callout type="tip" title="Pietro Fiorentini example">
        The ATF 15 is a spring-loaded, direct-operated regulator with an anti-freeze design: it uses the main gas flow to
        warm the seat, to prevent freezing during pressure reduction. It takes inlet pressures of 2 to 250 barg and is used
        for instrument gas, actuators, pneumatic instruments and pilot feeding.
      </Callout>
      <Figure
        src={`${IMG}/products/gas-regulator/atf.jpg`}
        alt="Pietro Fiorentini ATF 15 gas pressure regulator"
        caption="Pietro Fiorentini ATF 15: a direct-operated regulator with an anti-freeze design."
      />

      <H2>What should a regulator specification include?</H2>
      <DataTable {...SPEC} />
      <Checklist
        kicker="Copy into your RFQ"
        title="Gas pressure regulator enquiry checklist"
        items={CHECKLIST}
        emailSubject="Gas pressure regulator enquiry"
      />

      <H2>Pietro Fiorentini regulators from Valvenok</H2>
      <P>
        Pietro Fiorentini is an Italian manufacturer of gas pressure regulators and related equipment, and Valvenok is an
        Authorized Representative of Pietro Fiorentini. Our{" "}
        <A href={PRODUCTS}>gas pressure regulator range</A> lists the Dival 160 AP, Staflux 185, Staflux 187 and ATF 15,
        with their pressures, connections and classes. Selected models are marked hydrogen ready for natural gas and
        hydrogen blends; contact us to confirm the version for your duty.
      </P>

      <FAQ items={FAQS} />

      <CTA
        title="Need a regulator matched to your duty?"
        body="Send us the gas, the inlet and outlet pressures, the flow range, the accuracy and lock-up classes you need, any slam-shut, relief or monitor requirements, and the minimum temperature. We will confirm the model, size and accessories."
        primary={{ label: "Request a quote", href: "/contact" }}
        secondary={{ label: "View gas pressure regulators", href: PRODUCTS }}
      />

      <RelatedLinks
        links={[
          { label: "Valvenok announces partnership with Pietro Fiorentini", href: "/news/pietro-fiorentini-partnership" },
          { label: "Gas pressure regulators", href: "/instrumentation/gas-pressure-regulator" },
          { label: "Safety valve vs relief valve", href: "/news/safety-valve-vs-relief-valve" },
          { label: "Safety and relief valves", href: "/valves/safety-relief-valves" },
          { label: "Valve actuator sizing explained", href: "/news/valve-actuator-sizing-torque-guide" },
        ]}
      />
    </ArticleLayout>
  );
}
