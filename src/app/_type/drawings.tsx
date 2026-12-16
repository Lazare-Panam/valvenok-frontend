"use client";

// Animated cut-away drawings for the type pages, in the same style as the needle valve one
// (hydrogen-cryogenic/components/NeedleValves.tsx). Simplified sketches of how each valve works,
// not drawings of a specific model. They stand still for visitors who ask for reduced motion.
import * as React from "react";
import { Box } from "@mui/material";
import { T } from "@/src/app/Landing/modern/tokens";
import { useInView } from "@/src/app/Common/LightMotion";

const RED = "#C2413B";
const EDGE = "#8E9CAB";
const txt = { fontSize: 13, fontWeight: 700, fill: T.body, fontFamily: "inherit" } as const;

function Frame({ label, sx, legend, children }: { label: string; sx: (on: boolean) => object; legend: [string, string]; children: React.ReactNode }) {
  const [ref, on] = useInView<HTMLDivElement>(0.3);
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <Box ref={ref}>
      <Box component="svg" viewBox="0 0 420 340" role="img" aria-label={label}
        sx={{ width: "100%", height: "auto", display: "block", "@media (prefers-reduced-motion: reduce)": { "& *": { animation: "none !important" } }, ...sx(on) }}>
        <defs>
          <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F3F6F9" /><stop offset="1" stopColor="#D2DBE4" /></linearGradient>
          <pattern id={`${id}h`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#C3CCD5" strokeWidth="1.2" /></pattern>
        </defs>
        <Ids.Provider value={id}>{children}</Ids.Provider>
      </Box>
      <Box sx={{ mt: 1.5, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 2, rowGap: 0.5, fontSize: "0.8rem", fontWeight: 600, color: T.body }}>
        <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}><Box component="span" sx={{ width: 18, height: 4, borderRadius: 2, bgcolor: T.green }} /> {legend[0]}</Box>
        <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}><Box component="span" sx={{ width: 10, height: 10, borderRadius: "50%", border: `2px solid ${RED}` }} /> {legend[1]}</Box>
      </Box>
    </Box>
  );
}
const Ids = React.createContext("");
function Body({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const id = React.useContext(Ids);
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx="16" fill={`url(#${id}b)`} stroke={EDGE} strokeWidth="2" />
      <rect x={x} y={y} width={w} height={h} rx="16" fill={`url(#${id}h)`} opacity=".6" />
    </>
  );
}
const Flow = ({ d, cls = "flow" }: { d: string; cls?: string }) => (
  <path className={cls} d={d} fill="none" stroke={T.green} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 8" />
);
const Label = ({ x, y, children, red }: { x: number; y: number; children: string; red?: boolean }) => <text x={x} y={y} style={{ ...txt, ...(red ? { fill: RED, fontWeight: 800 } : {}) }}>{children}</text>;
const spring = (x0: number, x1: number, y: number, r: number, n = 7) => {
  const s = (x1 - x0) / (n * 2);
  return `M${x0} ${y}` + Array.from({ length: n * 2 }, (_, i) => ` L${x0 + s * (i + 0.5)} ${y + (i % 2 ? r : -r)}`).join("") + ` L${x1} ${y}`;
};

const run = "@keyframes tdRun";
const runKf = { [run]: { from: { strokeDashoffset: 18 }, to: { strokeDashoffset: 0 } } };

