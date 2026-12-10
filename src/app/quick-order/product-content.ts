import { PRODUCTS, ProductQuickOrder } from "./product";
import { endShort, endText, getProductFacts, getValveDetail, SEAL_TEXT, SpecRow, STANDARD_TEXT, Variant } from "./product-facts";

export interface ProductContent {
  metaTitle: string;
  metaDescription: string;
  longDescription: string;
  keyFeatures: string[];
  applications: string;
  /** Plain-English overview paragraphs shown in the description tab. */
  overview: string[];
  /** Spec table rows, worked out end by end from the part number. */
  specRows: SpecRow[];
  /** Other catalogue versions of the part (sizes, end types) to link to. */
  variants: Variant[];
}

// Google truncates around here — keep title's own text (before " | Valvenok"
// is appended by the layout) under this, and description under this.
const MAX_TITLE = 49; // 60 (site rule; Google cuts off around there) minus 11 chars for " | Valvenok"
const MAX_DESC = 155;

// Optional hand-tuned overrides for specific SKUs that deserve bespoke copy
// (e.g. a flagship product). Leave empty by default — everything else is
// generated automatically from PRODUCTS below. Only add entries here when
// you actually want to override the generic result for that one SKU.
const OVERRIDES: Partial<Record<string, Partial<ProductContent>>> = {
  "PCV-08-SS-FF": {
    metaDescription: "PANAM PCV-08-SS-FF poppet check valve: 1/2\" female NPT ends, 1/3 psi cracking pressure, 6,000 psi (414 bar), FKM O-ring, SS316. Send an enquiry to Valvenok.",
  },
};


// What each fitting type is for, in plain terms. Shown on every SKU page so
// buyers (and search engines) get more than a one-line description.
const CATEGORY_OVERVIEW: Record<string, string> = {
  "Adapter": "An adapter joins two different connection types or sizes, for example a tube fitting end to a threaded port, so a line can move between standards without extra joints.",
  "Back Ferrule": "The back ferrule is the rear ring of a twin-ferrule compression fitting. When the nut is tightened it drives the front ferrule forward and grips the tube, giving the joint its holding power and resistance to vibration.",
  "Ball Valve": "A ball valve uses a rotating ball with a bore through it to open or close the line with a quarter turn of the handle, giving quick on-off isolation in instrument and process tubing.",
  "Bulkhead Union": "A bulkhead union passes a line through a panel or enclosure wall and is held in place by a lock nut, so tubing can be connected on both sides of the panel.",
  "Check Valve": "A check valve lets flow pass in one direction only and closes automatically against reverse flow, protecting pumps, instruments and upstream equipment from backflow.",
  "Close Nipple": "A close nipple is a very short length of male-threaded pipe used to join two female-threaded components as closely together as possible.",
  "Female Connector": "A female connector joins a tube to a male-threaded component, with a twin-ferrule tube fitting on one end and a female thread on the other.",
  "JIC Hydraulic Adapter": "A JIC hydraulic adapter joins a 37° JIC flare connection, such as a JIC hose end or flared tube nut, to a pipe-threaded port on a pump, valve, manifold or cylinder.",
  "Female Tee": "A female tee splits or combines flow at a 90-degree branch, with female threads on all three ports for connecting male-threaded pipe or fittings.",
  "Front Ferrule": "The front ferrule is the leading ring of a twin-ferrule compression fitting. It is pushed into the fitting body as the nut is tightened and forms the primary seal against the tube and the body.",
  "Hex Coupling": "A hex coupling joins two male-threaded pipes or fittings in a straight line, with female threads at both ends and hex flats for tightening with a spanner.",
  "Hex Nipple": "A hex nipple joins two female-threaded components in a straight line, with male threads at both ends and a central hex for tightening.",
  "Hex Plug": "A hex plug closes off an unused female-threaded port, for example on a manifold, valve or tee, and is tightened with a spanner on its hex head.",
  "Hex Reducing Nipple": "A hex reducing nipple joins two female-threaded components of different sizes or thread types, with a different male thread at each end and a hex for tightening.",
  "Male Branch Tee": "A male branch tee splits or combines flow, with tube fitting ends on the run and a male thread on the branch for connecting to a threaded port.",
  "Male Connector": "A male connector joins a tube to a female-threaded port, such as an instrument, valve or manifold, with a tube fitting on one end and a male thread on the other.",
  "Male Elbow": "A male elbow turns a tube line through 90 degrees into a female-threaded port, with a twin-ferrule tube fitting on one end and a male thread on the other.",
  "Needle Valve": "A needle valve uses a fine tapered stem to give precise control of flow and positive shut-off, which makes it well suited to instrument isolation, sampling and flow regulation.",
  "Nut": "The nut is the threaded part of a compression fitting that drives the ferrules onto the tube when tightened. Spare nuts are useful for remaking joints and for maintenance stock.",
  "Reducing Bushing": "A reducing bushing fits inside a larger female port to give a smaller female thread, so a smaller pipe or fitting can be connected without a separate adapter.",
  "Street Elbow": "A street elbow turns a threaded line through 90 degrees, with a male thread on one end and a female thread on the other, so it can screw directly into a fitting.",
  "Swivel Connector": "A swivel connector joins a tube or pipe to a port while letting one end rotate, which makes alignment easier during installation and avoids twisting the line.",
  "Tube Cap": "A tube cap seals the end of a tube by fitting over it like a compression fitting, closing off a line that is not in use or being pressure tested.",
  "Tube Plug": "A tube plug closes off the tube end of a fitting body, sealing an unused port on a tee, cross or union without removing the fitting.",
  "Union Elbow": "A union elbow joins two tubes at 90 degrees, with tube fitting ends on both sides, to change direction in a tube run without bending the tubing.",
  "Union Tee": "A union tee joins three tubes at a 90-degree branch, with tube fitting ends on all three ports, to split or combine flow in a tube run.",
  "Union": "A union joins two tubes of the same size in a straight line, with a tube fitting at both ends, and is used to extend or repair a tube run.",
};

