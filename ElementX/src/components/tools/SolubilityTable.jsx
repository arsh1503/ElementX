import { useMemo, useState } from "react";
import { Droplet } from "../../icons/index.jsx";
import GlassCard from "../common/GlassCard.jsx";

const CATIONS = [
  { id: "Na+", label: "Na⁺ (Sodium)" },
  { id: "K+", label: "K⁺ (Potassium)" },
  { id: "NH4+", label: "NH₄⁺ (Ammonium)" },
  { id: "Ag+", label: "Ag⁺ (Silver)" },
  { id: "Pb2+", label: "Pb²⁺ (Lead)" },
  { id: "Ca2+", label: "Ca²⁺ (Calcium)" },
  { id: "Ba2+", label: "Ba²⁺ (Barium)" },
  { id: "Mg2+", label: "Mg²⁺ (Magnesium)" },
  { id: "Cu2+", label: "Cu²⁺ (Copper II)" },
  { id: "Fe3+", label: "Fe³⁺ (Iron III)" },
];

const ANIONS = [
  { id: "NO3-", label: "NO₃⁻ (Nitrate)" },
  { id: "Cl-", label: "Cl⁻ (Chloride)" },
  { id: "Br-", label: "Br⁻ (Bromide)" },
  { id: "I-", label: "I⁻ (Iodide)" },
  { id: "SO4^2-", label: "SO₄²⁻ (Sulfate)" },
  { id: "CO3^2-", label: "CO₃²⁻ (Carbonate)" },
  { id: "OH-", label: "OH⁻ (Hydroxide)" },
  { id: "S^2-", label: "S²⁻ (Sulfide)" },
];

function evaluateSolubility(cation, anion) {
  if (["Na+", "K+", "NH4+"].includes(cation) || anion === "NO3-") {
    return {
      status: "Soluble",
      color: "#4FD8A0",
      rule: "Group 1 (Na⁺, K⁺), NH₄⁺, and nitrate (NO₃⁻) salts are universally soluble.",
    };
  }
  if (["Cl-", "Br-", "I-"].includes(anion)) {
    if (["Ag+", "Pb2+"].includes(cation)) {
      return {
        status: "Insoluble",
        color: "#FF6B6B",
        rule: "Halides are generally soluble, except Ag⁺, Pb²⁺, and Hg₂²⁺ precipitates.",
      };
    }
    return {
      status: "Soluble",
      color: "#4FD8A0",
      rule: "Chlorides, bromides, and iodides are soluble with most cations.",
    };
  }
  if (anion === "SO4^2-") {
    if (["Ba2+", "Pb2+"].includes(cation)) {
      return {
        status: "Insoluble",
        color: "#FF6B6B",
        rule: "Sulfates are soluble except Ba²⁺, Pb²⁺, Sr²⁺ (and Ca²⁺ is slightly soluble).",
      };
    }
    if (["Ca2+", "Ag+"].includes(cation)) {
      return {
        status: "Slightly Soluble",
        color: "#FF9800",
        rule: "CaSO₄ and Ag₂SO₄ have limited solubility in water at 25°C.",
      };
    }
    return {
      status: "Soluble",
      color: "#4FD8A0",
      rule: "Most sulfate salts dissolve readily in aqueous solution.",
    };
  }
  if (anion === "OH-") {
    if (["Ba2+", "Ca2+"].includes(cation)) {
      return {
        status: "Slightly Soluble",
        color: "#FF9800",
        rule: "Ca(OH)₂ and Ba(OH)₂ are moderately/slightly soluble strong bases.",
      };
    }
    return {
      status: "Insoluble",
      color: "#FF6B6B",
      rule: "Hydroxides are insoluble except Group 1, NH₄⁺, and heavier Group 2 ions.",
    };
  }
  return {
    status: "Insoluble",
    color: "#FF6B6B",
    rule: "Carbonates (CO₃²⁻) and sulfides (S²⁻) are insoluble except with Group 1 or NH₄⁺.",
  };
}

export default function SolubilityTable({ T }) {
  const [cation, setCation] = useState("Ag+");
  const [anion, setAnion] = useState("Cl-");
  const result = useMemo(() => evaluateSolubility(cation, anion), [cation, anion]);

  const selectStyle = {
    background: T.panelAlt,
    border: `1px solid ${T.border}`,
    color: T.textHi,
    borderRadius: 10,
    padding: "9px 10px",
    fontSize: 13,
    width: "100%",
  };

  return (
    <GlassCard T={T} className="rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-1">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: "#64B5F622", border: "1px solid #64B5F655" }}
        >
          <Droplet size={18} style={{ color: "#64B5F6" }} />
        </div>
        <div>
          <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="font-semibold">
            Solubility Table
          </p>
          <p style={{ color: T.textLow, fontSize: 11 }}>Aqueous ionic solubility checker (25°C)</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <div>
          <label htmlFor="sol-cation" style={{ color: T.textLow, fontSize: 11 }} className="block mb-1">
            Cation (+)
          </label>
          <select id="sol-cation" value={cation} onChange={(e) => setCation(e.target.value)} style={selectStyle}>
            {CATIONS.map((c) => (
              <option key={c.id} value={c.id} style={{ background: T.panelSolid, color: T.textHi }}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sol-anion" style={{ color: T.textLow, fontSize: 11 }} className="block mb-1">
            Anion (−)
          </label>
          <select id="sol-anion" value={anion} onChange={(e) => setAnion(e.target.value)} style={selectStyle}>
            {ANIONS.map((a) => (
              <option key={a.id} value={a.id} style={{ background: T.panelSolid, color: T.textHi }}>
                {a.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        className="mt-4 rounded-xl px-4 py-3"
        style={{ background: `${result.color}16`, border: `1px solid ${result.color}55` }}
      >
        <div className="flex items-center justify-between mb-1">
          <span style={{ color: T.textHi, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs font-semibold">
            {cation} + {anion}
          </span>
          <span style={{ color: result.color }} className="text-xs font-bold uppercase tracking-wide">
            {result.status}
          </span>
        </div>
        <p style={{ color: T.textMid }} className="text-xs leading-relaxed">
          {result.rule}
        </p>
      </div>
    </GlassCard>
  );
}