export function CheckDrawing() {
  return (
    <Frame label="Cut-away of a check valve: forward flow pushes the ball off its seat; reverse flow and the spring push it back and close the line"
      legend={["Forward flow opens it", "Reverse flow closes it"]}
      sx={(on) => ({
        ...runKf,
        "@keyframes tdBall": { "0%,42%": { transform: "translateX(34px)" }, "52%,90%": { transform: "translateX(0)" }, "100%": { transform: "translateX(34px)" } },
        "@keyframes tdSpring": { "0%,42%": { transform: "scaleX(.62)" }, "52%,90%": { transform: "scaleX(1)" }, "100%": { transform: "scaleX(.62)" } },
        "@keyframes tdOn": { "0%,42%": { opacity: 1 }, "50%,92%": { opacity: 0 }, "100%": { opacity: 1 } },
        "@keyframes tdOff": { "0%,50%": { opacity: 0 }, "56%,88%": { opacity: 1 }, "94%,100%": { opacity: 0 } },
        "& .ball": { transform: "translateX(34px)", animation: on ? "tdBall 7s ease-in-out infinite" : "none" },
        "& .spring": { transformOrigin: "308px 170px", transform: "scaleX(.62)", animation: on ? "tdSpring 7s ease-in-out infinite" : "none" },
        "& .flow": { animation: on ? "tdOn 7s ease-in-out infinite, tdRun .7s linear infinite" : "none" },
        "& .shut": { opacity: 0, animation: on ? "tdOff 7s ease-in-out infinite" : "none" },
      })}>
      <Body x={60} y={90} w={300} h={160} />
      <path d="M60 154 H166 L186 122 H308 V154 H360 V186 H308 V218 H186 L166 186 H60 Z" fill="#fff" stroke={EDGE} strokeWidth="2" />
      <path d="M166 154 L186 122 M166 186 L186 218" stroke="#5C6B7A" strokeWidth="3.5" fill="none" />
      <path className="spring" d={spring(224, 308, 170, 16)} fill="none" stroke="#6D7C8B" strokeWidth="3" strokeLinejoin="round" />
      <circle className="ball" cx="194" cy="170" r="28" fill="#DCE4EC" stroke="#6D7C8B" strokeWidth="2.5" />
      <Flow d="M70 170 H150 C176 170 188 134 226 132 C262 132 284 170 312 170 H352" />
      <g className="shut">
        <path d="M352 170 H322 M331 162 L321 170 L331 178" stroke={RED} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M168 150 L182 128 M168 190 L182 212" stroke={RED} strokeWidth="5" strokeLinecap="round" />
        <Label x={112} y={120} red>Sealed</Label>
      </g>
      <Label x={62} y={276}>Inlet</Label><Label x={318} y={276}>Outlet</Label>
      <Label x={160} y={76}>Ball On Its Seat</Label><Label x={244} y={240}>Spring</Label>
    </Frame>
  );
}

export function AovDrawing() {
  return (
    <Frame label="Cut-away of a normally closed air operated valve: air under the piston lifts the stem and opens the valve; without air the spring closes it"
      legend={["Air on: valve opens", "Air off: spring closes it"]}
      sx={(on) => ({
        ...runKf,
        "@keyframes tdLift": { "0%,38%": { transform: "translateY(-20px)" }, "50%,88%": { transform: "translateY(0)" }, "100%": { transform: "translateY(-20px)" } },
        "@keyframes tdSpr": { "0%,38%": { transform: "scaleY(.58)" }, "50%,88%": { transform: "scaleY(1)" }, "100%": { transform: "scaleY(.58)" } },
        "@keyframes tdOn": { "0%,38%": { opacity: 1 }, "48%,90%": { opacity: 0 }, "100%": { opacity: 1 } },
        "@keyframes tdOff": { "0%,48%": { opacity: 0 }, "54%,86%": { opacity: 1 }, "92%,100%": { opacity: 0 } },
        "& .stem": { transform: "translateY(-20px)", animation: on ? "tdLift 7s ease-in-out infinite" : "none" },
        "& .spring": { transformOrigin: "210px 32px", transform: "scaleY(.58)", animation: on ? "tdSpr 7s ease-in-out infinite" : "none" },
        "& .flow": { animation: on ? "tdOn 7s ease-in-out infinite, tdRun .7s linear infinite" : "none" },
        "& .air": { animation: on ? "tdOn 7s ease-in-out infinite" : "none" },
        "& .shut": { opacity: 0, animation: on ? "tdOff 7s ease-in-out infinite" : "none" },
      })}>
      <rect x="130" y="28" width="160" height="104" rx="12" fill="#F7FAFC" stroke={EDGE} strokeWidth="2" />
      <Body x={70} y={160} w={280} h={136} />
      <rect x="186" y="132" width="48" height="34" fill="#E3EAF1" stroke={EDGE} strokeWidth="2" />
      <rect className="air" x="134" y="84" width="152" height="44" rx="4" fill="#CFE6FF" />
      <path className="spring" d="M210 32 L178 38 L242 47 L178 56 L242 65 L178 74 L242 83 L210 92" fill="none" stroke="#6D7C8B" strokeWidth="3" strokeLinejoin="round" />
      <path d="M70 246 H200 V222 L186 206 V176 H234 V188 H350 V210 H234 V206 L220 222 V268 H70 Z" fill="#fff" stroke={EDGE} strokeWidth="2" />
      <path d="M186 206 L200 222 M234 206 L220 222" stroke="#5C6B7A" strokeWidth="3.5" />
      <Flow d="M80 257 H210 V199 H342" />
      <g className="stem">
        <rect x="136" y="92" width="148" height="13" rx="3" fill={T.greenDark} />
        <rect x="203" y="104" width="14" height="98" fill="#DCE4EC" stroke="#7C8B9A" strokeWidth="1.5" />
        <path d="M201 202 H219 L210 224 Z" fill="#AEBBC8" stroke="#7C8B9A" strokeWidth="1.5" />
      </g>
      <path d="M130 118 H96" stroke="#3C6EB4" strokeWidth="8" /><path className="air" d="M60 118 H88 M80 110 L90 118 L80 126" fill="none" stroke="#3C6EB4" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <g className="shut"><circle cx="210" cy="220" r="17" fill="none" stroke={RED} strokeWidth="3" /><Label x={242} y={238} red>Sealed</Label></g>
      <Label x={44} y={98}>Air Supply</Label><Label x={302} y={60}>Spring</Label><Label x={302} y={104}>Piston</Label>
      <Label x={74} y={318}>Inlet</Label><Label x={306} y={318}>Outlet</Label>
    </Frame>
  );
}

