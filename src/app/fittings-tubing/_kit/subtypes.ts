// Copy for the fitting sub-type pages (level 3 of the site path: tab > family > SUB-TYPE PAGE > all
// models table at ./products > product page). Counts, sizes, threads and photos come from the models
// themselves (SubTypeRoute in routes.tsx); the longer "about" text is in Common/RangeCopy/copy-fittings.ts.

import type { IconKey } from "@/src/app/_type/types";

export type SubTypeCopy = {
  h1: [string, string];
  lead: string;
  /** Facts after "Models", "Material" and "Sizes" */
  facts: [string, string][];
  /** [job, pick, fitting type in the table or a site path] */
  which: [string, string, string][];
  faq: [IconKey, string, string][];
};

/** One line per fitting type, by lower-case name */
export const KIND_NOTE: Record<string, string> = {
  // tube + thread
  "male connector": "Male thread into a female port on one side, tube on the other.",
  "female connector": "Takes a male thread, such as a gauge or nipple.",
  "bulkhead male connector": "Passes through a panel, with a male thread on one side.",
  "bulkhead female connector": "Passes through a panel, with a female thread on one side.",
  "male bore through connector": "The tube or probe passes right through the body.",
  "male elbow": "Turns 90° out of a female port.",
  "male elbow 45": "Turns 45° out of a female port.",
  "female elbow": "Turns 90° and takes a male thread.",
  "male run tee": "Male thread in line with the run, branch at the side.",
  "male branch tee": "Male thread on the branch, run straight through.",
  "female run tee": "Female thread in line with the run.",
  "female branch tee": "Female thread on the branch, for a gauge or a drain.",
  "male adapter": "Plain tube end into a tube fitting, male thread on the other side.",
  "female adapter": "Plain tube end into a tube fitting, female thread on the other side.",
  // unions and reducers
  union: "Joins two lines of the same size in a straight run.",
  "reducing union": "Joins two tube sizes in a straight run.",
  "bulkhead union": "Joins two lines through a panel or cabinet wall.",
  "union elbow": "Joins two lines at 90°.",
  "reducing union elbow": "Joins two tube sizes at 90°.",
  "union tee": "Joins three lines.",
  "reducing union tee": "Joins three lines, with one or more in a different size.",
  "union cross": "Joins four lines.",
  reducer: "Steps the line from one tube size to another.",
  "reducer elbow": "Steps the size and turns 90°.",
  "bulkhead reducer": "Steps the size through a panel.",
  "port connector": "Joins two fitting bodies of the same size, close together.",
  "reducing port connector": "Joins two fitting bodies of different sizes.",
  // weld and gauge
  "male pipe weld connector": "Butt welds to process pipe, tube fitting on the other side.",
  "male pipe weld elbow": "Butt welds to process pipe and turns 90°.",
  "tube socket weld connector": "Socket welds to tube, tube fitting on the other side.",
  "tube socket weld elbow": "Socket welds to tube and turns 90°.",
  "gauge connector": "Connects tube to a pressure gauge.",
  // accessories
  "tube plug": "Blanks off an unused tube fitting port.",
  "tube cap": "Closes the end of a tube run.",
  nut: "Spare nut for the joint.",
  "front ferrule": "The ferrule that makes the seal.",
  "back ferrule": "The ferrule that grips the tube.",
  "pipe insert": "Supports soft or thin-walled tube from the inside.",
  "dielectric union": "Joins two tubes and breaks the electrical path.",
  "dielectric male connector": "Tube to a male NPT port, electrically isolated.",
  gasket: "Seals parallel threads, which do not seal on the thread itself.",
  // pipe
  "hex nipple": "Male on both ends, with a hexagon for the spanner.",
  "hex long nipple": "A hex nipple with extra length.",
  "hex reducing nipple": "Male on both ends in two sizes or threads.",
  "close nipple": "The shortest way to join two female ports.",
  "long pipe nipple": "Plain pipe length, threaded at both ends.",
  "hex coupling": "Female on both ends, joins two male threads.",
  "reducing hex coupling": "Female on both ends in two sizes.",
  adapter: "Changes thread type or gender.",
  "reducing adapter": "Changes size and thread in one part.",
  "reducing bushing": "Brings a female port down to a smaller thread.",
  "hex plug": "Closes a female port, with an outside hexagon.",
  "hollow hex plug": "Closes a female port, tightened with a hex key.",
  "pipe cap": "Closes a male thread.",
  "street elbow": "Turns 90° with one male and one female end.",
  "female tee": "Female on all three ends.",
  "male tee": "Male on all three ends.",
  "street tee": "Mixed male and female ends, so no extra nipple is needed.",
  "branch tee": "The odd end is on the branch.",
  "run tee": "The odd end is on the run.",
  cross: "Joins four threaded lines.",
  "swivel union": "A union with a swivel end, so the line can be lined up before tightening.",
  "swivel connector": "A connector with a swivel end, so the line can be lined up before tightening.",
  // JIC
  "large hex union": "A union with a larger hexagon.",
  "bulkhead lock nut": "Holds a bulkhead fitting to the panel.",
  sleeve: "Supports the back of the flare under the nut.",
  "adjustable male elbow": "Can be turned to the right angle before it is locked.",
  "45° male elbow": "Turns 45° out of a port.",
  "adjustable male branch tee": "Can be turned to the right angle before it is locked.",
  "swivel run tee": "Swivel nut on the run.",
  "swivel branch tee": "Swivel nut on the branch.",
  "tube cap assembly": "Cap and nut supplied as one item.",
};

