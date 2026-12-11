import { useState } from "react";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import MolarMassCalculator from "../tools/MolarMassCalculator.jsx";
import EquationBalancer from "../tools/EquationBalancer.jsx";
import PercentComposition from "../tools/PercentComposition.jsx";
import SolubilityTable from "../tools/SolubilityTable.jsx";
import MolarityCalculator from "../tools/MolarityCalculator.jsx";
import DilutionCalculator from "../tools/DilutionCalculator.jsx";
import OrbitalAtlas from "../tools/OrbitalAtlas.jsx";

const TOOL_GROUPS = [
  { id: "all", label: "All Tools (7)" },
  { id: "stoich", label: "Stoichiometry" },
  { id: "solutions", label: "Solutions & Solubility" },
  { id: "atomic", label: "Atomic Structure" },
];

export default function ToolsPage() {
  const { T } = useTheme();
  useDocumentTitle("Tools");
  const [group, setGroup] = useState("all");

  const tools = [
    { id: "molar-mass", group: "stoich", Component: MolarMassCalculator },
    { id: "equation-balancer", group: "stoich", Component: EquationBalancer },
    { id: "percent-comp", group: "stoich", Component: PercentComposition },
    { id: "molarity", group: "solutions", Component: MolarityCalculator },
    { id: "dilution", group: "solutions", Component: DilutionCalculator },
    { id: "solubility", group: "solutions", Component: SolubilityTable },
    { id: "orbitals", group: "atomic", Component: OrbitalAtlas },
  ];

  const visible = group === "all" ? tools : tools.filter((t) => t.group === group);

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-14">
      <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs tracking-widest uppercase mb-2">
        chemistry tools
      </p>
      <h1 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-3xl font-semibold mb-2">
        Tools
      </h1>
      <p style={{ color: T.textMid }} className="text-sm mb-6">
        Seven interactive calculators and visual chemistry references ready for lab work.
      </p>

      <div className="flex gap-2 overflow-x-auto pb-1 mb-8">
        {TOOL_GROUPS.map((g) => {
          const active = group === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroup(g.id)}
              aria-pressed={active}
              style={{
                border: `1px solid ${active ? T.accent : T.border}`,
                background: active ? `${T.accent}22` : "transparent",
                color: active ? T.accent : T.textMid,
                cursor: "pointer",
              }}
              className="shrink-0 px-3.5 py-1.5 rounded-full text-xs whitespace-nowrap"
            >
              {g.label}
            </button>
          );
        })}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {visible.map(({ id, Component }) => (
          <Component key={id} T={T} />
        ))}
      </div>
    </section>
  );
}
