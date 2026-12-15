import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "next/link";

// Short buyer guide for the instrumentation hub: which family for which job, plus
// materials and certificates. General engineering guidance only — no product claims
// beyond what the family pages and the quality page already state.
const CHOICES: { title: string; body: React.ReactNode }[] = [
  {
    title: "Tube fittings or pipe fittings?",
    body: (
      <>
        Twin ferrule tube fittings join seamless instrument tube (for example 1/4&quot; or 6 mm OD) without
        threading the tube, so impulse and analyser lines are quick to make up and remake. Pipe fittings join
        threaded ports (NPT, BSPT or BSPP) on valves, gauges and vessels. Most systems use both: tube for the
        run, a male connector where it meets a threaded port.{" "}
        <Link href="/fittings-tubing">See tube and pipe fittings</Link>.
      </>
    ),
  },
  {
    title: "When a DBB valve beats two valves",
    body: (
      <>
        A double block and bleed valve puts two isolation seats and a bleed in one body. Compared with two
        separate valves and a bleed tee, it is shorter, lighter and has fewer threaded joints that could leak,
        which matters at instrument take-offs and on skids where space is tight. Separate valves still suit
        lines where each valve must be removed on its own.{" "}
        <Link href="/dbb-manifolds">See DBB valves and manifolds</Link>.
      </>
    ),
  },
  {
    title: "Medium pressure or high pressure cone and thread?",
    body: (
      <>
        Medium pressure (MP) and high pressure (HP) cone and thread connections both seal on a coned tube end
        held by a threaded gland and collar, but the two are not interchangeable. MP is generally used up to
        1,379 bar (20,000 psi) and HP up to 4,137 bar (60,000 psi); the rating falls as the tube size goes up,
        so check the rating for the exact size.{" "}
        <Link href="/high-pressure">See high pressure fittings and valves</Link>.
      </>
    ),
  },
  {
    title: "Materials and certificates",
    body: (
      <>
        Fittings and valves are 316 stainless steel as standard, with other materials by product. Material
        certificates to EN 10204 3.1 can be supplied with the order (3.2 on request). Ask for conformity
        documents (UKCA or CE, where the product falls under the pressure equipment regulations) with your
        quote. <Link href="/quality">Quality and certification</Link>.
      </>
    ),
  },
];

export default function InstrumentationGuide() {
  return (
    <Box component="section" sx={{ bgcolor: "background.paper", py: { xs: 6, md: 9 }, borderTop: "1px solid", borderColor: "divider" }}>
      <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, md: 5 } }}>
        <Typography variant="h2" sx={{ fontSize: { xs: "1.5rem", md: "2rem" }, fontWeight: 800, color: "text.primary", mb: 1 }}>
          Which family for which job
        </Typography>
        <Typography sx={{ color: "text.secondary", maxWidth: 760, mb: 4, lineHeight: 1.75 }}>
          A quick guide to choosing between the families above. Ratings, sizes and materials for each model
          are on the family pages.
        </Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3 }}>
          {CHOICES.map((c) => (
            <Box key={c.title} sx={{ border: "1px solid", borderColor: "divider", p: 3, "& a": { color: "primary.main", fontWeight: 600 } }}>
              <Typography variant="h3" sx={{ fontSize: "1.1rem", fontWeight: 700, color: "text.primary", mb: 1 }}>
                {c.title}
              </Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.75, fontSize: "0.95rem" }}>{c.body}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
