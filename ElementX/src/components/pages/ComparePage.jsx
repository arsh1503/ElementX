import { useTheme } from "../../context/ThemeContext.jsx";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { useElements } from "../../context/ElementContext.jsx";
import { useState, useMemo } from "react";
import { Search, X, Columns3 } from "../../icons/index.jsx";
import { ELEMENTS } from "../../data/elements.js";
import { CATS } from "../../data/categories.js";
import { discoveredFor } from "../../data/facts.js";
import GlassCard from "../common/GlassCard.jsx";

export default function ComparePage() {
  const { T } = useTheme();
  useDocumentTitle("Compare");
  const { compare, toggleCompare: onCompareToggle, removeCompare: onRemove } = useElements();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!q) return [];
    return ELEMENTS.filter((el) => el.name.toLowerCase().includes(q) || el.symbol.toLowerCase() === q || String(el.number) === q).slice(0, 8);
  }, [q]);

  const rows = [
    ["Symbol", (e) => e.symbol],
    ["Atomic number", (e) => e.number],
    ["Category", (e) => CATS[e.category]?.label],
    ["Atomic mass", (e) => `${e.mass} u`],
    ["Period / Group", (e) => `${e.period} / ${e.group ?? "—"}`],
    ["Phase (25°C)", (e) => e.phase],
    ["Discovered", (e) => discoveredFor(e)],
  ];

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-14">
      <p style={{ color: T.accent, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs tracking-widest uppercase mb-2">side by side</p>
      <h1 style={{ color: T.textHi, fontFamily: "'Space Grotesk',sans-serif" }} className="text-3xl font-semibold mb-2">Compare elements</h1>
      <p style={{ color: T.textMid }} className="text-sm mb-8">Pick up to 3 elements to compare their properties. {compare.length}/3 selected.</p>

      <GlassCard T={T} className="flex items-center gap-2 rounded-xl px-4 py-3 mb-4 relative">
        <Search size={16} style={{ color: T.textLow }} />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search an element to add…" style={{ color: T.textHi }} className="bg-transparent outline-none text-sm flex-1" />
        {query && <button onClick={() => setQuery("")} style={{ color: T.textLow }}><X size={14} /></button>}
      </GlassCard>

      {results.length > 0 && (
        <GlassCard T={T} className="rounded-xl mb-8 overflow-hidden">
          {results.map((el) => {
            const already = !!compare.find((c) => c.number === el.number);
            const c = CATS[el.category]?.c;
            return (
              <button
                key={el.number}
                onClick={() => { if (!already && compare.length < 3) { onCompareToggle(el); setQuery(""); } }}
                disabled={already || compare.length >= 3}
                style={{ borderBottom: `1px solid ${T.borderSoft}`, opacity: already ? 0.5 : compare.length >= 3 ? 0.4 : 1 }}
                className="w-full flex items-center gap-3 px-4 py-3 text-left hover:opacity-80"
              >
                <span style={{ color: c, fontFamily: "'Space Grotesk',sans-serif" }} className="text-sm font-bold w-8">{el.symbol}</span>
                <span style={{ color: T.textHi }} className="text-sm flex-1">{el.name}</span>
                <span style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs flex items-center gap-2">
                  {already ? (
                    <>
                      added
                      <span style={{ color: T.textLow, border: `1px solid ${T.border}` }} className="flex items-center gap-1 px-1.5 py-0.5 rounded-full">
                        <X size={9} /> remove
                      </span>
                    </>
                  ) : compare.length >= 3 ? "compare full" : "+ add"}
                </span>
              </button>
            );
          })}
        </GlassCard>
      )}

      {compare.length === 0 ? (
        <GlassCard T={T} className="rounded-2xl p-10 text-center">
          <Columns3 size={22} style={{ color: T.textLow, margin: "0 auto 10px" }} />
          <p style={{ color: T.textMid }} className="text-sm">Search above to add your first element.</p>
        </GlassCard>
      ) : (
        <GlassCard T={T} className="rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <td style={{ color: T.textLow }} className="text-xs px-6 py-4 w-36">&nbsp;</td>
                  {compare.map((e) => {
                    const c = CATS[e.category]?.c;
                    return (
                      <td key={e.number} style={{ minWidth: 140 }} className="px-4 py-4 text-center">
                        <div className="inline-flex flex-col items-center gap-1">
                          <span style={{ color: c, fontFamily: "'Space Grotesk',sans-serif" }} className="text-xl font-bold">{e.symbol}</span>
                          <span style={{ color: T.textHi }} className="text-xs">{e.name}</span>
                          <button onClick={() => onRemove(e)} style={{ color: T.textLow , fontSize:10}} className="hover:opacity-70 mt-1 flex items-center gap-0.5"><X size={10}/> remove</button>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, fn], i) => (
                  <tr key={label} style={{ background: i % 2 ? T.panelAlt : "transparent" }}>
                    <td style={{ color: T.textLow }} className="text-xs px-6 py-3 whitespace-nowrap">{label}</td>
                    {compare.map((e) => <td key={e.number} style={{ color: T.textHi, fontFamily: "'JetBrains Mono',monospace" }} className="text-xs text-center px-4 py-3">{fn(e)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}
    </section>
  );
}