export function DbbDrawing() {
  return (
    <Frame label="Cut-away of a double block and bleed valve: both block valves close the line, then the bleed valve vents the space between them"
      legend={["Both blocks open: line flows", "Both closed: cavity is bled"]}
      sx={(on) => ({
        ...runKf,
        "@keyframes tdTurn": { "0%,38%": { transform: "rotate(0deg)" }, "50%,90%": { transform: "rotate(90deg)" }, "100%": { transform: "rotate(0deg)" } },
        "@keyframes tdBleed": { "0%,52%": { transform: "translateY(0)" }, "60%,84%": { transform: "translateY(-16px)" }, "90%,100%": { transform: "translateY(0)" } },
        "@keyframes tdOn": { "0%,38%": { opacity: 1 }, "46%,92%": { opacity: 0 }, "100%": { opacity: 1 } },
        "@keyframes tdVent": { "0%,56%": { opacity: 0 }, "62%,82%": { opacity: 1 }, "88%,100%": { opacity: 0 } },
        "& .b1": { transformOrigin: "128px 180px", animation: on ? "tdTurn 8s ease-in-out infinite" : "none" },
        "& .b2": { transformOrigin: "292px 180px", animation: on ? "tdTurn 8s ease-in-out infinite" : "none" },
        "& .bleed": { animation: on ? "tdBleed 8s ease-in-out infinite" : "none" },
        "& .flow": { animation: on ? "tdOn 8s ease-in-out infinite, tdRun .7s linear infinite" : "none" },
        "& .vent": { opacity: 0, animation: on ? "tdVent 8s ease-in-out infinite" : "none" },
      })}>
      <Body x={36} y={116} w={348} h={128} />
      <path d="M36 168 H384 V192 H222 V300 H198 V192 H36 Z" fill="#fff" stroke={EDGE} strokeWidth="2" />
      {[["b1", 128], ["b2", 292]].map(([c, x]) => (
        <g key={c as string} className={c as string}>
          <circle cx={x as number} cy="180" r="36" fill="#E3EAF1" stroke="#6D7C8B" strokeWidth="2.5" />
          <rect x={(x as number) - 36} y="168" width="72" height="24" fill="#fff" stroke={EDGE} strokeWidth="1.5" />
        </g>
      ))}
      {[128, 292].map((x) => <g key={x}><rect x={x - 6} y="78" width="12" height="62" fill="#DCE4EC" stroke="#7C8B9A" strokeWidth="1.5" /><rect x={x - 34} y="66" width="68" height="14" rx="7" fill={T.greenDark} /></g>)}
      <Flow d="M46 180 H374" />
      <g className="bleed"><path d="M222 226 H262 V234 H222 Z" fill="#DCE4EC" stroke="#7C8B9A" strokeWidth="1.5" transform="rotate(0)" /><rect x="262" y="218" width="12" height="24" rx="4" fill={T.greenDark} /></g>
      <rect x="196" y="225" width="28" height="10" fill="#AEBBC8" stroke="#7C8B9A" className="bleed" />
      <g className="vent">
        <path d="M210 188 V292 M200 282 L210 294 L220 282" stroke={RED} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 7" />
      </g>
      <Label x={102} y={54}>Block 1</Label><Label x={266} y={54}>Block 2</Label><Label x={284} y={236}>Bleed</Label>
      <Label x={232} y={296}>Vent</Label><Label x={36} y={266}>Inlet</Label><Label x={342} y={266}>Outlet</Label>
    </Frame>
  );
}

