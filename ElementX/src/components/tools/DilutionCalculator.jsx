import { useMemo, useState } from "react";
import { Beaker } from "../../icons/index.jsx";
import GlassCard from "../common/GlassCard.jsx";

export default function DilutionCalculator({ T }) {
  const [solveFor, setSolveFor] = useState("V1"); // C1 | V1 | C2 | V2
  const [c1, setC1] = useState("2.0");
  const [v1, setV1] = useState("50");
  const [c2, setC2] = useState("0.5");
  const [v2, setV2] = useState("200");

  const solved = useMemo(() => {
    const nC1 = Number(c1);
    const nV1 = Number(v1);
    const nC2 = Number(c2);
    const nV2 = Number(v2);

    if (solveFor === "V1") {
      if (nC1 <= 0 || nC2 < 0 || nV2 < 0) return { error: "C₁ must be > 0 and C₂, V₂ ≥ 0." };
      return { label: "Stock Volume (V₁)", value: (nC2 * nV2) / nC1, unit: "mL" };
    }
    if (solveFor === "C1") {
      if (nV1 <= 0 || nC2 < 0 || nV2 < 0) return { error: "V₁ must be > 0 and C₂, V₂ ≥ 0." };
      return { label: "Stock Concentration (C₁)", value: (nC2 * nV2) / nV1, unit: "M" };
    }
    if (solveFor === "V2") {
      if (nC2 <= 0 || nC1 < 0 || nV1 < 0) return { error: "C₂ must be > 0 and C₁, V₁ ≥ 0." };
      return { label: "Final Volume (V₂)", value: (nC1 * nV1) / nC2, unit: "mL" };
    }
    if (nV2 <= 0 || nC1 < 0 || nV1 < 0) return { error: "V₂ must be > 0 and C₁, V₁ ≥ 0." };
    return { label: "Final Concentration (C₂)", value: (nC1 * nV1) / nV2, unit: "M" };
  }, [solveFor, c1, v1, c2, v2]);

  const inputStyle = {
    background: T.panelAlt,
    border: `1px solid ${T.border}`,
    color: T.textHi,
    fontFamily: "'JetBrains Mono',monospace",
    borderRadius: 10,
    padding: "8px 10px",
    fontSize: 13,
    width: "100%",
    outline: "none",
  };

  const fields = [
    { key: "C1", label: "Stock C₁ (M)", val: c1, set: setC1 },
    { key: "V1", label: "Stock V₁ (mL)", val: v1, set: setV1 },
    { key: "C2", label: "Final C₂ (M)", val: c2, set: setC2 },
    { key: "V2", label: "Final V₂ (mL)", val: v2, set: setV2 },
  ];

  return (
    <GlassCard T={T} className="rounded-2xl p-6">
      <div className="flex items-center justify-between gap-2 mb-1">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: `${T.accent2}22`, border: `1px solid ${T.accent2}55` }}
          >
            <Beaker size={18} style={{ color: T.accent2 }} />
          </div>
          <div>
            <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="font-semibold">
              Dilution Calculator
            </p>
            <p style={{ color: T.textLow, fontSize: 11 }}>Solve C₁V₁ = C₂V₂</p>
          </div>
        </div>

        <select
          aria-label="Solve dilution variable"
          value={solveFor}
          onChange={(e) => setSolveFor(e.target.value)}
          style={{
            background: T.panelAlt,
            border: `1px solid ${T.border}`,
            color: T.accent,
            borderRadius: 8,
            padding: "4px 8px",
            fontSize: 11,
          }}
        >
          <option value="V1" style={{ background: T.panelSolid }}>Solve V₁</option>
          <option value="C1" style={{ background: T.panelSolid }}>Solve C₁</option>
          <option value="V2" style={{ background: T.panelSolid }}>Solve V₂</option>
          <option value="C2" style={{ background: T.panelSolid }}>Solve C₂</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        {fields.map((f) => {
          const disabled = solveFor === f.key;
          return (
            <div key={f.key}>
              <label htmlFor={`dil-${f.key}`} style={{ color: T.textLow, fontSize: 11 }} className="block mb-1">
                {f.label}
              </label>
              <input
                id={`dil-${f.key}`}
                type="number"
                min="0"
                step="any"
                disabled={disabled}
                value={disabled && !solved.error ? solved.value.toFixed(3) : f.val}
                onChange={(e) => f.set(e.target.value)}
                style={{
                  ...inputStyle,
                  opacity: disabled ? 0.75 : 1,
                  borderColor: disabled ? T.accent : T.border,
                }}
              />
            </div>
          );
        })}
      </div>

      {solved.error ? (
        <p style={{ color: "#FF6B6B" }} className="text-xs mt-4">{solved.error}</p>
      ) : (
        <div className="mt-4 rounded-xl px-4 py-3 flex items-center justify-between" style={{ background: T.panelAlt, border: `1px solid ${T.borderSoft}` }}>
          <span style={{ color: T.textMid }} className="text-xs">{solved.label}</span>
          <span style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-base font-semibold">
            {solved.value.toFixed(3)} {solved.unit}
          </span>
        </div>
      )}
    </GlassCard>
  );
}
