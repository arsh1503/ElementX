import { useState } from "react";
import { Layers } from "../../icons/index.jsx";
import GlassCard from "../common/GlassCard.jsx";

const ORBITALS = {
  s: {
    name: "s-Orbital (Sharp)",
    l: 0,
    ml: "0",
    orbitals: 1,
    maxElectrons: 2,
    shape: "Spherically symmetric probability cloud centered on the nucleus.",
    color: "#BB86FC",
  },
  p: {
    name: "p-Orbital (Principal)",
    l: 1,
    ml: "-1, 0, +1",
    orbitals: 3,
    maxElectrons: 6,
    shape: "Dumbbell-shaped lobes oriented along the x, y, and z axes with a nodal plane.",
    color: "#03DAC6",
  },
  d: {
    name: "d-Orbital (Diffuse)",
    l: 2,
    ml: "-2, -1, 0, +1, +2",
    orbitals: 5,
    maxElectrons: 10,
    shape: "Four-leaf cloverleaf lobes (plus dz² torus) characteristic of transition metals.",
    color: "#FF9800",
  },
  f: {
    name: "f-Orbital (Fundamental)",
    l: 3,
    ml: "-3 to +3",
    orbitals: 7,
    maxElectrons: 14,
    shape: "Complex multi-lobed 8-lobe geometry found in lanthanides and actinides.",
    color: "#FF5722",
  },
};

function OrbitalSvg({ type, color }) {
  return (
    <svg viewBox="0 0 120 120" width="96" height="96" aria-label={`${type} orbital shape`}>
      <line x1="60" y1="8" x2="60" y2="112" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      <line x1="8" y1="60" x2="112" y2="60" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      {type === "s" && (
        <>
          <circle cx="60" cy="60" r="34" fill={`${color}30`} stroke={color} strokeWidth="1.5" />
          <circle cx="60" cy="60" r="18" fill={`${color}35`} />
        </>
      )}
      {type === "p" && (
        <>
          <ellipse cx="60" cy="34" rx="16" ry="24" fill={`${color}35`} stroke={color} strokeWidth="1.5" />
          <ellipse cx="60" cy="86" rx="16" ry="24" fill={`${color}20`} stroke={color} strokeWidth="1.5" strokeDasharray="3 2" />
        </>
      )}
      {type === "d" && (
        <>
          <ellipse cx="42" cy="42" rx="13" ry="22" transform="rotate(-45 42 42)" fill={`${color}35`} stroke={color} strokeWidth="1.5" />
          <ellipse cx="78" cy="78" rx="13" ry="22" transform="rotate(-45 78 78)" fill={`${color}35`} stroke={color} strokeWidth="1.5" />
          <ellipse cx="78" cy="42" rx="13" ry="22" transform="rotate(45 78 42)" fill={`${color}20`} stroke={color} strokeWidth="1.5" />
          <ellipse cx="42" cy="78" rx="13" ry="22" transform="rotate(45 42 78)" fill={`${color}20`} stroke={color} strokeWidth="1.5" />
        </>
      )}
      {type === "f" && (
        <>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="60"
              cy="32"
              rx="8"
              ry="20"
              transform={`rotate(${deg} 60 60)`}
              fill={deg % 120 === 0 ? `${color}35` : `${color}1C`}
              stroke={color}
              strokeWidth="1.2"
            />
          ))}
        </>
      )}
      <circle cx="60" cy="60" r="3" fill="#F5F3FF" />
    </svg>
  );
}

export default function OrbitalAtlas({ T }) {
  const [selected, setSelected] = useState("s");
  const info = ORBITALS[selected];

  return (
    <GlassCard T={T} className="rounded-2xl p-6">
      <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: `${info.color}22`, border: `1px solid ${info.color}55` }}
          >
            <Layers size={18} style={{ color: info.color }} />
          </div>
          <div>
            <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="font-semibold">
              SPDF Orbital Atlas
            </p>
            <p style={{ color: T.textLow, fontSize: 11 }}>Quantum subshell geometry &amp; capacity</p>
          </div>
        </div>

        <div className="flex gap-1.5">
          {Object.keys(ORBITALS).map((sub) => {
            const active = selected === sub;
            const c = ORBITALS[sub].color;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setSelected(sub)}
                aria-pressed={active}
                style={{
                  border: `1px solid ${active ? c : T.border}`,
                  background: active ? `${c}22` : "transparent",
                  color: active ? c : T.textMid,
                  fontFamily: "'JetBrains Mono',monospace",
                  width: 30,
                  height: 28,
                  cursor: "pointer",
                }}
                className="rounded-lg text-xs font-bold uppercase"
              >
                {sub}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-4 rounded-xl p-4" style={{ background: T.panelAlt, border: `1px solid ${T.borderSoft}` }}>
        <div className="shrink-0">
          <OrbitalSvg type={selected} color={info.color} />
        </div>
        <div className="min-w-0">
          <p style={{ color: info.color, fontFamily: "'Space Grotesk',sans-serif" }} className="text-sm font-semibold">
            {info.name}
          </p>
          <p style={{ color: T.textMid }} className="text-xs leading-relaxed mt-1">
            {info.shape}
          </p>
          <div className="flex gap-3 flex-wrap mt-2.5" style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: T.textHi }}>
            <span>l = {info.l}</span>
            <span>mₗ: {info.ml}</span>
            <span>{info.orbitals} orbital{info.orbitals > 1 ? "s" : ""}</span>
            <span style={{ color: info.color }}>Max {info.maxElectrons} e⁻</span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