export function ReliefDrawing() {
  return (
    <Frame label="Cut-away of a relief valve: the spring holds the valve shut until pressure reaches the set point, then it lifts and lets the excess out"
      legend={["Above set pressure: it opens", "Below set pressure: spring holds it shut"]}
      sx={(on) => ({
        ...runKf,
        "@keyframes tdLift": { "0%,45%": { transform: "translateY(-24px)" }, "56%,90%": { transform: "translateY(0)" }, "100%": { transform: "translateY(-24px)" } },
        "@keyframes tdSpr": { "0%,45%": { transform: "scaleY(.72)" }, "56%,90%": { transform: "scaleY(1)" }, "100%": { transform: "scaleY(.72)" } },
        "@keyframes tdOn": { "0%,45%": { opacity: 1 }, "54%,92%": { opacity: 0 }, "100%": { opacity: 1 } },
        "@keyframes tdOff": { "0%,54%": { opacity: 0 }, "60%,88%": { opacity: 1 }, "94%,100%": { opacity: 0 } },
        "& .poppet": { transform: "translateY(-24px)", animation: on ? "tdLift 7s ease-in-out infinite" : "none" },
        "& .spring": { transformOrigin: "190px 50px", transform: "scaleY(.72)", animation: on ? "tdSpr 7s ease-in-out infinite" : "none" },
        "& .flow": { animation: on ? "tdOn 7s ease-in-out infinite, tdRun .7s linear infinite" : "none" },
        "& .shut": { opacity: 0, animation: on ? "tdOff 7s ease-in-out infinite" : "none" },
      })}>
      <Body x={110} y={34} w={160} h={262} />
      <path d="M150 50 H230 V176 H350 V212 H230 V222 H208 V296 H172 V222 H150 Z" fill="#fff" stroke={EDGE} strokeWidth="2" />
      <path d="M152 222 H172 M208 222 H228" stroke="#5C6B7A" strokeWidth="4" />
      <path className="spring" d="M190 50 L160 58 L220 72 L160 86 L220 100 L160 114 L220 128 L160 142 L190 152" fill="none" stroke="#6D7C8B" strokeWidth="3.5" strokeLinejoin="round" />
      <g className="poppet"><rect x="158" y="150" width="64" height="12" rx="3" fill={T.greenDark} /><rect x="180" y="162" width="20" height="44" fill="#DCE4EC" stroke="#7C8B9A" strokeWidth="1.5" /><path d="M164 206 H216 L206 222 H174 Z" fill="#AEBBC8" stroke="#7C8B9A" strokeWidth="1.5" /></g>
      <Flow d="M190 290 V232 C190 214 226 208 236 194 H342" />
      <g className="shut"><path d="M166 228 H214" stroke={RED} strokeWidth="5" strokeLinecap="round" /><Label x={40} y={228} red>Sealed</Label></g>
      <Label x={290} y={70}>Adjusted Spring</Label><path d="M284 66 H236" stroke="#B9C4CE" strokeDasharray="3 3" />
      <Label x={222} y={318}>Inlet</Label><Label x={306} y={236}>Outlet</Label>
    </Frame>
  );
}