function truncate(str: string, max: number): string {
  if (str.length <= max) return str;
  const cut = str.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  const safe = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
  return safe.trim().replace(/[,.;:]+$/, "");
}

// Part-specific overviews where the category text would be wrong for this part
// (threaded swivel parts filed under tube fitting categories, 45° elbows).
const SKU_OVERVIEW: Record<string, string> = {
  "PME-4G-SWL-SS": "A swivel male elbow turns a threaded line through 90 degrees, with a male BSPP thread on one end and a female BSPP swivel on the other, so the elbow can be lined up before the swivel nut is tightened.",
  "PME-6G-SWL-SS": "A swivel male elbow turns a threaded line through 90 degrees, with a male BSPP thread on one end and a female BSPP swivel on the other, so the elbow can be lined up before the swivel nut is tightened.",
  "PUT-4G-SWL-SS": "A swivel union tee splits or combines flow at a 90-degree branch, with BSPP threaded swivel ends that can be lined up before tightening.",
  "PLME-32J-32N-SS": "A 45° JIC male elbow turns a line through 45 degrees, joining a 37° JIC flare connection, such as a JIC hose end, to a female NPT port on a pump, valve or manifold.",
  "PA-4G-SS-FSWL": "A female swivel adaptor has a BSPP female swivel end that turns freely, so the adaptor can be lined up with the mating port before it is tightened.",
};

const NUMBER_WORDS = ["", "one", "two", "three"];

/** "has two ends: …" or "has 1/4" OD tube ends on both sides" when they match. */
function endsPhrase(texts: string[], valve: boolean): string {
  const noun = valve ? "port" : "end";
  if (texts.length === 1) return `has one ${noun}: ${texts[0]}.`;
  if (texts.every((t) => t === texts[0])) {
    return `has ${NUMBER_WORDS[texts.length]} matching ${noun}s: ${texts[0]}.`;
  }
  return `has ${NUMBER_WORDS[texts.length] ?? texts.length} ${noun}s: ${texts.join("; ")}.`;
}