const IF = "/fittings-tubing/instrumentation-fittings";
const TUBE = `${IF}/tube-fittings`, PIPE = `${IF}/pipe-fittings`, JIC = `${IF}/jic-fittings`, WELD = `${IF}/weld-fittings`;

const CERT: [IconKey, string, string] = ["verified", "Can I get material or test certificates?", "Ask for the certificates you need when you request a quote, and we will confirm what is available for that part number."];
const FERRULE: [IconKey, string, string] = ["build", "How does a twin-ferrule joint work?", "Tightening the nut drives the front ferrule into the body to make the seal, and the back ferrule grips the tube. No flaring, threading or welding of the tube is needed."];
const MIX: [IconKey, string, string] = ["ruler", "Can I use inch tube in a metric fitting?", "No. Choose the fitting for the exact tube outside diameter, in the same unit. Sizes that look close, such as 1/4\" and 6 mm, are not interchangeable."];
const THREADS: [IconKey, string, string] = ["compare", "What is the difference between NPT, BSPT and BSPP?", "NPT and BSPT are both tapered and seal on the thread, but their thread angle and pitch differ, so they do not mix. BSPP is parallel and seals with a gasket or washer, not on the thread."];
const FLARE: [IconKey, string, string] = ["compare", "Is 37° JIC the same as a 45° flare?", "No. The seats have different angles and will not seal together. Check the flare angle before you order, especially when you replace parts on older equipment."];
const SEAT: [IconKey, string, string] = ["build", "How does a JIC fitting seal?", "The tube end is flared to 37° and the nut pulls it onto the matching cone of the fitting. The seal is metal to metal, so no thread sealant goes on the flare side."];
const SOCKET: [IconKey, string, string] = ["build", "What is a tube socket weld?", "The tube slides into a socket in the fitting and is fillet welded around the outside. It makes a permanent joint without ferrules or a nut."];
const WHYWELD: [IconKey, string, string] = ["help", "When should I use weld fittings and not tube fittings?", "When the design calls for a permanent welded joint. Use twin-ferrule tube fittings where the tube side has to be taken apart for maintenance."];

