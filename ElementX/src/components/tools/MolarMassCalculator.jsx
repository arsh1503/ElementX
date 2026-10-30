import { useState } from "react";
import { Calculator } from "../../icons/index.jsx";
import { BY_SYMBOL } from "../../data/elements.js";
import { parseFormula } from "../../utils/parseFormula.js";
import GlassCard from "../common/GlassCard.jsx";

export default function MolarMassCalculator({ T }) {
  const [formula, setFormula] = useState("H2O");
  const { counts, unknown } = parseFormula(formula);
  const rows = Object.entries(counts);

  let total = 0;
  for (const [sym, count] of rows) {
    const el = BY_SYMBOL[sym];
    if (el) {
      total += el.mass * count;
    }
  }

  return (
    <GlassCard T={T} className="rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-1">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: `${T.accent}22`, border: `1px solid ${T.accent}55` }}
        >
          <Calculator size={18} style={{ color: T.accent }} />
        </div>
        <div>
          <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="font-semibold">
            Molar Mass Calculator
          </p>
          <p style={{ color: T.textLow, fontSize: 11 }}>Live · try Ca(OH)2 or Al2(SO4)3</p>
        </div>
      </div>

      <input
        value={formula}
        onChange={(e) => setFormula(e.target.value)}
        placeholder="Enter a formula, e.g. H2O"
        style={{
          background: T.panelAlt,
          border: `1px solid ${T.border}`,
          color: T.textHi,
          fontFamily: "'JetBrains Mono',monospace",
        }}
        className="w-full rounded-lg px-3 py-2.5 text-sm outline-none mt-4"
      />

      {rows.length > 0 && (
        <div className="mt-4">
          {rows.map(([sym, count]) => {
            const el = BY_SYMBOL[sym];
            return (
              <div
                key={sym}
                className="flex items-center justify-between py-1.5"
                style={{ borderBottom: `1px solid ${T.borderSoft}` }}
              >
                <span
                  style={{ color: el ? T.textHi : "#FF5722", fontFamily: "'JetBrains Mono',monospace" }}
                  className="text-xs"
                >
                  {sym} {el ? `(${el.name})` : "— unknown symbol"} × {count}
                </span>
                {el && (
                  <span style={{ color: T.textMid, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs">
                    {(el.mass * count).toFixed(2)} u
                  </span>
                )}
              </div>
            );
          })}

          {unknown.length === 0 && (
            <div className="flex items-center justify-between pt-3 mt-1">
              <span style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-sm font-semibold">
                Total molar mass
              </span>
              <span style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-sm font-semibold">
                {total.toFixed(2)} g/mol
              </span>
            </div>
          )}
        </div>
      )}
    </GlassCard>
  );
}