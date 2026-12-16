// Glands, collars & anti-vibration glands: type page (shared TypePage design). Models table at ./products,
// a page per part number at ./[id]. Metadata in layout.tsx.
import FittingTypePage, { PIPE_FAQ } from "@/src/app/high-pressure/fittings/_shared/FittingTypePage";
import { CFG } from "./config";

const M = "/high-pressure/seals-glands/products";

export default function Page() {
  return (
    <FittingTypePage cfg={CFG} copy={{
      kicker: "Hydrogen fittings", h1: ["High pressure", "glands & collars"],
      lead: "The gland and collar hold coned and threaded tube in its fitting and keep the metal-to-metal seal tight. {n} Panam parts in SS 316, 1,379 and 4,137 bar (20,000 and 60,000 psi), with anti-vibration glands for lines that shake.",
      img: "https://pblol2.blob.core.windows.net/panam-images/products/high-pressure-fittings/hp-glands.png",
      title: "Gland, collar or anti-vibration gland",
      names: { Gland: "Glands", Collar: "Collars", "Anti-Vibration Gland": "Anti-vibration glands" },
      notes: {
        Gland: "Screws into the fitting and pushes the collar.",
        Collar: "Threads onto the tube and carries the load from the gland.",
        "Anti-Vibration Gland": "Grips the tube behind the thread to protect it from movement.",
      },
      which: [
        { job: "Make up a new coned and threaded connection", pick: "One gland and one collar per tube end", to: "type:Gland" },
        { job: "Replace a damaged collar", pick: "Collar in the same size and pressure class", to: "type:Collar" },
        { job: "Run tube near pumps or machinery that vibrates", pick: "Anti-vibration gland", to: "type:Anti-Vibration Gland" },
        { job: "Work up to 4,137 bar (60,000 psi)", pick: "High pressure (HP) parts", to: `${M}?pressure=60000` },
        { job: "Work up to 1,379 bar (20,000 psi)", pick: "Medium pressure (MP) parts", to: `${M}?pressure=20000` },
      ],
      points: { kicker: "How it fits together", title: "Three parts make the joint", items: [
        { icon: "build", title: "Coned tube", text: "The tube end is machined to a cone with a thread behind it." },
        { icon: "settings", title: "Collar", text: "The collar screws onto that thread and gives the gland something to push on." },
        { icon: "lock", title: "Gland", text: "The gland screws into the fitting and presses the cone into its seat." },
      ] },
      faq: { title: "Gland and collar questions", items: [
        { icon: "compare", q: "Can I mix medium and high pressure parts?", a: "No. Medium pressure (MP) and high pressure (HP) connections are different. Use the gland, collar, tube and fitting from the same class." },
        { icon: "hub", q: "Do fittings come with glands and collars?", a: "Tell us when you ask for a quote. We can quote fittings with or without glands and collars, and spares on their own." },
        { icon: "tune", q: "When do I need an anti-vibration gland?", a: "When the line is next to a pump, intensifier or other machinery that moves it. Vibration works on the threaded part of the tube, and this gland supports it there." },
        PIPE_FAQ.CERT,
      ] },
      guides: [{ label: "Hydrogen fittings", href: "/hydrogen-cryogenic/fittings" }, { label: "High pressure fittings", href: "/high-pressure/fittings" }, { label: "Cone & threaded nipples", href: "/high-pressure/cone-threaded-nipples" }],
      cta: { title: "Know the tube size?", text: "Send the tube size and pressure class and we’ll quote the glands and collars to match." },
    }} />
  );
}
