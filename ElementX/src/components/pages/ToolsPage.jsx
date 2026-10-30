import { useTheme } from "../../context/ThemeContext.jsx";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { Divide, Percent, Droplet, TestTube2, Beaker, Layers } from "../../icons/index.jsx";
import GlassCard from "../common/GlassCard.jsx";
import MolarMassCalculator from "../tools/MolarMassCalculator.jsx";

const TOOL_PREVIEWS = [
  { icon: Divide, title: "Equation Balancer", desc: "Balance chemical equations automatically with stoichiometry feedback." },
  { icon: Percent, title: "Percent Composition", desc: "Break down a compound's mass into each element's percentage share." },
  { icon: Droplet, title: "Solubility Table", desc: "Interactive reference chart for ionic compound solubility rules." },
  { icon: TestTube2, title: "Molarity Calculator", desc: "Work out concentration from moles of solute and volume of solution." },
  { icon: Beaker, title: "Dilution Calculator", desc: "Solve C₁V₁ = C₂V₂ for dilution and stock-solution planning." },
  { icon: Layers, title: "SPDF Orbital Atlas", desc: "Explore atomic orbital shapes with interactive probability-density models." },
];

function ToolCard({ item: { icon: Icon, title, desc }, T }) {
  return (
    <GlassCard T={T} className="rounded-2xl p-6 h-full">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${T.textLow}22`, border: `1px solid ${T.border}` }}>
        <Icon size={18} style={{ color: T.textLow }} />
      </div>
      <p style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="font-semibold mt-3">{title}</p>
      <p style={{ color: T.textMid, fontSize: 13 }} className="leading-relaxed mt-1">{desc}</p>
    </GlassCard>
  );
}

export default function ToolsPage() {
  const { T } = useTheme();
  useDocumentTitle("Tools");
  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-14">
      <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs tracking-widest uppercase mb-2">chemistry tools</p>
      <h1 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-3xl font-semibold mb-2">Tools</h1>
      <p style={{ color: T.textMid }} className="text-sm mb-8">A working calculator to start, plus a preview of what's coming next.</p>

      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <MolarMassCalculator T={T} />
        <ToolCard item={TOOL_PREVIEWS[0]} T={T} />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TOOL_PREVIEWS.slice(1).map((tool) => (
          <ToolCard key={tool.title} item={tool} T={T} />
        ))}
      </div>
    </section>
  );
}