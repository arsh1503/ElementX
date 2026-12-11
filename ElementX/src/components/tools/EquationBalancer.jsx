import { useMemo, useState } from "react";
import { Divide } from "../../icons/index.jsx";
import { balanceEquation } from "../../utils/balanceEquation.js";
import GlassCard from "../common/GlassCard.jsx";

const PRESETS = [
  "Fe + O2 -> Fe2O3",
  "CH4 + O2 -> CO2 + H2O",
  "Al + HCl -> AlCl3 + H2",
  "Ca(OH)2 + H3PO4 -> Ca3(PO4)2 + H2O",
];

export default function EquationBalancer({ T }) {
  const [input, setInput] = useState("Fe + O2 -> Fe2O3");
  const result = useMemo(() => balanceEquation(input), [input]);

  return (
    <GlassCard T={T} className="rounded-2xl p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-1">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: `${T.accent}22`, border: `1px solid ${T.accent}55` }}
        >
          <Divide size={18} style={{ color: T.accent }} />
        </div>
        <div>
          <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="font-semibold">
            Equation Balancer
          </p>
          <p style={{ color: T.textLow, fontSize: 11 }}>Stoichiometric matrix solver</p>
        </div>
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        aria-label="Chemical equation"
        placeholder="e.g. H2 + O2 -> H2O"
        style={{
          background: T.panelAlt,
          border: `1px solid ${T.border}`,
          color: T.textHi,
          fontFamily: "'JetBrains Mono',monospace",
        }}
        className="w-full rounded-lg px-3 py-2.5 text-sm outline-none mt-4"
      />

      <div className="flex gap-1.5 flex-wrap mt-2.5">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setInput(preset)}
            style={{
              border: `1px solid ${T.border}`,
              color: T.textLow,
              fontFamily: "'JetBrains Mono',monospace",
              fontSize: 10,
              cursor: "pointer",
            }}
            className="rounded-full px-2.5 py-1 hover:opacity-80"
          >
            {preset}
          </button>
        ))}
      </div>

      {result.error ? (
        <p role="alert" style={{ color: "#FF6B6B" }} className="text-xs mt-4">
          {result.error}
        </p>
      ) : (
        <div className="mt-4">
          <div className="rounded-xl px-3.5 py-3" style={{ background: T.panelAlt, border: `1px solid ${T.accent}44` }}>
            <p style={{ color: T.textLow, fontSize: 10 }} className="uppercase tracking-wide mb-1">
              Balanced equation
            </p>
            <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-sm font-semibold break-words">
              {result.balancedString}
            </p>
          </div>

          <div className="flex gap-2 flex-wrap mt-3">
            {result.atomChecks.map((check) => (
              <span
                key={check.element}
                style={{
                  border: `1px solid ${T.borderSoft}`,
                  color: T.textMid,
                  fontFamily: "'JetBrains Mono',monospace",
                  fontSize: 11,
                }}
                className="rounded-lg px-2 py-1"
              >
                {check.element}: {check.lhs} = {check.rhs}
              </span>
            ))}
          </div>
        </div>
      )}
    </GlassCard>
  );
}
