import { useState } from "react";
import { Percent } from "../../icons/index.jsx";
import { BY_SYMBOL } from "../../data/elements.js";
import { CATS } from "../../data/categories.js";
import { parseFormula } from "../../utils/parseFormula.js";
import GlassCard from "../common/GlassCard.jsx";

export default function PercentComposition({ T }) {
  const [formula, setFormula] = useState("C6H12O6");
  const { counts, unknown } = parseFormula(formula);
  const entries = Object.entries(counts);

  let total = 0;
  const breakdown = entries.map(([sym, count]) => {
    const el = BY_SYMBOL[sym];
    const partMass = el ? el.mass * count : 0;
    total += partMass;
    return { sym, count, el, partMass };
  });

  return (
    <GlassCard T={T} className="rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-1">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: `${T.accent3}22`, border: `1px solid ${T.accent3}55` }}
        >
          <Percent size={18} style={{ color: T.accent3 }} />
        </div>
        <div>
          <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="font-semibold">
            Percent Composition
          </p>
          <p style={{ color: T.textLow, fontSize: 11 }}>Mass percentage by element</p>
        </div>
      </div>

      <input
        value={formula}
        onChange={(e) => setFormula(e.target.value)}
        aria-label="Percent composition formula"
        placeholder="Enter formula, e.g. H2SO4"
        style={{
          background: T.panelAlt,
          border: `1px solid ${T.border}`,
          color: T.textHi,
          fontFamily: "'JetBrains Mono',monospace",
        }}
        className="w-full rounded-lg px-3 py-2.5 text-sm outline-none mt-4"
      />

      {unknown.length > 0 && (
        <p style={{ color: "#FF6B6B" }} className="text-xs mt-3">
          Unknown symbol: {unknown.join(", ")}
        </p>
      )}

      {breakdown.length > 0 && unknown.length === 0 && total > 0 && (
        <div className="mt-4 flex flex-col gap-3">
          {breakdown.map(({ sym, count, el, partMass }) => {
            const pct = (partMass / total) * 100;
            const color = CATS[el?.category]?.c || T.accent;
            return (
              <div key={sym}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span style={{ color: T.textHi, fontFamily: "'JetBrains Mono',monospace" }}>
                    {sym} × {count} ({el?.name})
                  </span>
                  <span style={{ color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>
                    {pct.toFixed(2)}%
                  </span>
                </div>
                <div style={{ height: 6, borderRadius: 999, background: T.panelAlt, overflow: "hidden" }}>
                  <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 999 }} />
                </div>
              </div>
            );
          })}
          <p style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace", fontSize: 11 }} className="pt-1">
            Total mass: {total.toFixed(2)} g/mol
          </p>
        </div>
      )}
    </GlassCard>
  );
}
