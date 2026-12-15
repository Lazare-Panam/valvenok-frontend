// H1 and intro for each model-list URL. {n} is replaced with the model count.
// The longer "about this range" copy for each sub-type stays in RangeCopy
// (rendered by the route's layout), so these are short.

export const LIST_COPY: Record<string, { title: string; intro: string }> = {
  // tube fittings
  "tube:": { title: "All tube fitting models", intro: "{n} Panam SS316 twin-ferrule tube fittings and accessories in one list: connectors, elbows, tees, adapters, unions, reducers, port and weld connectors, plugs, caps, nuts, ferrules and dielectric parts, in inch and metric tube sizes." },
  "tube:connectors": { title: "Tube fitting connectors, elbows & tees", intro: "{n} SS316 male, female, bulkhead and bore-through connectors, male and female elbows and run and branch tees, in inch and metric tube sizes with NPT, BSPT, BSPP, SAE/MS and metric threads." },
  "tube:adapters": { title: "Tube fitting adapters", intro: "{n} SS316 male and female tube adapters that take a tube fitting to a threaded port, in inch and metric sizes with NPT, BSPT, BSPP and SAE/MS threads." },
  "tube:unions": { title: "Tube unions", intro: "{n} SS316 unions, reducing unions, bulkhead unions, union elbows, tees and crosses for joining tube to tube, in inch and metric sizes." },
  "tube:reducer": { title: "Tube reducers", intro: "{n} SS316 reducers, reducer elbows and bulkhead reducers for stepping from one tube size to another, in inch and metric sizes." },
  "tube:port-connectors": { title: "Port connectors", intro: "{n} SS316 port connectors and reducing port connectors for joining a tube fitting body directly to another fitting." },
  "tube:weld-gauge": { title: "Weld & gauge connectors", intro: "{n} SS316 male pipe weld connectors and elbows, tube socket weld connectors and elbows, and gauge connectors, in inch and metric tube sizes." },
  "tube:accessories": { title: "Tube plugs, caps, nuts & ferrules", intro: "{n} SS316 tube plugs, tube caps, nuts, front and back ferrules and pipe inserts, in inch and metric tube sizes." },
  "tube:die-electric": { title: "Dielectric fittings & gaskets", intro: "{n} dielectric unions and male connectors that isolate one side of a line electrically, plus PRS gaskets for parallel-thread ports." },
  // pipe fittings
  "pipe:": { title: "All pipe fitting models", intro: "{n} Panam SS316 threaded pipe fittings: nipples, couplings, adapters, bushings, plugs, caps, elbows, tees, crosses and unions, in NPT, BSPT, BSPP, SAE/MS and metric threads." },
  "pipe:nipples-couplings": { title: "Pipe nipples & couplings", intro: "{n} SS316 hex, long, reducing, close and long pipe nipples, plus hex and reducing hex couplings, in NPT, BSPT, BSPP and metric threads." },
  "pipe:adapters-plugs": { title: "Pipe adapters, bushings, plugs & caps", intro: "{n} SS316 adapters, reducing adapters, reducing bushings, hex and hollow hex plugs and pipe caps." },
  "pipe:elbows": { title: "Pipe elbows", intro: "{n} SS316 female, male and street pipe elbows in NPT, BSPT, BSPP and SAE/MS threads." },
  "pipe:tees-cross": { title: "Pipe tees & crosses", intro: "{n} SS316 female, male, branch, run, street and union tees and crosses for splitting or joining threaded lines." },
  "pipe:unions-connectors": { title: "Pipe unions & connectors", intro: "{n} SS316 unions, bulkhead unions, swivel unions and connectors and union elbows for threaded pipe." },
  // JIC
  "jic:": { title: "All JIC fitting models", intro: "{n} Panam SS316 37° JIC flare fittings: connectors, unions, adapters, sleeves, elbows, tees, crosses, nuts, caps and plugs, from 1/8\" to 2\" tube." },
  "jic:connectors": { title: "JIC male & female connectors", intro: "{n} SS316 37° flare male and female connectors with NPT, BSPT, BSPP, SAE/MS or metric threads on the other end." },
  "jic:unions-swivel": { title: "JIC unions, swivel & bulkhead", intro: "{n} SS316 37° flare unions, large hex unions, swivel unions, bulkhead unions and bulkhead lock nuts." },
  "jic:adapters-reducers": { title: "JIC reducing adapters & sleeves", intro: "{n} SS316 37° flare reducing adapters and sleeves." },
  "jic:elbows": { title: "JIC elbows", intro: "{n} SS316 37° flare male, adjustable male, 45° male, female and union elbows." },
  "jic:tees": { title: "JIC tees & crosses", intro: "{n} SS316 37° flare branch, run, union and swivel tees and union crosses." },
  "jic:plugs": { title: "JIC nuts, caps & plugs", intro: "{n} SS316 37° flare nuts, tube caps, tube cap assemblies and tube plugs for closing off lines." },
  // weld
  "weld:": { title: "All weld fitting models", intro: "{n} Panam SS316 tube socket weld fittings with an NPT thread on the other end: connectors, elbows and tees." },
  "weld:connectors": { title: "Weld connectors", intro: "{n} SS316 tube socket weld male and female connectors with NPT threads." },
  "weld:elbows": { title: "Weld elbows", intro: "{n} SS316 tube socket weld male and female elbows with NPT threads." },
  "weld:tees": { title: "Weld tees", intro: "{n} SS316 tube socket weld male run and male branch tees with NPT threads." },
};

export function listCopy(key: string, n: number) {
  const c = LIST_COPY[key];
  return c ? { title: c.title, intro: c.intro.replace("{n}", n.toLocaleString("en-GB")) } : null;
}