export const SUBTYPES: Record<string, SubTypeCopy> = {
  /* ── tube ── */
  "tube:connectors": {
    h1: ["Tube connectors,", "elbows & tees"],
    lead: "Join tube to a threaded port, straight, at an angle or with a branch. Twin-ferrule fittings in 316 stainless steel: the ferrules grip the tube as you tighten the nut, with no flaring or welding.",
    facts: [["Tube side", "Twin ferrule"], ["Threads", "NPT · BSPT · BSPP · SAE/MS · metric"]],
    which: [
      ["Connect tube to a female port", "Male connector", "Male Connector"], ["Connect tube to a gauge or male thread", "Female connector", "Female Connector"],
      ["Turn 90° out of the port", "Male elbow", "Male Elbow"], ["Go through a panel or cabinet wall", "Bulkhead male connector", "Bulkhead Male Connector"],
      ["Pass a thermocouple or probe through", "Male bore-through connector", "Male Bore Through Connector"], ["Join tube to tube", "Tube unions", `${TUBE}/unions`],
    ],
    faq: [FERRULE, ["compare", "Run tee or branch tee?", "On a run tee the thread is in line with the straight-through run. On a branch tee the thread is on the side branch. Choose by where the instrument or port sits."], MIX, CERT],
  },
  "tube:unions": {
    h1: ["Tube", "unions"],
    lead: "Join tube to tube: straight, at 90°, three ways or four ways, in one size or two. Twin-ferrule fittings in 316 stainless steel, with no threads to seal.",
    facts: [["Ends", "Twin ferrule, all ends"], ["Shapes", "Straight · elbow · tee · cross"]],
    which: [
      ["Join two tubes in a straight line", "Union", "Union"], ["Join two different tube sizes", "Reducing union", "Reducing Union"], ["Go through a panel", "Bulkhead union", "Bulkhead Union"],
      ["Add a branch to a tube run", "Union tee", "Union Tee"], ["Turn a corner", "Union elbow", "Union Elbow"], ["Connect to a threaded port", "Tube connectors, elbows & tees", `${TUBE}/connectors`],
    ],
    faq: [["compare", "Union or connector?", "A union has tube ends only. A connector has a tube end and a threaded end, to reach a port, valve or gauge."], FERRULE, MIX, CERT],
  },
  "tube:reducer": {
    h1: ["Tube", "reducers"],
    lead: "Step a line from one tube size to another. The stub end fits straight into an existing tube fitting, so you can change size without changing the fitting. 316 stainless steel.",
    facts: [["Ends", "Tube stub · twin ferrule"], ["Shapes", "Straight · elbow · bulkhead"]],
    which: [
      ["Change size at an existing tube fitting", "Reducer", "Reducer"], ["Change size and turn 90°", "Reducer elbow", "Reducer Elbow"], ["Change size through a panel", "Bulkhead reducer", "Bulkhead Reducer"],
      ["Join two loose tubes of different size", "Reducing union", `${TUBE}/unions/products?type=Reducing%20Union`],
    ],
    faq: [["compare", "Reducer or reducing union?", "A reducer has one plain tube end that goes into a fitting you already have. A reducing union has ferrule ends on both sides and joins two separate tubes."], FERRULE, MIX, CERT],
  },
  "tube:adapters": {
    h1: ["Tube", "adapters"],
    lead: "A plain tube end on one side and a thread on the other, so a tube fitting can connect to a threaded port without a length of tube between them. 316 stainless steel.",
    facts: [["Ends", "Tube stub × thread"], ["Threads", "NPT · BSPT · BSPP · SAE/MS"]],
    which: [
      ["Connect a tube fitting to a female port", "Male adapter", "Male Adapter"], ["Connect a tube fitting to a gauge or male thread", "Female adapter", "Female Adapter"],
      ["Connect loose tube to a port", "Tube connectors", `${TUBE}/connectors`], ["Change one thread to another", "Pipe adapters", `${PIPE}/adapters-plugs`],
    ],
    faq: [["compare", "Adapter or connector?", "An adapter has a plain tube end that goes into a tube fitting. A connector has its own nut and ferrules and takes loose tube."], THREADS, MIX, CERT],
  },
  "tube:port-connectors": {
    h1: ["Tube port", "connectors"],
    lead: "Short parts that join two tube fittings side by side, such as a valve and a tee, without cutting a very short piece of tube. 316 stainless steel, in one size or two.",
    facts: [["Use", "Fitting to fitting"], ["Types", "Equal · reducing"]],
    which: [
      ["Join two fittings of the same size", "Port connector", "Port Connector"], ["Join two fittings of different sizes", "Reducing port connector", "Reducing Port Connector"], ["Join two lengths of tube", "Tube unions", `${TUBE}/unions`],
    ],
    faq: [["help", "Why not use a short piece of tube?", "Very short lengths are hard to cut, deburr and fit accurately. A port connector is made to the right length and goes straight into the fitting body."], ["ruler", "What should I check first?", "The tube size at each end and the space between the two fittings. The joint is rigid, so the two bodies must line up."], MIX, CERT],
  },
  "tube:weld-gauge": {
    h1: ["Weld & gauge", "connectors"],
    lead: "Two kinds of end connection for tube systems: weld connectors that join tube to welded pipe, and gauge connectors that join tube to a pressure gauge. 316 stainless steel.",
    facts: [["Weld ends", "Pipe butt weld · tube socket weld"], ["Gauge threads", "BSPP · M20 x 1.5"]],
    which: [
      ["Join tube to process pipe", "Male pipe weld connector", "Male Pipe Weld Connector"], ["Weld to tube and keep one side removable", "Tube socket weld connector", "Tube Socket Weld Connector"],
      ["Connect a pressure gauge", "Gauge connector", "Gauge Connector"], ["Turn a gauge to face you", "Swivel gauge adaptor", `${IF}/swivel-gauge-adaptors`], ["Weld the tube and thread the other end", "Weld fittings", WELD],
    ],
    faq: [["compare", "Butt weld or socket weld?", "Pipe butt weld ends are sized by pipe and welded edge to edge. Socket weld ends are sized by tube OD and the tube slides into the socket. Use the type your weld procedure calls for."], FERRULE, MIX, CERT],
  },
  "tube:accessories": {
    h1: ["Tube plugs, caps", "nuts & ferrules"],
    lead: "Spare and blanking parts for twin-ferrule tube fittings: close an unused port, cap the end of a line, or replace the nut and ferrules on a joint. 316 stainless steel.",
    facts: [["Spares", "Nuts · front & back ferrules"], ["Blanking", "Plugs · caps"]],
    which: [
      ["Close an unused fitting port", "Tube plug", "Tube Plug"], ["Close the end of a tube", "Tube cap", "Tube Cap"], ["Remake a joint after cutting the tube back", "Front and back ferrules", "Front Ferrule"],
      ["Use soft or thin-walled tube", "Pipe insert", "Pipe Insert"],
    ],
    faq: [["swap", "Can I mix ferrules from another make?", "Keep the nut, ferrules and body from the same fitting system. They are made to work together, so a mixed joint may not seal or grip as it should."], ["compare", "Plug or cap?", "A plug goes into a fitting body in place of the tube. A cap goes over the end of the tube."], MIX, CERT],
  },
  "tube:die-electric": {
    h1: ["Dielectric fittings", "& gaskets"],
    lead: "Dielectric fittings let fluid through but stop electrical current from passing along the tube. The same range includes gaskets that seal parallel threads.",
    facts: [["Dielectric ends", "Tube OD · 1/4\" NPT"], ["Gasket threads", "G · RP · metric parallel"]],
    which: [
      ["Isolate two lengths of tube", "Dielectric union", "Dielectric union"], ["Isolate tube from a threaded port", "Dielectric male connector", "Dielectric male connector"], ["Seal a parallel thread", "Thread sealing gasket", "Gasket"],
    ],
    faq: [["shield", "Why use a dielectric fitting?", "It breaks the electrical path between two parts of the line. That helps where different metals meet or where the plant has cathodic protection."], ["build", "When do I need a gasket?", "With parallel threads such as BSPP and metric, which do not seal on the thread. Match the gasket to the thread form as well as the size."], CERT],
  },
  /* ── pipe ── */
  "pipe:nipples-couplings": {
    h1: ["Pipe nipples", "& couplings"],
    lead: "Join threaded ports and pipe in a straight line. Nipples are male on both ends and couplings are female on both ends, in equal and reducing sizes. 316 stainless steel.",
    facts: [["Nipples", "Male × male"], ["Couplings", "Female × female"]],
    which: [
      ["Join two female ports", "Hex nipple", "Hex nipple"], ["Join two female ports as close as possible", "Close nipple", "Close nipple"], ["Join two ports of different size", "Hex reducing nipple", "Hex reducing nipple"],
      ["Leave space between two ports", "Hex long nipple", "Hex long nipple"], ["Join two male threads", "Hex coupling", "Hex coupling"],
    ],
    faq: [["compare", "Nipple or coupling?", "A nipple has male threads and goes into two female ports. A coupling has female threads and goes over two male ends."], THREADS, CERT],
  },
  "pipe:adapters-plugs": {
    h1: ["Pipe adapters,", "bushings, plugs & caps"],
    lead: "Change a thread, change a size or close a port. Threaded fittings in 316 stainless steel for instrument and process lines.",
    facts: [["Change thread", "Adapters · bushings"], ["Close a port", "Plugs · caps"]],
    which: [
      ["Change one thread type to another", "Adapter", "Adapter"], ["Change size and thread together", "Reducing adapter", "Reducing adapter"], ["Make a female port smaller", "Reducing bushing", "Reducing bushing"],
      ["Close a female port", "Hex plug", "Hex plug"], ["Close a male thread", "Pipe cap", "Pipe cap"],
    ],
    faq: [["compare", "Adapter or bushing?", "A bushing fits inside a female port and takes up very little length. An adapter adds length but can change gender and thread type as well."], THREADS, CERT],
  },
  "pipe:elbows": {
    h1: ["Pipe", "elbows"],
    lead: "Turn a threaded line through 90° without bending pipe. Female, male and street elbows in 316 stainless steel.",
    facts: [["Angle", "90°"], ["Ends", "Female · male · street"]],
    which: [
      ["Join two male threads at 90°", "Female elbow", "Female elbow"], ["Join two female ports at 90°", "Male elbow", "Male elbow"], ["Turn straight out of a female port", "Street elbow", "Street elbow"], ["Join tube at 90°", "Tube elbows", `${TUBE}/connectors`],
    ],
    faq: [["help", "What is a street elbow?", "It has one male and one female end. It goes straight into a port and takes the next male thread, so you do not need a nipple."], THREADS, CERT],
  },
  "pipe:tees-cross": {
    h1: ["Pipe tees", "& crosses"],
    lead: "Split one threaded line into two or three, or add a gauge, drain or vent. Tees and crosses in 316 stainless steel with female, male and mixed ends.",
    facts: [["Tees", "Three ways"], ["Crosses", "Four ways"]],
    which: [
      ["Split a line with female threads", "Female tee", "Female tee"], ["Add a gauge on the side", "Female branch tee", "Female branch tee"], ["Screw the tee straight into a port", "Street tee", "Street tee"], ["Join four lines", "Cross", "Cross"],
    ],
    faq: [["compare", "Run or branch: what is the difference?", "The run is the straight-through line. The branch is the leg at the side. A run tee has its odd end on the run, a branch tee has it on the branch."], THREADS, CERT],
  },
  "pipe:unions-connectors": {
    h1: ["Pipe unions", "& connectors"],
    lead: "Joints you can take apart without turning the pipe. Unions, bulkhead unions and swivel fittings in 316 stainless steel.",
    facts: [["Types", "Union · bulkhead · swivel · elbow"], ["Use", "Joints that come apart"]],
    which: [
      ["Take a line apart for maintenance", "Union", "Union"], ["Go through a panel", "Bulkhead union", "Bulkhead union"], ["Line up the joint before tightening", "Swivel union", "Swivel union"], ["Join at 90° and still take it apart", "Union elbow", "Union elbow"],
    ],
    faq: [["help", "Why fit a union?", "Threaded pipe can only be unscrewed from one end. A union lets you open the line in the middle, so a valve or instrument can come out without taking the rest down."], THREADS, CERT],
  },
  /* ── JIC ── */
  "jic:connectors": {
    h1: ["JIC", "connectors"],
    lead: "Join a 37° flared line to a threaded port. Male and female connectors in 316 stainless steel for hydraulic and instrument lines.",
    facts: [["Flare", "37°"], ["Threads", "NPT · BSPT · BSPP · SAE/MS · metric"]],
    which: [
      ["Connect a flared line to a female port", "Male connector", "Male connector"], ["Connect a flared line to a male thread", "Female connector", "Female connector"], ["Turn 90° out of the port", "JIC elbows", `${JIC}/elbows`], ["Join two flared lines", "JIC unions", `${JIC}/unions-swivel`],
    ],
    faq: [SEAT, FLARE, THREADS, CERT],
  },
  "jic:unions-swivel": {
    h1: ["JIC unions,", "swivel & bulkhead"],
    lead: "Join two 37° flared lines in a straight run or through a panel. Unions, swivel unions and bulkhead unions in 316 stainless steel, with lock nuts.",
    facts: [["Flare", "37°"], ["Types", "Union · large hex · swivel · bulkhead"]],
    which: [
      ["Join two flared lines", "Union", "Union"], ["Connect without twisting the line", "Swivel union", "Swivel union"], ["Go through a panel", "Bulkhead union", "Bulkhead union"], ["Fix a bulkhead fitting to the panel", "Bulkhead lock nut", "Bulkhead lock nut"],
    ],
    faq: [["help", "When do I need a swivel?", "When the line cannot turn as you tighten. The swivel nut turns on its own, so a hose or a formed tube stays where it is."], SEAT, FLARE, CERT],
  },
  "jic:adapters-reducers": {
    h1: ["JIC reducing adapters", "& sleeves"],
    lead: "Change the size of a 37° flared line without a threaded joint in between, and the sleeves that support each flare. 316 stainless steel.",
    facts: [["Flare", "37°"], ["Types", "Reducing adapter · sleeve"]],
    which: [["Step a flared line down a size", "Reducing adapter", "Reducing adapter"], ["Support the flare under the nut", "Sleeve", "Sleeve"], ["Find the matching nut", "JIC nuts, caps & plugs", `${JIC}/plugs`]],
    faq: [["help", "What does the sleeve do?", "It sits between the nut and the flared tube, spreads the load over the back of the flare and supports the tube behind it. That helps where the line vibrates."], SEAT, FLARE, CERT],
  },
  "jic:elbows": {
    h1: ["JIC", "elbows"],
    lead: "Turn a 37° flared line through 45° or 90° at the fitting. Male, adjustable, female and union elbows in 316 stainless steel.",
    facts: [["Flare", "37°"], ["Angles", "90° · 45°"]],
    which: [
      ["Turn 90° out of a port", "Male elbow", "Male elbow"], ["Set the angle before locking", "Adjustable male elbow", "Adjustable male elbow"], ["Turn 45°", "45° male elbow", "45° male elbow"], ["Join two flared lines at 90°", "Union elbow", "Union elbow"], ["Connect to a male thread at 90°", "Female elbow", "Female elbow"],
    ],
    faq: [["tune", "Why choose an adjustable elbow?", "A fixed elbow points wherever it lands when the thread is tight. An adjustable one is turned to the angle you need and then locked."], SEAT, FLARE, CERT],
  },
  "jic:tees": {
    h1: ["JIC tees", "& crosses"],
    lead: "Split a 37° flared line or add an instrument. Run, branch, union and swivel tees and union crosses in 316 stainless steel.",
    facts: [["Flare", "37°"], ["Types", "Run · branch · union · swivel · cross"]],
    which: [
      ["Join three flared lines", "Union tee", "Union tee"], ["Tee off at a port", "Male branch tee", "Male branch tee"], ["Set the angle before locking", "Adjustable male branch tee", "Adjustable male branch tee"], ["Add a gauge on the side", "Female branch tee", "Female branch tee"], ["Join four flared lines", "Union cross", "Union cross"],
    ],
    faq: [["compare", "Run tee or branch tee?", "On a run tee the odd end is in line with the run. On a branch tee it is on the side. Choose by where the port or instrument sits."], SEAT, FLARE, CERT],
  },
  "jic:plugs": {
    h1: ["JIC nuts,", "caps & plugs"],
    lead: "Finish or close a 37° flared joint: nuts for building flared tube ends, caps for open fittings and plugs for open lines. 316 stainless steel.",
    facts: [["Flare", "37°"], ["Types", "Nut · cap · cap assembly · plug"]],
    which: [["Close an open male flare end", "Tube cap", "Tube cap"], ["Close the end of a flared line", "Tube plug", "Tube plug"], ["Cap and nut in one item", "Tube cap assembly", "Tube cap assembly"], ["Build a flared tube end", "Nut", "Nut"]],
    faq: [["compare", "Cap or plug?", "A cap goes over the male 37° nose of a fitting. A plug goes into the nut at the end of a flared line."], SEAT, FLARE, CERT],
  },
  /* ── weld ── */
  "weld:connectors": {
    h1: ["Weld", "connectors"],
    lead: "Weld tube into one end and screw the other into a port. Tube socket weld connectors in 316 stainless steel with NPT threads.",
    facts: [["Weld end", "Tube socket weld"], ["Thread", "NPT"]],
    which: [["Connect welded tube to a female port", "Male connector", "Male connector"], ["Connect welded tube to a male thread", "Female connector", "Female connector"], ["Turn 90° at the port", "Weld elbows", `${WELD}/elbows`], ["Keep the tube side removable", "Tube fittings", TUBE]],
    faq: [SOCKET, WHYWELD, MIX, CERT],
  },
  "weld:elbows": {
    h1: ["Weld", "elbows"],
    lead: "Turn welded tube through 90° at a threaded port, where there is no room for a bend. Tube socket weld elbows in 316 stainless steel with NPT threads.",
    facts: [["Weld end", "Tube socket weld"], ["Thread", "NPT"]],
    which: [["Turn 90° out of a female port", "Male elbow", "Male elbow"], ["Turn 90° and take a male thread", "Female elbow", "Female elbow"], ["Connect in a straight line", "Weld connectors", `${WELD}/connectors`], ["Add a branch", "Weld tees", `${WELD}/tees`]],
    faq: [["ruler", "Why not bend the tube?", "A bend needs a minimum radius and some straight tube before the fitting. An elbow makes the turn at the port, which helps on compact panels and skids."], SOCKET, WHYWELD, CERT],
  },
  "weld:tees": {
    h1: ["Weld", "tees"],
    lead: "Add a gauge, transmitter or vent to a welded tube run. Two socket weld ends and one male NPT thread, in 316 stainless steel.",
    facts: [["Weld ends", "Two tube socket welds"], ["Thread", "Male NPT"]],
    which: [["Put the thread on the side of the run", "Male branch tee", "Male branch tee"], ["Put the thread in line with the run", "Male run tee", "Male run tee"], ["Connect a single line", "Weld connectors", `${WELD}/connectors`]],
    faq: [["compare", "Run tee or branch tee?", "A branch tee keeps the tube run straight, with the instrument at the side. A run tee screws into the port in line, and the tube leaves at the other end and at the side."], SOCKET, WHYWELD, CERT],
  },
};
