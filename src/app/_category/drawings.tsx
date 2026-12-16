"use client";

// "How it works" drawings for the category pages: a joint shown apart and made up, playing by itself
// until the visitor picks a state (same behaviour as the tri-clamp drawing on Sanitary Fittings).
import * as React from "react";
import { Box } from "@mui/material";
import { T } from "@/src/app/Landing/modern/tokens";
import { UI } from "@/src/theme/brand";
import { useInView } from "@/src/app/Common/LightMotion";

const label = (fill: string = UI.body): React.CSSProperties => ({ fontWeight: 700, fill, fontFamily: "inherit" });

/** Two states, first → second. Parts with class "mv" start at `from` (default: slid left by `shift`), "bl" parts
 *  start at `bellows` (a stretch); `.off` shows only in the first state, `.ok` only in the second. */
function Joint({ aria, shift = 0, from, bellows = "none", states, children }: { aria: string; shift?: number; from?: string; bellows?: string; states: [string, string]; children: React.ReactNode }) {
  const [ref, on] = useInView<HTMLDivElement>(0.3);
  const [made, setMade] = React.useState<boolean | null>(null); // null = auto-play
  const auto = made === null && on;
  const away = from ?? `translateX(-${shift}px)`;
  return (
    <Box ref={ref}>
      <Box component="svg" viewBox="0 0 420 260" role="img" aria-label={aria}
        sx={{
          width: "100%", height: "auto", display: "block",
          "& text": { fontSize: { xs: "17px", sm: "15px", md: "13px" } },
          "@keyframes jdMove": { "0%,18%": { transform: away }, "45%,82%": { transform: "none" }, "100%": { transform: away } },
          "@keyframes jdOk": { "0%,46%": { opacity: 0 }, "54%,80%": { opacity: 1 }, "90%,100%": { opacity: 0 } },
          "@keyframes jdBl": { "0%,18%": { transform: bellows }, "45%,82%": { transform: "none" }, "100%": { transform: bellows } },
          "@keyframes jdOff": { "0%,22%": { opacity: 1 }, "36%,86%": { opacity: 0 }, "100%": { opacity: 1 } },
          "& .mv, & .bl, & .ok, & .off": { transition: "transform .6s ease, opacity .4s ease" },
          "& .mv": auto ? { animation: "jdMove 7s ease-in-out infinite" } : { transform: made ? "none" : away },
          "& .bl": auto ? { animation: "jdBl 7s ease-in-out infinite" } : { transform: made ? "none" : bellows },
          "& .off": auto ? { animation: "jdOff 7s ease-in-out infinite", opacity: 0 } : { opacity: made ? 0 : 1 },
          "& .ok": auto ? { animation: "jdOk 7s ease-in-out infinite" } : { opacity: made ? 1 : 0 },
        }}>
        <defs>
          <linearGradient id="jdSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6F9FB" /><stop offset=".5" stopColor="#DCE3EA" /><stop offset="1" stopColor="#B7C3CF" /></linearGradient>
        </defs>
        {children}
      </Box>
      <Box role="group" aria-label="Show the two states" sx={{ mt: 1.5, display: "flex", justifyContent: "center", gap: 1 }}>
        {states.map((t, i) => {
          const active = made === !!i;
          return (
            <Box key={t} component="button" type="button" aria-pressed={active} onClick={() => setMade(!!i)}
              sx={{ cursor: "pointer", fontFamily: "inherit", px: 2, py: 0.75, borderRadius: 999, fontSize: "0.85rem", fontWeight: 700, border: `1px solid ${active ? T.green : UI.border}`, bgcolor: active ? UI.tintStrong : "#fff", color: active ? UI.action : UI.body }}>
              {t}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

/** Twin-ferrule tube fitting: the nut drives two ferrules onto the tube */
export function TubeFittingDrawing() {
  return (
    <Joint aria="Twin-ferrule tube fitting: the nut pushes the front and back ferrules into the body, where they grip and seal the tube" shift={48} states={["Loose", "Tightened"]}>
      {/* body, with its threaded end to the right */}
      <path d="M214 86 H300 V96 H392 V164 H300 V174 H214 Z" fill="url(#jdSteel)" stroke="#5C6B7A" strokeWidth="2" />
      <path d="M316 96 V164 M330 96 V164 M344 96 V164 M358 96 V164 M372 96 V164" stroke="#A9B6C3" strokeWidth="1.5" />
      <path d="M214 98 L246 110 V150 L214 162 Z" fill="#fff" stroke="#5C6B7A" strokeWidth="1.5" />
      <rect x="246" y="118" width="146" height="24" fill="#fff" />
      {/* tube */}
      <rect x="24" y="110" width="236" height="40" fill="url(#jdSteel)" stroke="#8E9CAB" strokeWidth="2" />
      <rect x="24" y="118" width="236" height="24" fill="#fff" />
      {/* ferrules and nut slide along the tube */}
      <g className="mv">
        <path d="M214 98 L244 109 V110 H214 Z M214 162 L244 151 V150 H214 Z" fill="#E0A93B" stroke="#A06F1E" />
        <path d="M200 98 L213 102 V110 H200 Z M200 162 L213 158 V150 H200 Z" fill="#C08A2E" stroke="#8A5E17" />
        <path d="M136 92 L150 76 H228 V86 H206 V98 H196 V110 H136 Z M136 168 L150 184 H228 V174 H206 V162 H196 V150 H136 Z" fill={UI.action} />
        <text x="158" y="62" style={label(UI.action)}>Nut</text>
      </g>
      <text x="36" y="98" style={label(UI.muted)}>Tube</text>
      <text x="326" y="84" style={label()}>Body</text>
      <text x="204" y="214" style={label("#A06F1E")}>Front &amp; back ferrule</text>
      <path d="M222 200 V168" stroke="#B9C4CE" strokeDasharray="3 3" />
      <g className="ok">
        <path d="M36 130 H384" stroke={T.green} strokeWidth="6" strokeLinecap="round" strokeDasharray="10 8" />
        <text x="24" y="246" style={label(UI.action)}>Sealed: ferrules grip the tube</text>
      </g>
    </Joint>
  );
}

/** Push-in fitting: the tube passes the collet and seal until it stops */
export function PushInDrawing() {
  return (
    <Joint aria="Push-in fitting: the tube is pushed through the release collar, collet and seal until it stops" shift={84} states={["Tube out", "Pushed in"]}>
      {/* body, with its threaded end to the right */}
      <path d="M170 78 H300 V100 H384 V160 H300 V182 H170 Z" fill="url(#jdSteel)" stroke="#5C6B7A" strokeWidth="2" />
      <path d="M316 100 V160 M330 100 V160 M344 100 V160 M358 100 V160 M372 100 V160" stroke="#A9B6C3" strokeWidth="1.5" />
      <rect x="170" y="108" width="106" height="44" fill="#fff" />
      <rect x="276" y="118" width="108" height="24" fill="#fff" />
      {/* tube slides in to the stop */}
      <g className="mv">
        <rect x="24" y="110" width="250" height="40" rx="2" fill="#A9DCF7" stroke="#3C6EB4" strokeWidth="2" />
        <rect x="24" y="118" width="250" height="24" fill="#fff" />
      </g>
      <text x="24" y="98" style={label("#3C6EB4")}>Tube</text>
      {/* collar, collet and seal */}
      <path d="M152 92 H166 V110 H152 Z M152 168 H166 V150 H152 Z" fill={UI.action} />
      <path d="M184 94 H206 L196 110 H184 Z M184 166 H206 L196 150 H184 Z" fill="#C08A2E" />
      <circle cx="238" cy="102" r="8" fill="#2F3A45" /><circle cx="238" cy="158" r="8" fill="#2F3A45" />
      <text x="84" y="62" style={label(UI.action)}>Release collar</text>
      <path d="M150 68 L159 90" stroke="#B9C4CE" strokeDasharray="3 3" />
      <text x="164" y="218" style={label("#A06F1E")}>Collet</text>
      <path d="M190 204 V170" stroke="#B9C4CE" strokeDasharray="3 3" />
      <text x="234" y="218" style={label()}>Seal</text>
      <path d="M240 204 V170" stroke="#B9C4CE" strokeDasharray="3 3" />
      <g className="ok">
        <path d="M36 130 H376" stroke={T.green} strokeWidth="6" strokeLinecap="round" strokeDasharray="10 8" />
        <text x="24" y="246" style={label(UI.action)}>Held by the collet, sealed inside</text>
      </g>
    </Joint>
  );
}

const FLOW = { stroke: T.green, strokeWidth: 6, strokeLinecap: "round", strokeDasharray: "10 8", fill: "none" } as const;
const LEAD = { stroke: "#B9C4CE", strokeDasharray: "3 3" } as const;

/** Bellows sealed valve: a welded metal bellows closes the gap round the stem */
export function BellowsDrawing() {
  return (
    <Joint aria="Bellows sealed valve: the bellows is welded to the stem and the bonnet, and stretches as the disc closes" from="translateY(-36px)" bellows="scaleY(0.45)" states={["Open", "Closed"]}>
      {/* bonnet and body */}
      <path d="M166 66 H254 V154 H392 V216 H28 V154 H166 Z" fill="url(#jdSteel)" stroke="#5C6B7A" strokeWidth="2" />
      <rect x="180" y="80" width="60" height="76" fill="#fff" />
      <rect x="28" y="166" width="364" height="38" fill="#fff" />
      <path d="M186 202 H234" stroke="#5C6B7A" strokeWidth="5" />
      {/* packing above the bellows */}
      <rect x="194" y="62" width="32" height="16" rx="2" fill="#2F3A45" />
      <path className="off" d="M40 185 H384" {...FLOW} />
      {/* bellows: fixed at the bonnet, moves with the stem */}
      <g className="bl" style={{ transformOrigin: "210px 80px", transformBox: "view-box" }}>
        <path d="M200 80 L188 87 L200 94 L188 101 L200 108 L188 115 L200 122 L188 129 L200 136 L188 143 L200 150 M220 80 L232 87 L220 94 L232 101 L220 108 L232 115 L220 122 L232 129 L220 136 L232 143 L220 150" fill="none" stroke="#C08A2E" strokeWidth="3" strokeLinejoin="round" />
      </g>
      <g className="mv">
        <rect x="206" y="44" width="8" height="112" fill="#8E9CAB" />
        <rect x="172" y="38" width="76" height="9" rx="4" fill={UI.action} />
        <rect x="192" y="150" width="36" height="50" rx="4" fill={UI.action} />
      </g>
      <text x="416" y="76" textAnchor="end" style={label()}>Packing (2nd seal)</text><path d="M280 72 L228 70" {...LEAD} />
      <text x="416" y="116" textAnchor="end" style={label("#A06F1E")}>Welded bellows</text><path d="M280 112 L236 112" {...LEAD} />
      <text x="84" y="116" style={label()}>Stem</text><path d="M122 112 L204 112" {...LEAD} />
      <text x="36" y="146" style={label(UI.muted)}>Body</text>
      <g className="ok"><text x="28" y="246" style={label(UI.action)}>Closed: bellows stretched, stem still sealed</text></g>
    </Joint>
  );
}

/** Direct-operated regulator: spring opens it, outlet pressure under the diaphragm closes it */
export function RegulatorDrawing() {
  return (
    <Joint aria="Direct-operated gas pressure regulator: the spring pushes the plug open, and outlet pressure under the diaphragm closes it" from="translateY(14px)" bellows="scaleY(1.28)" states={["Gas drawn", "Set pressure"]}>
      {/* spring case, diaphragm chamber and body */}
      <path d="M180 22 H240 V64 H286 V132 H134 V64 H180 Z" fill="url(#jdSteel)" stroke="#5C6B7A" strokeWidth="2" />
      <path d="M190 30 H230 V72 H276 V122 H144 V72 H190 Z" fill="#fff" />
      <rect x="28" y="138" width="364" height="78" fill="url(#jdSteel)" stroke="#5C6B7A" strokeWidth="2" />
      <rect x="28" y="148" width="364" height="58" fill="#fff" />
      <path d="M170 148 V178 H198 M222 178 H250 V206" fill="none" stroke="#5C6B7A" strokeWidth="6" />
      <path className="off" d="M40 193 H188 Q210 193 210 178 V166 H384" {...FLOW} />
      {/* outlet pressure reaches the underside of the diaphragm */}
      <path d="M318 148 V112 H272" fill="none" stroke="#3C6EB4" strokeWidth="3" strokeDasharray="4 4" />
      <g className="bl" style={{ transformOrigin: "210px 32px", transformBox: "view-box" }}>
        <path d="M198 32 L222 38 L198 44 L222 50 L198 56 L222 62 L198 68 L222 74 L210 80" fill="none" stroke="#C08A2E" strokeWidth="3" strokeLinejoin="round" />
      </g>
      <g className="mv">
        <rect x="146" y="80" width="128" height="7" rx="3" fill={UI.action} />
        <rect x="207" y="86" width="6" height="100" fill="#8E9CAB" />
        <path d="M192 181 H228 L220 196 H200 Z" fill={UI.action} />
      </g>
      <text x="62" y="46" style={label("#A06F1E")}>Set spring</text><path d="M138 42 L196 46" {...LEAD} />
      <text x="36" y="92" style={label(UI.action)}>Diaphragm</text><path d="M116 88 L146 84" {...LEAD} />
      <text x="416" y="104" textAnchor="end" style={label("#3C6EB4")}>Outlet pressure</text>
      <text x="34" y="132" style={label(UI.muted)}>Inlet</text><text x="344" y="132" style={label(UI.muted)}>Outlet</text>
      <g className="ok"><text x="28" y="246" style={label(UI.action)}>Outlet at set pressure: the valve closes</text></g>
    </Joint>
  );
}

/** Multijet water meter from above: jets turn an impeller, the turns are counted */
export function MeterDrawing() {
  return (
    <Joint aria="Multijet water meter seen from above: jets of water turn an impeller, and the register counts the turns" from="rotate(-300deg)" states={["No flow", "Flowing"]}>
      <path d="M28 104 H392 V156 H28 Z" fill="url(#jdSteel)" stroke="#5C6B7A" strokeWidth="2" />
      <rect x="28" y="114" width="364" height="32" fill="#EAF4FF" />
      <circle cx="210" cy="130" r="82" fill="url(#jdSteel)" stroke="#5C6B7A" strokeWidth="2" />
      <circle cx="210" cy="130" r="70" fill="#EAF4FF" stroke="#8E9CAB" strokeWidth="1.5" />
      {/* the basket that splits the flow into jets */}
      <circle cx="210" cy="130" r="58" fill="#fff" stroke="#3C6EB4" strokeWidth="6" strokeDasharray="22 8.4" />
      <g className="mv" style={{ transformOrigin: "210px 130px", transformBox: "view-box" }}>
        {[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M207 130 L204 84 Q214 80 218 88 L213 130 Z" fill={UI.action} transform={`rotate(${a} 210 130)`} />)}
        <circle cx="210" cy="130" r="11" fill="#2F3A45" />
      </g>
      <text x="34" y="94" style={label(UI.muted)}>Water in</text><text x="322" y="94" style={label(UI.muted)}>Water out</text>
      <text x="292" y="36" style={label(UI.action)}>Impeller</text><path d="M290 40 L228 96" {...LEAD} />
      <text x="56" y="36" style={label("#3C6EB4")}>Jets</text><path d="M88 40 L166 90" {...LEAD} />
      <g className="ok">
        <path d="M40 130 H120 M300 130 H384" {...FLOW} />
        <text x="28" y="246" style={label(UI.action)}>Turns are counted as water used</text>
      </g>
    </Joint>
  );
}

/** Line filter: oil passes through the element, dirt stays outside, the indicator shows when it is full */
export function FilterDrawing() {
  return (
    <Joint aria="Line filter: oil passes from outside to inside the element, dirt stays on the element, and the clogging indicator shows when to change it" states={["Clean element", "Change element"]}>
      <path d="M120 44 H300 V66 H392 V104 H300 V214 Q300 226 288 226 H132 Q120 226 120 214 V104 H28 V66 H120 Z" fill="url(#jdSteel)" stroke="#5C6B7A" strokeWidth="2" />
      <path d="M28 76 H188 V94 H180 V206 H240 V94 H232 V76 H392 V94 H288 V214 H132 V94 H28 Z" fill="#FFF7E6" />
      <rect x="172" y="96" width="76" height="112" rx="4" fill="#fff" stroke="#C08A2E" strokeWidth="7" strokeDasharray="5 3" />
      <path d="M188 92 H232 V66 H188 Z" fill="#fff" stroke="#5C6B7A" strokeWidth="2" />
      <path d="M40 85 H152 V150 H204 M210 190 V80 Q210 85 222 85 H384" {...FLOW} />
      <rect x="250" y="24" width="26" height="20" rx="4" fill="#8E9CAB" />
      <text x="36" y="58" style={label(UI.muted)}>Oil in</text><text x="392" y="58" textAnchor="end" style={label(UI.muted)}>Oil out</text>
      <text x="416" y="156" textAnchor="end" style={label("#A06F1E")}>Filter element</text><path d="M312 152 L254 152" {...LEAD} />
      <text x="416" y="18" textAnchor="end" style={label()}>Clogging indicator</text>
      <g className="off"><circle cx="263" cy="34" r="6" fill={T.green} /></g>
      <g className="ok">
        <circle cx="263" cy="34" r="6" fill="#C2413B" />
        {[[160, 112], [156, 132], [162, 170], [158, 190], [260, 116], [262, 136], [258, 172], [264, 194], [154, 206], [264, 208]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill="#6B5A3A" />)}
        <text x="28" y="250" style={label("#C2413B")}>Full</text>
      </g>
    </Joint>
  );
}