function applicationsFor(p: ProductQuickOrder, kinds: Set<string>, component: boolean, valve: boolean): string {
  if (kinds.has("jic")) {
    return "Hydraulic power units and mobile hydraulics, where 37° JIC hose ends and flared tube meet pipe-threaded ports on pumps, valves, manifolds and cylinders. Also used on hydraulic test rigs and industrial hydraulic lines.";
  }
  if (component) {
    return "Spares for making up or remaking PANAM twin-ferrule tube fitting joints of the same tube size, in instrument, process and hydraulic tubing.";
  }
  if (valve) {
    if (p.category === "Needle Valve") return "Instrument isolation, sampling points and fine flow control on gauges, transmitters and analyser lines.";
    if (p.category === "Check Valve") return "Preventing backflow in instrument, process and utility lines, for example to protect pumps, gauges and upstream equipment.";
    return "On-off isolation and flow diversion in instrument, process and utility lines.";
  }
  if (kinds.has("tube")) {
    return "Stainless steel tubing in instrument and impulse lines, analyser and sampling systems, process control, and hydraulic or pneumatic control lines.";
  }
  return "Threaded instrument and process pipework: gauge and transmitter connections, manifolds, and joining or adapting NPT, BSPT and BSPP ports on pumps, valves and equipment.";
}

const MARS_OVERVIEW: Record<string, string> = {
  "10-10": "The MARS Series 10-10 is a one-piece unibody ball valve with a reduced bore and threaded ends: a compact, low-cost quarter-turn valve for general utility, instrument air and OEM lines.",
  "50": "The MARS Series 50 is a three-piece ball valve with a full port. The centre body swings out for in-line maintenance, so seats and seals can be changed without cutting the valve out of the line.",
  "88": "The MARS Series 88 is a three-piece heavy-duty ball valve with fully enclosed body bolting, an anti-static device and an ISO 5211 direct mounting pad, so an actuator can be fitted without a bracket. Bare-shaft versions are supplied ready for an actuator.",
};

function buildMarsContent(product: ProductQuickOrder): ProductContent {
  const facts = getProductFacts(product);
  const s = product.specs ?? {};
  const series = product.sku.startsWith("V88") ? "88" : product.sku.startsWith("V50") ? "50" : "10-10";
  const weld = /weld/i.test(s.endConnection ?? "");
  const bare = /bare shaft/i.test(s.operation ?? "");
  const fs = product.sku.includes("-FS-");
  const end = (s.endConnection ?? "").replace(/^(Butt|Socket) weld$/, (m) => m.toLowerCase());
  const skuPart = `(${product.sku})`;
  const available = MAX_TITLE - skuPart.length - 1;
  const candidates = [
    `MARS ${series}${fs ? " FS" : ""} Ball Valve ${s.size} ${end.replace(" female", "")}`,
    `MARS ${series}${fs ? " FS" : ""} Ball Valve ${s.size}`,
    `MARS Ball Valve ${s.size}`,
  ];
  const metaTitle = `${candidates.find((c) => c.length <= available) ?? candidates[2]} ${skuPart}`;
  const pressure = (s.maxPressure ?? "").replace(/ \(.*\)$/, "");
  const desc = `MARS ${product.sku}: Series ${series}${fs ? " fire-safe" : ""} ball valve, ${s.size} ${end}, ${s.port?.split(",")[0].toLowerCase()}, ${s.material?.split(";")[0]}, ${s.seatMaterial} seat, ${pressure}. UK stock at Valvenok.`;
  return {
    metaTitle,
    metaDescription: truncate(desc, MAX_DESC),
    longDescription: `MARS ${product.sku}: ${product.name}. Held in UK stock by Valvenok.`,
    overview: [
      MARS_OVERVIEW[series],
      `This valve, ${product.sku}, is ${s.size} with ${end} ends, ${s.port?.toLowerCase()}, a ${s.material} body and a ${s.seatMaterial} seat. ${bare ? "It is supplied bare shaft, without a handle, for fitting an actuator to the ISO 5211 pad." : `It is supplied with a ${s.operation?.toLowerCase()}.`}`,
      `${facts.rating.note} ${weld ? "Weld-end valves are welded into the line, so confirm the pipe schedule with us before ordering." : "BSP and NPT threads are not interchangeable, so check the mating thread before ordering."}`,
      "Add it to your enquiry and send it to us: we confirm price, stock and lead time in our reply, and can quote other sizes, end connections, seats and actuation from the MARS range.",
    ],
    keyFeatures: [
      `${s.size} ${end} ends, ${s.port?.toLowerCase()}.`,
      `${s.design?.replace(/^./, (c) => c.toUpperCase())}.`,
      `${s.material}; ${s.seatMaterial} seat.`,
      bare ? "Bare shaft with ISO 5211 direct mounting pad, ready for an actuator." : `${s.operation}.`,
      `Max working pressure: ${facts.rating.value}.`,
    ],
    applications:
      series === "88"
        ? "Automated on-off isolation in process, chemical, water and utility lines, where the valve is fitted with a pneumatic or electric actuator."
        : series === "50"
          ? "Process, water, chemical and utility lines where the valve needs servicing in place."
          : "General utility, instrument air, water and OEM equipment lines.",
    specRows: facts.specRows,
    variants: [],
  };
}

