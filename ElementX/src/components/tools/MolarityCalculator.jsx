import { useMemo, useState } from "react";
import { TestTube2 } from "../../icons/index.jsx";
import { molarMassOf } from "../../utils/parseFormula.js";
import GlassCard from "../common/GlassCard.jsx";

export default function MolarityCalculator({ T }) {
  const [mode, setMode] = useState("mass"); // "mass" | "moles"
  const [formula, setFormula] = useState("NaCl");
  const [mass, setMass] = useState("5.844");
  const [moles, setMoles] = useState("0.1");
  const [volume, setVolume] = useState("500");
  const [unit, setUnit] = useState("mL"); // "mL" | "L"

  const result = useMemo(() => {
    const volNum = Number(volume);
    if (!volNum || volNum <= 0) return { error: "Volume must be greater than 0." };
    const liters = unit === "mL" ? volNum / 1000 : volNum;

    if (mode === "moles") {
      const n = Number(moles);
      if (Number.isNaN(n) || n < 0) return { error: "Enter a valid number of moles." };
      return { molarity: n / liters, moles: n, liters, mm: null };
    }

    const mm = molarMassOf(formula);
    if (!mm) return { error: "Enter a valid chemical formula (e.g. NaCl)." };
    const g = Number(mass);
    if (Number.isNaN(g) || g < 0) return { error: "Enter a valid solute mass in grams." };
    const n = g / mm;
    return { molarity: n / liters, moles: n, liters, mm };
  }, [mode, formula, mass, moles, volume, unit]);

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

  return (
    <GlassCard T={T} className="rounded-2xl p-6">
      <div className="flex items-center justify-between gap-2 mb-1">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: "#4FD8A022", border: "1px solid #4FD8A055" }}
          >
            <TestTube2 size={18} style={{ color: "#4FD8A0" }} />
          </div>
          <div>
            <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="font-semibold">
              Molarity Calculator
            </p>
            <p style={{ color: T.textLow, fontSize: 11 }}>M = n / V (mol/L)</p>
          </div>
        </div>

        <div className="flex rounded-lg overflow-hidden" style={{ border: `1px solid ${T.border}` }}>
          {[["mass", "From g"], ["moles", "From mol"]].map(([m, label]) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              style={{
                background: mode === m ? T.panelAlt : "transparent",
                color: mode === m ? T.accent : T.textLow,
                padding: "4px 8px",
                fontSize: 11,
                cursor: "pointer",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        {mode === "mass" ? (
          <>
            <div>
              <label htmlFor="mol-formula" style={{ color: T.textLow, fontSize: 11 }} className="block mb-1">
                Solute formula
              </label>
              <input id="mol-formula" value={formula} onChange={(e) => setFormula(e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label htmlFor="mol-mass" style={{ color: T.textLow, fontSize: 11 }} className="block mb-1">
                Mass (g)
              </label>
              <input id="mol-mass" type="number" min="0" step="any" value={mass} onChange={(e) => setMass(e.target.value)} style={inputStyle} />
            </div>
          </>
        ) : (
          <div className="col-span-2">
            <label htmlFor="mol-n" style={{ color: T.textLow, fontSize: 11 }} className="block mb-1">
              Moles of solute (mol)
            </label>
            <input id="mol-n" type="number" min="0" step="any" value={moles} onChange={(e) => setMoles(e.target.value)} style={inputStyle} />
          </div>
        )}

        <div>
          <label htmlFor="mol-vol" style={{ color: T.textLow, fontSize: 11 }} className="block mb-1">
            Solution volume
          </label>
          <input id="mol-vol" type="number" min="0" step="any" value={volume} onChange={(e) => setVolume(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label htmlFor="mol-unit" style={{ color: T.textLow, fontSize: 11 }} className="block mb-1">
            Volume unit
          </label>
          <select id="mol-unit" value={unit} onChange={(e) => setUnit(e.target.value)} style={inputStyle}>
            <option value="mL" style={{ background: T.panelSolid, color: T.textHi }}>mL</option>
            <option value="L" style={{ background: T.panelSolid, color: T.textHi }}>L</option>
          </select>
        </div>
      </div>

      {result.error ? (
        <p style={{ color: "#FF6B6B" }} className="text-xs mt-4">{result.error}</p>
      ) : (
        <div className="mt-4 rounded-xl px-4 py-3 flex items-center justify-between" style={{ background: T.panelAlt, border: `1px solid ${T.borderSoft}` }}>
          <div>
            <p style={{ color: T.textLow, fontSize: 10 }} className="uppercase tracking-wide">Concentration</p>
            <p style={{ color: T.textMid, fontFamily: "'JetBrains Mono',monospace", fontSize: 11 }}>
              {result.moles.toFixed(4)} mol in {result.liters.toFixed(3)} L
              {result.mm ? ` (${result.mm} g/mol)` : ""}
            </p>
          </div>
          <p style={{ color: "#4FD8A0", fontFamily: "'JetBrains Mono',monospace" }} className="text-base font-semibold">
            {result.molarity.toFixed(4)} M
          </p>
        </div>
      )}
    </GlassCard>
  );
}