function buildProductContent(product: ProductQuickOrder): ProductContent {
  if (product.brand === "MARS") return buildMarsContent(product);
  const facts = getProductFacts(product);
  const { ends, component, valve, rating } = facts;
  const kinds = new Set(ends.map((e) => e.kind));
  const category = product.category;
  const material = product.specs?.material ?? "SS316";
  const plug = category === "Tube Plug";
  const cap = category === "Tube Cap";

  // Size/connection summary, e.g. 1" JIC x 1" BSPT, or 6mm OD for tube-only parts.
  const distinct = [...new Set(ends.map(endShort))];
  const connection = component
    ? `${product.specs?.tubeOD ?? ""} OD`.trim()
    : distinct.join(" x ");

  // The SKU is reserved space up front so truncation can never cut it off.
  const skuPart = `(${product.sku})`;
  const available = Math.max(MAX_TITLE - skuPart.length - 1, 0);
  // Longest form that fits wins; sizes and thread names matter more than the
  // full part-type name, so the later forms shorten the type, not the ends.
  const noOD = connection.replace(/ OD/g, "");
  const shortType = category.replace(/^JIC Hydraulic /, "").split(" ").slice(-1)[0];
  const candidates = [
    ["PANAM", category, connection, material],
    ["PANAM", category, connection],
    ["PANAM", category, noOD],
    ["PANAM", noOD, category.replace(/^JIC Hydraulic /, "")],
    ["PANAM", noOD, shortType],
    ["PANAM", category, material],
  ].map((c) => c.filter(Boolean).join(" "));
  const descriptive = candidates.find((c) => c.length <= available) ?? truncate(candidates[candidates.length - 1], available);
  const metaTitle = `${descriptive} ${skuPart}`.trim();

  const ratingShort = /psi/.test(rating.value) && !/tubing/.test(rating.value) ? ` Rated ${rating.value}.` : "";
  const endsLong = ends.map(endText).filter((v, i, a) => a.indexOf(v) === i).join(" x ");
  const what = plug ? `plugs ${/^(8|11|18)/.test(ends[0]?.size ?? "") ? "an" : "a"} ${ends[0]?.size} tube fitting port` : cap ? `caps ${ends[0]?.size} OD tube` : component ? `fits ${connection} tube` : "";
  const descFor = (endsPart: string) => `PANAM ${category} ${product.sku}: ${what || endsPart}, ${material}.${ratingShort}`;
  const tail = " Send an enquiry to Valvenok, UK supplier.";
  const metaDescription =
    [descFor(endsLong) + tail, descFor(distinct.join(" x ")) + tail, descFor(endsLong), descFor(distinct.join(" x "))]
      .find((d) => d.length <= MAX_DESC) ?? truncate(descFor(distinct.join(" x ")), MAX_DESC);

  const longDescription = `PANAM ${product.sku}: ${product.name}.${product.catalogueName ? ` PANAM's catalogue lists it as ${product.catalogueName}.` : ""}`;

  const sealLines = [...kinds].map((k) => SEAL_TEXT[k as keyof typeof SEAL_TEXT]);
  const swivelLine = ends.some((e) => e.swivel) ? ["Swivel end: turns freely, so the fitting can be lined up before it is tightened."] : [];
  const standards = [...new Set(ends.map((e) => STANDARD_TEXT[e.kind]).filter(Boolean))];

  const detail = getValveDetail(product.sku);
  const keyFeatures = detail ? [...detail.features, `${material} body.`] : [
    ...(plug
      ? ["Fits in place of the tube: the fitting's own nut and ferrules are tightened onto the plug to seal the port."]
      : component ? [SEAL_TEXT.tube] : sealLines),
    ...swivelLine,
    `${material} body for corrosion resistance.`,
    `Max working pressure: ${rating.value}.`,
    ...(standards.length ? [`Thread standards: ${standards.join("; ")}.`] : []),
  ];

  const applications = detail?.applications ?? applicationsFor(product, kinds, component, valve);

  const endsSentence = plug
    ? `This part, ${product.sku}, seals off an unused ${ends[0]?.size} tube fitting port. It is made from ${material}.`
    : cap
      ? `This part, ${product.sku}, caps the end of ${ends[0]?.size} OD tube. It is made from ${material}.`
      : component
    ? `This part, ${product.sku}, fits ${connection} tube and is made from ${material}.`
    : ends.length
      ? `This part, ${product.sku}, ${endsPhrase(ends.map(endText), valve)} It is made from ${material}.`
      : `This part is ${product.sku}, made from ${material}.`;
  const overview = [
    detail?.overview ??
      SKU_OVERVIEW[product.sku] ??
      CATEGORY_OVERVIEW[category] ??
      `The PANAM ${category.toLowerCase()} is a stainless steel instrumentation fitting.`,
    endsSentence,
    kinds.size && [...kinds].some((k) => k !== "tube")
      ? `${rating.note} Thread types such as NPT, BSPT, BSPP and JIC are not interchangeable, so check each end against the mating part before ordering.`
      : `${rating.note} Use tubing of the same OD as the fitting: metric and inch sizes are not interchangeable.`,
    valve
      ? "Add it to your enquiry and send it to us: we confirm price, stock and lead time in our reply, and can quote other cracking pressures, seal materials and end connections."
      : "Add it to your enquiry and send it to us: we confirm price, stock and lead time in our reply, and can help match it to your tubing, ports or other PANAM fittings.",
  ];

  return {
    metaTitle,
    metaDescription,
    longDescription,
    keyFeatures,
    applications,
    overview,
    specRows: facts.specRows,
    variants: detail?.variants ?? [],
  };
}

export function getProductContent(sku: string): ProductContent {
  const product = PRODUCTS.find((p) => p.sku === sku);

  if (!product) {
    return {
      metaTitle: `PANAM ${sku}`,
      metaDescription:
        "High-performance PANAM stainless steel fitting from Valvenok.",
      longDescription: `PANAM ${sku} stainless steel fitting.`,
      keyFeatures: [
        "Stainless steel construction for corrosion resistance and durability",
      ],
      applications: "",
      overview: [],
      specRows: [],
      variants: [],
    };
  }

  const generated = buildProductContent(product);
  const override = OVERRIDES[sku];
  return override ? { ...generated, ...override } : generated;
}
